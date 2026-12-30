/* Built from src/host/index.ts by scripts/build.mjs — do not edit directly. */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name2, symbol) => (symbol = Symbol[name2]) ? symbol : Symbol.for("Symbol." + name2);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name2, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name: name2, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name2, decorators, target, extra) => {
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name2]() {
    return __privateGet(this, extra);
  }, set [name2](x) {
    return __privateSet(this, extra, x);
  } }, name2));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name2) : __name(target, name2);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name2, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name2 in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name2];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name2] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name2, desc), p ? k ^ 4 ? extra : desc : target;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// src/host/index.ts
import { spawn as spawn4 } from "node:child_process";
import { existsSync as existsSync14, realpathSync as realpathSync9 } from "node:fs";
import { join as join13, resolve as resolve13, sep as sep9 } from "node:path";
import { Context as Context2 } from "@deepseek-ai/cordis";

// src/shared/types.ts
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
var CURRENT_ONBOARDING_VERSION = 4;
var DEFAULT_LLM_MAX_CONCURRENCY = 20;
var MIN_LLM_MAX_CONCURRENCY = 1;
var MAX_LLM_MAX_CONCURRENCY = 100;
function normalizeLlmMaxConcurrency(value) {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_LLM_MAX_CONCURRENCY;
  return Math.max(MIN_LLM_MAX_CONCURRENCY, Math.min(MAX_LLM_MAX_CONCURRENCY, Math.floor(num)));
}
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
    const name2 = typeof a.name === "string" ? a.name.trim() : "";
    if (!name2 || !ACTION_NAME_PATTERN.test(name2) || seen.has(name2)) continue;
    const title = typeof a.title === "string" && a.title.trim() ? a.title.trim() : void 0;
    const mode = a.mode === "ui-rpc" ? "ui-rpc" : "headless";
    const description = typeof a.description === "string" && a.description.trim() ? a.description.trim() : `${name2} action`;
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
    seen.add(name2);
    actions.push({
      name: name2,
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

// src/shared/typert.ts
import { z as z2 } from "zod";
import { createTypertRemoteInfo } from "@deepseek-ai/dsh-typert-protocol/remote-info";

// src/shared/schemas.ts
import { z } from "zod";
function toJsonSchema(schema) {
  return z.toJSONSchema(schema, { unrepresentable: "any" });
}
var UserModeSchema = z.enum(["ordinary", "professional"]).describe("App Center user experience mode (ordinary or professional).");
var AppCapabilityKeySchema = z.enum(["agent", "stt", "tts", "cua", "schedule", "mcp", "skills", "workspace"]).describe("One capability key declared by an App Center application.");
var AppCapabilitiesSchema = z.object({
  agent: z.boolean().describe("Access to DSH Agent sessions and direct LLM calls."),
  stt: z.boolean().describe("Access to speech-to-text transcription and Helper recording."),
  tts: z.boolean().describe("Access to text-to-speech synthesis."),
  cua: z.boolean().describe("Access to Computer Use Automation (high-risk, policy-gated)."),
  schedule: z.boolean().describe("Access to scheduled jobs."),
  mcp: z.boolean().describe("Access to MCP servers."),
  skills: z.boolean().describe("Access to installed DSH skills."),
  workspace: z.boolean().describe("Access to jailed workspace filesystem helpers.")
}).describe("Full capability flags for an App Center application.");
var PartialAppCapabilitiesSchema = AppCapabilitiesSchema.partial().describe(
  "Partial capability flags patch."
);
var CuaPolicySchema = z.enum(["ask", "allow_always", "deny"]).describe("Per-app Computer Use approval policy.");
var DefaultCuaPolicySchema = z.enum(["ask", "deny"]).describe("Global default Computer Use approval policy.");
var AppFormFactorSchema = z.enum(["window", "floating", "tray"]).describe("Primary UI form factor of the app.");
var AppDisplayModeSchema = z.enum(["sidebar", "app", "both", "floating"]).describe("Where the app is presented: DSH sidebar, standalone .app, both, or floating/hotkey-only.");
var AppSourceKindSchema = z.enum(["created", "builtin", "github", "npm", "archive", "local"]).describe("Origin kind of an installed application.");
var InstallSourceTypeSchema = z.enum(["github", "npm", "archive", "local"]).describe("External installation source kind.");
var PluginScopeModeSchema = z.enum(["all", "app-center-only"]).describe("Activation scope for bundled companion plugins.");
var PluginScopesSchema = z.object({
  betterPtc: PluginScopeModeSchema.describe("Scope for dsh-better-ptc."),
  betterAsk: PluginScopeModeSchema.describe("Scope for dsh-better-ask-user."),
  visualChat: PluginScopeModeSchema.optional().describe("Legacy visual chat scope.")
}).describe("Dynamic scope configuration for companion plugins.");
var HotkeyScopeSchema = z.enum(["system", "app"]).describe("Hotkey tier: system-wide universal shortcut or app-scoped shortcut.");
var HotkeyInputSourceSchema = z.enum([
  "prompt",
  "screenshot-screen",
  "screenshot-region",
  "clipboard",
  "selection",
  "voice"
]).describe("Pre-input collector executed before a global hotkey workflow.");
var HotkeyWorkflowStepKindSchema = z.enum([
  "app-capability",
  "ai-prompt",
  "delegate-dsh",
  "clipboard-write",
  "open-app",
  "toggle-floating"
]).describe("Execution kind of one composable hotkey workflow step.");
var HelperPermissionKindSchema = z.enum(["microphone", "screen-recording", "accessibility"]).describe("Unified macOS TCC permission hosted by DSH App Center Helper.app.");
var GlobalHotkeyActionSchema = z.enum(["toggle-floating", "focus-app", "workflow", "custom"]).describe("Action triggered by a centralized global shortcut.");
var HotkeyWorkflowStepSchema = z.object({
  kind: HotkeyWorkflowStepKindSchema.optional().describe(
    "Step execution kind (defaults to app-capability when omitted)."
  ),
  appId: z.string().min(1).optional().describe("Target app identifier."),
  action: z.string().min(1).optional().describe("Target capability action name."),
  input: z.record(z.string(), z.unknown()).optional().describe("Optional JSON input object; supports {{input.*}}, {{prev.*}}, and {{steps[i].*}} templates."),
  prompt: z.string().optional().describe("Prompt template for ai-prompt or delegate-dsh steps."),
  systemPrompt: z.string().optional().describe("Optional system prompt for ai-prompt steps."),
  includeImages: z.boolean().optional().describe("Include collected images in ai-prompt or delegate-dsh (default true)."),
  showResult: z.boolean().optional().describe("Stream ai-prompt result to the floating runner UI (default true)."),
  role: z.enum(["primary", "auxiliary"]).optional().describe("Model role for ai-prompt steps (default primary)."),
  title: z.string().optional().describe("Optional visible DSH session title for delegate-dsh steps."),
  text: z.string().optional().describe("Text template to write for clipboard-write steps."),
  label: z.string().optional().describe("Human-readable label for this workflow step.")
}).describe("One composable step in a global hotkey workflow.");
var HotkeyPreCaptureModeSchema = z.enum(["region", "screen"]).describe("Optional native screenshot capture executed before opening the app floating window.");
var GlobalHotkeyBindingSchema = z.object({
  id: z.string().min(1).describe("Stable hotkey binding identifier."),
  scope: HotkeyScopeSchema.optional().describe(
    "Hotkey scope tier (defaults to system when appId is __system__, else app)."
  ),
  appId: z.string().min(1).describe("Owning app identifier, or __system__ for universal hotkeys."),
  shortcut: z.string().min(1).describe("Accelerator chord, e.g. CommandOrControl+Shift+Space."),
  action: GlobalHotkeyActionSchema,
  label: z.string().describe("Human-readable label for Settings UI."),
  enabled: z.boolean().describe("Whether this shortcut is actively registered in Helper."),
  preCapture: HotkeyPreCaptureModeSchema.optional(),
  builtin: z.boolean().optional().describe("True for app.json default hotkeys (cannot be deleted, only disabled/rebound/reset)."),
  defaultShortcut: z.string().optional().describe("Original default shortcut declared in app.json for reset."),
  prompt: z.string().optional().describe("Optional natural-language prompt describing a user-created workflow shortcut."),
  inputs: z.array(HotkeyInputSourceSchema).optional().describe("Composable pre-input collectors executed before workflow steps."),
  steps: z.array(HotkeyWorkflowStepSchema).optional().describe("Sequential mixed workflow steps when action is workflow.")
}).describe("One centralized global hotkey binding managed by DSH App Center Helper.");
var HotkeyConflictInfoSchema = z.object({
  id: z.string().describe("Conflicting binding identifier."),
  shortcut: z.string().describe("Conflicting accelerator chord."),
  error: z.string().describe("Human-readable conflict description.")
}).describe("Conflict reported while validating or registering a global shortcut.");
var HelperStatusInfoSchema = z.object({
  installed: z.boolean().describe("Whether DSH App Center Helper.app is installed."),
  running: z.boolean().describe("Whether the Helper process is currently alive."),
  pid: z.number().optional().describe("Helper process PID."),
  port: z.number().optional().describe("Helper local HTTP control port."),
  bundlePath: z.string().describe("Filesystem path of DSH App Center Helper.app."),
  binarySha: z.string().optional().describe("SHA-256 of the installed Helper binary."),
  micPermission: z.enum(["authorized", "denied", "notDetermined", "unknown"]).optional().describe("macOS microphone TCC permission state of Helper."),
  screenRecordingGranted: z.boolean().optional().describe("Whether Helper has macOS Screen Recording permission."),
  accessibilityTrusted: z.boolean().optional().describe("Whether Helper is trusted for macOS Accessibility."),
  hotkeys: z.array(z.string()).optional().describe("Currently registered shortcut IDs."),
  floatingPanels: z.array(z.string()).optional().describe("App IDs with open floating panels."),
  hotkeyConflicts: z.array(HotkeyConflictInfoSchema).optional(),
  error: z.string().optional()
}).describe("Runtime status of the single persistent DSH App Center Helper.app.");
var AppSourceMetadataSchema = z.object({
  kind: AppSourceKindSchema,
  location: z.string().optional(),
  ref: z.string().optional(),
  subpath: z.string().optional(),
  version: z.string().optional(),
  builtinId: z.string().optional(),
  installedAt: z.string().optional(),
  updatedAt: z.string().optional()
}).describe("Provenance metadata describing where an app came from.");
var AppProvidedActionModeSchema = z.enum(["headless", "ui-rpc"]).describe("Execution mode: isolated Node headless script or live UI WebSocket RPC.");
var AppProvidedActionWakeModeSchema = z.enum(["auto", "sidebar", "floating", "app", "none"]).describe("How App Center wakes an offline ui-rpc app before dispatching.");
var AppProvidedActionUiContextSchema = z.enum(["screenshot", "file", "text"]).describe("Contextual UI surface where this capability can be presented as a quick action.");
var AppProvidedActionScreenshotMetaSchema = z.object({
  label: z.string().optional().describe("Short label shown on the screenshot quick-action bar."),
  description: z.string().optional().describe("Tooltip or subtitle explaining the screenshot quick action."),
  imageParam: z.string().optional().describe("Target input property name receiving imagePath or imageDataUrl."),
  textParam: z.string().optional().describe("Target input property name receiving prompt or ocrText."),
  category: z.string().optional().describe("Optional grouping category for the screenshot quick action.")
}).describe("Presentation and parameter mapping metadata for screenshot quick actions.");
var ActionExposureFlagsSchema = z.object({
  allowOtherApps: z.boolean().describe("Allow other App Center APPs to discover and invoke this capability."),
  allowDsh: z.boolean().describe("Register this capability as an independent DSH Agent tool (default false)."),
  allowPlugins: z.boolean().describe("Expose this capability to other DSH plugins via appCenterCapabilities.")
}).describe("Per-capability exposure policy flags.");
var ActionExposurePatchSchema = ActionExposureFlagsSchema.partial().describe(
  "Partial update to a capability action\u2019s exposure flags."
);
var CallOtherAppsScopeSchema = z.enum(["all", "selected"]).describe("Whether an APP may call all enabled target APPs or only selected target APPs/actions.");
var AppAllowedTargetSchema = z.object({
  appId: z.string().min(1).describe("Allowed target app identifier."),
  actions: z.array(z.string().min(1)).optional().describe("Optional specific action allowlist; omit or leave empty to cover the whole target app.")
}).describe("One target entry in a 2-level caller allowlist.");
var ResolvedAppCapabilityPolicySchema = z.object({
  appId: z.string().min(1).describe("Target app identifier."),
  actions: z.record(z.string(), ActionExposureFlagsSchema).describe("Resolved exposure flags per declared action."),
  allowCallOtherApps: z.boolean().describe("Whether this app is allowed to invoke capabilities exposed by other apps."),
  callOtherAppsScope: CallOtherAppsScopeSchema,
  allowedTargets: z.array(AppAllowedTargetSchema).describe("Target allowlist when callOtherAppsScope is selected."),
  allowDshDelegation: z.boolean().describe("Whether this app is allowed to delegate heavy research tasks to DSH main sessions.")
}).describe("Complete resolved capability exposure & outbound delegation policy for one app.");
var AppProvidedActionSchema = z.object({
  name: z.string().min(1).describe("Action method name exposed by this app."),
  title: z.string().optional().describe("Optional human-readable friendly label."),
  description: z.string().describe("Human and agent-readable description of what the action does."),
  mode: AppProvidedActionModeSchema,
  handler: z.string().optional().describe("Relative path inside appDir to the headless Node script (required for headless)."),
  wakeMode: AppProvidedActionWakeModeSchema.optional(),
  timeoutMs: z.number().int().positive().max(6e4).optional().describe("Timeout in milliseconds."),
  inputSchema: z.record(z.string(), z.unknown()).describe("JSON Schema for the action input."),
  outputSchema: z.record(z.string(), z.unknown()).optional().describe("Optional JSON Schema for the action output."),
  readOnly: z.boolean().optional().describe("Whether the action is side-effect free."),
  allowOtherApps: z.boolean().optional().describe("Default exposure to other App Center apps (default true)."),
  allowDsh: z.boolean().optional().describe("Default exposure as a DSH Agent tool (default false)."),
  allowPlugins: z.boolean().optional().describe("Default exposure to other DSH plugins (default true)."),
  exposeToSelfRuntime: z.boolean().optional().describe("Expose this capability as a scoped tool ONLY inside this app\u2019s own runtime sessions (default false)."),
  runtimeToolName: z.string().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/).optional().describe("Optional clean tool name when exposed to this app\u2019s own runtime sessions."),
  uiContexts: z.array(AppProvidedActionUiContextSchema).optional().describe("UI surfaces where this capability is exposed as a quick action."),
  screenshotMeta: AppProvidedActionScreenshotMetaSchema.optional()
}).describe("One capability action declared in app.json provides.actions.");
var AppProvidesConfigSchema = z.object({
  actions: z.array(AppProvidedActionSchema).describe("Exposed capability actions.")
}).describe("Per-APP capability exposure configuration.");
var ExposedCapabilityInfoSchema = z.object({
  appId: z.string().describe("Owning app identifier."),
  appName: z.string().describe("Owning app display name."),
  action: z.string().describe("Action name."),
  title: z.string().optional().describe("Friendly display title."),
  description: z.string().describe("Action description."),
  mode: AppProvidedActionModeSchema,
  wakeMode: AppProvidedActionWakeModeSchema.optional(),
  timeoutMs: z.number().optional(),
  readOnly: z.boolean(),
  inputSchema: z.record(z.string(), z.unknown()),
  outputSchema: z.record(z.string(), z.unknown()).optional(),
  exposure: ActionExposureFlagsSchema,
  dshSkillName: z.string().optional().describe("Dynamic DSH Skill name (dsh-app-<appId>) exposing this app\u2019s capabilities."),
  dshToolName: z.string().optional().describe("Universal DSH tool name (app_center_call) when allowDsh is enabled."),
  exposeToSelfRuntime: z.boolean().optional().describe("True when exposed as a scoped tool to the owning app\u2019s own runtime sessions."),
  runtimeToolName: z.string().optional().describe("Scoped self-runtime tool name when exposeToSelfRuntime is enabled."),
  uiContexts: z.array(AppProvidedActionUiContextSchema).optional().describe("Contextual UI surfaces where this capability is presented."),
  screenshotMeta: AppProvidedActionScreenshotMetaSchema.optional(),
  online: z.boolean().describe("True when ready to accept calls without waking.")
}).describe("Runtime descriptor for one capability action exposed by an installed app.");
var AppCapabilityCatalogEntrySchema = z.object({
  appId: z.string().describe("Installed app identifier."),
  appName: z.string().describe("Installed app display name."),
  description: z.string().describe("Installed app description."),
  version: z.string().describe("Installed app version."),
  iconSvg: z.string().optional(),
  iconDataUrl: z.string().optional(),
  online: z.boolean().describe("Whether the app UI Bridge WS is currently connected."),
  capabilities: z.array(ExposedCapabilityInfoSchema).describe("Exposed capabilities for this app.")
}).describe("One app entry in the unified capability catalog.");
var DelegatedSessionInfoSchema = z.object({
  sessionId: z.string().describe("Visible DSH main session identifier."),
  appId: z.string().describe("Originating App Center app identifier."),
  appName: z.string().describe("Originating app display name."),
  title: z.string().describe("Human-readable delegated session title."),
  cwd: z.string().describe("Workspace directory where DSH executes the delegated task."),
  preset: z.string().describe("DSH agent preset used for the delegated session."),
  prompt: z.string().optional().describe("Initial task prompt sent to DSH."),
  running: z.boolean().optional().describe("Whether the delegated DSH session is currently running."),
  createdAt: z.string().describe("ISO-8601 creation timestamp."),
  updatedAt: z.string().optional().describe("ISO-8601 last-update timestamp.")
}).describe("Metadata for a visible DSH main session delegated by an App Center app.");
var CapabilityInvokeOptionsSchema = z.object({
  autoWake: z.boolean().optional().describe("Automatically wake/navigate to offline ui-rpc apps (default true)."),
  timeoutMs: z.number().int().positive().max(6e4).optional().describe("Per-invocation timeout override in milliseconds.")
}).describe("Options controlling per-APP capability invocation.");
var CapabilityInvokeResultSchema = z.object({
  ok: z.boolean().describe("Whether the capability invocation succeeded."),
  appId: z.string().describe("Target app identifier."),
  action: z.string().describe("Target action name."),
  mode: AppProvidedActionModeSchema,
  woke: z.boolean().optional().describe("True if App Center woke the app UI for this call."),
  durationMs: z.number().describe("Wall-clock duration in milliseconds."),
  result: z.unknown().optional().describe("Structured result returned by the action."),
  error: z.string().optional().describe("Error message if ok is false.")
}).describe("Result returned from invoking an exposed app capability.");
var ModelSelectionChoiceSchema = z.object({
  provider: z.string().min(1).describe("LLM provider identifier."),
  model: z.string().min(1).describe("Model identifier."),
  reasoningEffort: z.string().optional().describe("Optional reasoning effort tier.")
}).describe("Selected LLM provider, model, and optional reasoning effort.");
var AppModelsConfigSchema = z.object({
  primary: ModelSelectionChoiceSchema.nullable(),
  auxiliary: ModelSelectionChoiceSchema.nullable()
}).describe("Two-tier app AI model configuration (primary and auxiliary).");
var AppModelsStateSchema = z.object({
  configured: AppModelsConfigSchema,
  effective: AppModelsConfigSchema
}).describe("Configured and resolved effective two-tier app AI models.");
var LlmQueueStatsSchema = z.object({
  active: z.number().describe("Currently running direct LLM calls."),
  queued: z.number().describe("Pending direct LLM calls waiting in FIFO queue."),
  maxConcurrency: z.number().describe("Configured global max concurrency.")
}).describe("Global direct-LLM concurrency queue statistics.");
var ModelCatalogPayloadSchema = z.object({
  default: ModelSelectionChoiceSchema.nullable(),
  routableProviders: z.array(z.string()),
  groups: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      models: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          description: z.string().optional(),
          reasoning: z.object({
            efforts: z.array(
              z.object({
                id: z.string(),
                name: z.string(),
                description: z.string().optional()
              })
            ),
            defaultEffort: z.string().optional()
          }).optional()
        })
      )
    })
  ),
  failures: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      message: z.string()
    })
  )
}).describe("Available Host LLM providers and models.");
var VoiceStatusInfoSchema = z.object({
  sttAvailable: z.boolean(),
  sttProvider: z.string().nullable(),
  sttIsRemote: z.boolean(),
  ttsAvailable: z.boolean(),
  ttsProvider: z.string().nullable(),
  ttsIsRemote: z.boolean()
}).describe("Remote speech-to-text and text-to-speech availability status.");
var BridgeStatusInfoSchema = z.object({
  running: z.boolean(),
  host: z.string(),
  port: z.number(),
  httpUrl: z.string(),
  wsUrl: z.string(),
  startedAt: z.string(),
  runtimeFile: z.string()
}).describe("Local loopback Capability Bridge server status.");
var AppSettingFieldTypeSchema = z.enum(["boolean", "select", "text", "number", "path"]).describe("Declarative app setting input field type.");
var AppSettingOptionSchema = z.object({
  value: z.string().describe("Option value persisted to settings.json."),
  label: z.string().describe("Human-readable option label."),
  description: z.string().optional().describe("Optional option helper description.")
}).describe("One selectable option for a select setting field.");
var AppSettingFieldSchema = z.object({
  key: z.string().min(1).describe("Stable setting key persisted in data/settings.json."),
  type: AppSettingFieldTypeSchema,
  label: z.string().min(1).describe("Human-readable setting label."),
  description: z.string().optional().describe("Optional helper text explaining the setting."),
  group: z.string().optional().describe("Optional UI section group name."),
  default: z.union([z.boolean(), z.string(), z.number()]).optional().describe("Default value when unset."),
  placeholder: z.string().optional().describe("Optional input placeholder."),
  options: z.array(AppSettingOptionSchema).optional().describe("Choices when type is select."),
  min: z.number().optional().describe("Minimum numeric bound when type is number."),
  max: z.number().optional().describe("Maximum numeric bound when type is number."),
  step: z.number().positive().optional().describe("Numeric step increment when type is number."),
  pathKind: z.enum(["directory", "file"]).optional().describe("Picker mode when type is path."),
  secret: z.boolean().optional().describe("Render text input masked as a password/secret field.")
}).describe("One declarative setting field declared in app.json settings.");
var AppPendingUpgradeInfoSchema = z.object({
  fromVersion: z.string().describe("Previously synced upstream baseline version."),
  toVersion: z.string().describe("New upstream package version awaiting merge or reset."),
  packageName: z.string().describe("Upstream NPM / DSH plugin package name."),
  upstreamDir: z.string().describe("Filesystem path to the immutable upstream app payload."),
  baselineCommit: z.string().describe("Git commit SHA of the last synced upstream baseline."),
  detectedAt: z.string().describe("ISO-8601 timestamp when the upgrade conflict was detected."),
  changedFiles: z.array(z.string()).describe("User-modified or untracked files preventing fast-forward sync."),
  dismissed: z.boolean().optional().describe("True when user chose to snooze/dismiss the upgrade banner.")
}).describe("Pending upstream plugin upgrade metadata for a user-customized app working copy.");
var AppSummarySchema = z.object({
  id: z.string().describe("Unique app identifier."),
  name: z.string().describe("Display name."),
  description: z.string().describe("Short description."),
  version: z.string().describe("Semver version string."),
  icon: z.string().describe("Icon filename relative to appDir."),
  iconSvg: z.string().optional(),
  iconDataUrl: z.string().optional(),
  packageName: z.string().optional().describe("Optional DSH plugin / NPM package name for this app."),
  appDir: z.string(),
  bundlePath: z.string(),
  bundleInstalled: z.boolean(),
  running: z.boolean().optional(),
  runtimeType: z.enum(["native-shell", "custom"]),
  formFactor: AppFormFactorSchema,
  displayMode: AppDisplayModeSchema,
  hasMainView: z.boolean(),
  source: AppSourceMetadataSchema.optional(),
  embedUrl: z.string().optional(),
  primaryShortcut: z.string().optional(),
  capabilities: AppCapabilitiesSchema,
  cuaPolicy: CuaPolicySchema,
  mode: UserModeSchema.optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  buildSessionCount: z.number(),
  runtimeSessionCount: z.number(),
  runningSessionCount: z.number(),
  exposedActions: z.array(AppProvidedActionSchema).optional(),
  settingsSchema: z.array(AppSettingFieldSchema).optional(),
  settingsEntry: z.string().optional(),
  pendingUpgrade: AppPendingUpgradeInfoSchema.nullable().optional()
}).describe("Summary representation of an installed App Center application.");
var AppManifestV2Schema = z.object({
  schemaVersion: z.union([z.literal(1), z.literal(2)]),
  id: z.string(),
  name: z.string(),
  description: z.string(),
  version: z.string(),
  icon: z.string(),
  packageName: z.string().optional(),
  displayMode: AppDisplayModeSchema.optional(),
  hasMainView: z.boolean().optional(),
  source: AppSourceMetadataSchema.optional(),
  category: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  mode: UserModeSchema.optional(),
  runtime: z.record(z.string(), z.unknown()).optional(),
  capabilities: PartialAppCapabilitiesSchema.optional(),
  permissions: z.object({ cuaPolicy: CuaPolicySchema.optional() }).optional(),
  provides: AppProvidesConfigSchema.optional(),
  settings: z.array(AppSettingFieldSchema).optional(),
  settingsEntry: z.string().optional()
}).describe("Parsed app.json manifest for an App Center application.");
var AppSessionInfoSchema = z.object({
  id: z.string(),
  title: z.string(),
  initialPrompt: z.string().optional(),
  scopeKey: z.string().optional(),
  hidden: z.boolean().optional(),
  preview: z.string().optional(),
  pinned: z.boolean().optional(),
  messageCount: z.number().optional(),
  role: z.enum(["build", "runtime"]),
  running: z.boolean(),
  cwd: z.string().optional(),
  agentPreset: z.string().optional(),
  createdAt: z.union([z.string(), z.number()]).optional(),
  updatedAt: z.union([z.string(), z.number()]).optional()
}).describe("Metadata for a build or runtime agent session belonging to an app.");
var AppDetailSchema = z.object({
  app: AppSummarySchema,
  manifest: AppManifestV2Schema,
  sessions: z.object({
    build: z.array(AppSessionInfoSchema),
    runtime: z.array(AppSessionInfoSchema)
  })
}).describe("Detailed app metadata, full manifest, and categorized sessions.");
var BuiltinAppCatalogItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  version: z.string(),
  packageName: z.string().optional(),
  category: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  icon: z.string().optional(),
  iconSvg: z.string().optional(),
  iconDataUrl: z.string().optional(),
  primaryShortcut: z.string().optional(),
  capabilities: AppCapabilitiesSchema,
  hasMainView: z.boolean(),
  suggestedDisplayMode: AppDisplayModeSchema,
  installed: z.boolean(),
  installedAppId: z.string().optional(),
  installedVersion: z.string().optional(),
  hasUpdate: z.boolean()
}).describe("One bundled flagship application catalog entry.");
var InstallAppCandidateSchema = z.object({
  index: z.number(),
  id: z.string(),
  name: z.string(),
  description: z.string(),
  version: z.string(),
  icon: z.string().optional(),
  iconSvg: z.string().optional(),
  iconDataUrl: z.string().optional(),
  primaryShortcut: z.string().optional(),
  capabilities: AppCapabilitiesSchema,
  hasMainView: z.boolean(),
  suggestedDisplayMode: AppDisplayModeSchema,
  source: AppSourceMetadataSchema,
  subpath: z.string().optional(),
  alreadyInstalled: z.boolean().optional()
}).describe("Staged candidate app ready for user review before installation.");
var InstallPreviewPayloadSchema = z.object({
  stagingId: z.string(),
  candidates: z.array(InstallAppCandidateSchema)
}).describe("Two-step installation inspection preview.");
var CapabilityApprovalDecisionSchema = z.enum(["allow_once", "allow_always", "deny"]).describe("User decision on a pending high-risk capability approval.");
var CapabilityApprovalRequestSchema = z.object({
  approvalId: z.string(),
  appId: z.string(),
  appName: z.string(),
  capability: AppCapabilityKeySchema,
  action: z.string(),
  summary: z.string(),
  details: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.number(),
  expiresAt: z.number()
}).describe("Active pending approval request waiting for user confirmation.");
var PendingNavIntentSchema = z.object({
  view: z.enum(["troubleshoot", "create", "detail", "list"]),
  appId: z.string().optional(),
  sessionId: z.string().optional(),
  error: z.string().optional(),
  createdAt: z.string()
}).describe("Cross-window navigation intent targeting the App Center UI.");
var ActiveBuildSummarySchema = z.object({
  appId: z.string(),
  appName: z.string(),
  sessionId: z.string(),
  title: z.string().optional(),
  initialPrompt: z.string().optional(),
  running: z.boolean(),
  phase: z.enum(["thinking", "tool", "subagent", "approval", "question", "idle"]).optional(),
  detail: z.string().optional(),
  updatedAt: z.string().optional()
}).describe("Live summary of an active app build or iteration session.");
var HubSessionItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  appId: z.string().optional(),
  appName: z.string().optional(),
  initialPrompt: z.string().optional(),
  preview: z.string().optional(),
  running: z.boolean(),
  pinned: z.boolean().optional(),
  messageCount: z.number().optional(),
  createdAt: z.union([z.string(), z.number()]).optional(),
  updatedAt: z.union([z.string(), z.number()]).optional()
}).describe("Visible App Center Hub or app build conversation entry for history list.");
var DiagnosticCheckItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(["ok", "warn", "error"]),
  summary: z.string(),
  detail: z.string().optional(),
  fixable: z.boolean().optional()
}).describe("One self-check diagnostic result.");
var DiagnosticsReportSchema = z.object({
  checkedAt: z.string(),
  overall: z.enum(["ok", "warn", "error"]),
  checks: z.array(DiagnosticCheckItemSchema),
  bridgeUrl: z.string().optional()
}).describe("Complete App Center environment diagnostics report.");
var CreationPromptStatusSchema = z.object({
  running: z.boolean(),
  timeline: z.record(z.string(), z.unknown()).nullable(),
  lastError: z.string().optional(),
  lastAssistantText: z.string().optional(),
  messages: z.array(z.record(z.string(), z.unknown())).optional(),
  appId: z.string().optional(),
  appName: z.string().optional(),
  title: z.string().optional(),
  initialPrompt: z.string().optional(),
  bundleInstalled: z.boolean().optional(),
  pendingInput: z.array(z.enum(["approval", "question", "other"])).optional(),
  liveActivity: z.record(z.string(), z.unknown()).optional()
}).describe("Live status, timeline projection, and messages for an active creation session.");
var AppCenterStatePayloadSchema = z.object({
  mode: UserModeSchema.nullable(),
  onboardingCompletedVersion: z.number(),
  currentOnboardingVersion: z.number(),
  pluginScopes: PluginScopesSchema,
  appModels: AppModelsStateSchema,
  llmMaxConcurrency: z.number(),
  llmQueue: LlmQueueStatsSchema.optional(),
  builtinApps: z.array(BuiltinAppCatalogItemSchema),
  hotkeys: z.array(GlobalHotkeyBindingSchema).optional(),
  helper: HelperStatusInfoSchema.optional(),
  bridge: BridgeStatusInfoSchema.nullable(),
  apps: z.array(AppSummarySchema),
  activeBuilds: z.array(ActiveBuildSummarySchema).optional(),
  hubSessions: z.array(HubSessionItemSchema).optional(),
  pendingApprovals: z.array(CapabilityApprovalRequestSchema),
  pendingNav: PendingNavIntentSchema.nullable().optional(),
  speechAvailable: z.boolean(),
  voice: VoiceStatusInfoSchema,
  paths: z.object({
    appsDir: z.string(),
    applicationsDir: z.string()
  }),
  defaultCuaPolicy: DefaultCuaPolicySchema,
  exposedCapabilities: z.array(ExposedCapabilityInfoSchema).optional()
}).describe("Complete App Center state snapshot synchronized to the Client store.");
var AppCenterStreamEventSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("apps-changed"),
    appId: z.string().optional(),
    reason: z.string().optional(),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("plugin-scopes-changed"),
    pluginScopes: PluginScopesSchema,
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("hidden-sessions-changed"),
    sessionIds: z.array(z.string()),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("pending-nav"),
    nav: PendingNavIntentSchema,
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("approvals-changed"),
    pendingApprovals: z.array(CapabilityApprovalRequestSchema),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("hotkeys-changed"),
    hotkeys: z.array(GlobalHotkeyBindingSchema),
    conflicts: z.array(HotkeyConflictInfoSchema),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("capabilities-changed"),
    appId: z.string().optional(),
    capabilities: z.array(ExposedCapabilityInfoSchema),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("navigate-app"),
    appId: z.string(),
    reason: z.string().optional(),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("open-session"),
    sessionId: z.string(),
    appId: z.string().optional(),
    title: z.string().optional(),
    cwd: z.string().optional(),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("delegated-session-created"),
    session: DelegatedSessionInfoSchema,
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("build-activity"),
    sessionId: z.string(),
    appId: z.string().optional(),
    activeBuilds: z.array(ActiveBuildSummarySchema).optional(),
    timestamp: z.number()
  }),
  z.object({
    type: z.literal("state-invalidated"),
    reason: z.string().optional(),
    timestamp: z.number()
  })
]).describe("Real-time Host -> Client push event yielded by appCenterSettings/watchEvents.");
var ListAppsResultSchema = z.object({ apps: z.array(AppSummarySchema) });
var GetAppRequestSchema = z.object({ appId: z.string().min(1).describe("Target app identifier.") });
var LaunchAppRequestSchema = z.object({ appId: z.string().min(1).describe("App to launch.") });
var LaunchAppResultSchema = z.object({
  bundlePath: z.string(),
  launched: z.boolean(),
  mode: AppDisplayModeSchema.optional()
});
var QuitAppRequestSchema = z.object({ appId: z.string().min(1).describe("App to quit.") });
var QuitAppResultSchema = z.object({
  quitAttempted: z.boolean(),
  signaledPids: z.array(z.number())
});
var RepackAppRequestSchema = z.object({
  appId: z.string().min(1).describe("App to repack into ~/Applications."),
  relaunch: z.boolean().optional().describe("Relaunch the .app bundle after repacking.")
});
var RepackAppResultSchema = z.object({
  bundlePath: z.string(),
  signed: z.boolean(),
  relaunched: z.boolean().optional()
});
var DeleteAppRequestSchema = z.object({
  appId: z.string().min(1).describe("App to uninstall and delete."),
  removeFiles: z.boolean().optional().describe("Also remove source directory under ~/.dsh/app-center/apps.")
});
var DeleteAppResultSchema = z.object({ deleted: z.literal(true) });
var UpdateAppMetaRequestSchema = z.object({
  appId: z.string().min(1).describe("App identifier to edit."),
  name: z.string().optional().describe("Updated display name."),
  description: z.string().optional().describe("Updated short description."),
  iconSvg: z.string().optional().describe("Updated inline SVG icon markup."),
  iconDataUrl: z.string().optional().describe("Updated PNG/WebP icon data URL."),
  displayMode: AppDisplayModeSchema.optional().describe("Updated presentation mode.")
});
var UpdateCapabilitiesRequestSchema = z.object({
  appId: z.string().min(1).describe("App identifier."),
  capabilities: PartialAppCapabilitiesSchema.describe("Capability flags to update."),
  cuaPolicy: CuaPolicySchema.optional().describe("Optional CUA policy override.")
});
var AppResultSchema = z.object({ app: AppSummarySchema });
var InspectInstallSourceRequestSchema = z.object({
  sourceType: InstallSourceTypeSchema,
  location: z.string().min(1).describe("Repository URL, npm spec, archive path, or local folder path."),
  ref: z.string().optional().describe("Optional Git branch/tag/commit ref."),
  subpath: z.string().optional().describe("Optional subdirectory within repo/archive.")
});
var ConfirmInstallAppRequestSchema = z.object({
  stagingId: z.string().min(1).describe("Staging token returned by inspectInstallSource."),
  candidateIndex: z.number().int().nonnegative().optional(),
  appId: z.string().optional(),
  name: z.string().optional(),
  displayMode: AppDisplayModeSchema,
  overwrite: z.boolean().optional()
});
var CancelInstallStagingRequestSchema = z.object({
  stagingId: z.string().min(1).describe("Staging token to cancel and clean up.")
});
var CancelInstallStagingResultSchema = z.object({ canceled: z.boolean() });
var CheckAppUpdateRequestSchema = z.object({ appId: z.string().min(1) });
var CheckAppUpdateResultSchema = z.object({
  hasUpdate: z.boolean(),
  currentVersion: z.string(),
  latestVersion: z.string().optional(),
  reason: z.string().optional()
});
var UpdateInstalledAppRequestSchema = z.object({ appId: z.string().min(1) });
var ListBuiltinAppsResultSchema = z.object({ builtins: z.array(BuiltinAppCatalogItemSchema) });
var InstallBuiltinAppRequestSchema = z.object({
  builtinId: z.string().min(1).describe("Built-in flagship app identifier."),
  displayMode: AppDisplayModeSchema.optional(),
  overwrite: z.boolean().optional(),
  preferLocal: z.boolean().optional(),
  preferRemote: z.boolean().optional()
});
var PickLocalInstallPathRequestSchema = z.object({
  kind: z.enum(["directory", "archive", "file"]).describe("Whether to pick a folder, archive file, or regular file.")
});
var PickLocalInstallPathResultSchema = z.object({ path: z.string().nullable() });
var GetAppSettingsRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier.")
});
var GetAppSettingsResultSchema = z.object({
  appId: z.string(),
  schema: z.array(AppSettingFieldSchema),
  values: z.record(z.string(), z.unknown()),
  settingsEntry: z.string().optional()
});
var UpdateAppSettingsRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier."),
  values: z.record(z.string(), z.unknown()).describe("Partial settings values patch to merge and persist.")
});
var UpdateAppSettingsResultSchema = z.object({
  appId: z.string(),
  values: z.record(z.string(), z.unknown())
});
var StartUpgradeAppRequestSchema = z.object({
  appId: z.string().min(1).describe("Customized app identifier with a pending upstream upgrade."),
  mode: UserModeSchema.optional()
});
var StartUpgradeAppResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  appId: z.string(),
  fromVersion: z.string(),
  toVersion: z.string()
});
var ResetAppToUpstreamRequestSchema = z.object({
  appId: z.string().min(1).describe("App identifier to backup and reset to the latest upstream release.")
});
var ResetAppToUpstreamResultSchema = z.object({
  app: AppSummarySchema,
  backupBranch: z.string().optional(),
  version: z.string()
});
var DismissPendingUpgradeRequestSchema = z.object({
  appId: z.string().min(1).describe("App identifier whose pending upgrade banner should be dismissed.")
});
var DismissPendingUpgradeResultSchema = z.object({
  ok: z.literal(true),
  appId: z.string()
});
var ListCapabilityCatalogRequestSchema = z.object({
  includeDisabled: z.boolean().optional().describe("Owner-only: include capabilities where allowPlugins is false.")
});
var ListCapabilityCatalogResultSchema = z.object({
  apps: z.array(AppCapabilityCatalogEntrySchema)
});
var ListCapabilitiesRequestSchema = z.object({
  appId: z.string().optional().describe("Optional appId filter to list capabilities for one app."),
  includeDisabled: z.boolean().optional().describe("Owner-only: include capabilities where allowPlugins is false.")
});
var ListCapabilitiesResultSchema = z.object({
  capabilities: z.array(ExposedCapabilityInfoSchema)
});
var GetCapabilitySchemaRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier."),
  action: z.string().min(1).describe("Target exposed action name.")
});
var GetCapabilitySchemaResultSchema = z.object({
  capability: ExposedCapabilityInfoSchema
});
var InvokeCapabilityRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier."),
  action: z.string().min(1).describe("Target exposed action name."),
  input: z.unknown().optional().describe("JSON input validated against the action inputSchema."),
  options: CapabilityInvokeOptionsSchema.optional()
});
var GetCapabilityPolicyRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier.")
});
var GetCapabilityPolicyResultSchema = z.object({
  appId: z.string(),
  policy: ResolvedAppCapabilityPolicySchema
});
var UpdateCapabilityPolicyRequestSchema = z.object({
  appId: z.string().min(1).describe("Target app identifier."),
  actions: z.record(z.string(), ActionExposurePatchSchema).optional(),
  allowCallOtherApps: z.boolean().optional(),
  callOtherAppsScope: CallOtherAppsScopeSchema.optional(),
  allowedTargets: z.array(AppAllowedTargetSchema).optional(),
  allowDshDelegation: z.boolean().optional()
});
var UpdateCapabilityPolicyResultSchema = z.object({
  appId: z.string(),
  policy: ResolvedAppCapabilityPolicySchema
});
var StartCreateRequestSchema = z.object({
  idea: z.string().min(1).describe("User prompt describing the app to create."),
  mode: UserModeSchema.optional(),
  name: z.string().optional(),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional()
});
var StartCreateResultSchema = z.object({
  appId: z.string(),
  appDir: z.string(),
  sessionId: z.string(),
  presetId: z.string()
});
var StartHubChatRequestSchema = z.object({
  prompt: z.string().min(1).describe("User message for the App Center Hub Agent."),
  mode: UserModeSchema.optional(),
  mentionedAppIds: z.array(z.string()).optional().describe("Installed app IDs explicitly mentioned via @."),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional()
});
var StartHubChatResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  cwd: z.string(),
  title: z.string(),
  appId: z.string().optional(),
  appName: z.string().optional()
});
var ListHubSessionsResultSchema = z.object({
  sessions: z.array(HubSessionItemSchema)
});
var UpdateHubSessionRequestSchema = z.object({
  sessionId: z.string().min(1),
  title: z.string().optional(),
  pinned: z.boolean().optional()
});
var UpdateHubSessionResultSchema = z.object({
  session: HubSessionItemSchema.nullable()
});
var DeleteHubSessionRequestSchema = z.object({
  sessionId: z.string().min(1)
});
var DeleteHubSessionResultSchema = z.object({
  deleted: z.boolean()
});
var StartIterateRegionSchema = z.object({
  x: z.number().optional(),
  y: z.number().optional(),
  w: z.number().optional(),
  h: z.number().optional(),
  viewportWidth: z.number().optional(),
  viewportHeight: z.number().optional()
}).describe("Normalized or viewport region selected in the quick-edit annotation overlay.");
var StartIterateRequestSchema = z.object({
  appId: z.string().min(1).describe("Existing app identifier to iterate on."),
  instruction: z.string().optional(),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional(),
  screenshotDataUrl: z.string().optional().describe("Optional PNG/JPEG data URL of annotated quick-edit screenshot (<= 6MB)."),
  region: StartIterateRegionSchema.optional(),
  domHint: z.string().optional().describe("Optional DOM element hint near the annotated region."),
  hasAnnotations: z.boolean().optional().describe("Whether visual annotations were drawn."),
  openBuildPanel: z.boolean().optional().describe("Open the standalone Swift Build Panel popup for this iteration session.")
});
var StartIterateResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  buildPanelOpened: z.boolean().optional(),
  imageFallbackUsed: z.boolean().optional()
});
var OpenBuildPanelRequestSchema = z.object({
  appId: z.string().min(1).describe("Owning app identifier."),
  sessionId: z.string().min(1).describe("Active build or iteration session identifier.")
});
var OpenBuildPanelResultSchema = z.object({
  opened: z.boolean().describe("Whether the standalone Swift Build Panel popup was opened or focused.")
});
var GetCreationPromptStatusRequestSchema = z.object({
  sessionId: z.string().min(1).describe("Creation or iteration session identifier.")
});
var ReadVisualFileRequestSchema = z.object({
  sessionId: z.string().optional(),
  appId: z.string().optional(),
  visualPath: z.string().min(1).describe("Relative or workspace path to local HTML prototype file.")
});
var ReadVisualFileResultSchema = z.object({
  html: z.string(),
  resolvedPath: z.string()
});
var SelectSessionModelRequestSchema = z.object({
  sessionId: z.string().min(1),
  provider: z.string().min(1),
  model: z.string().min(1),
  reasoningEffort: z.string().optional()
});
var SelectSessionModelResultSchema = z.object({ ok: z.boolean() });
var ListHiddenSessionIdsResultSchema = z.object({
  sessionIds: z.array(z.string())
});
var EnsureHelperInstalledRequestSchema = z.object({
  relaunch: z.boolean().optional().describe("Force-relaunch Helper after ensuring installation.")
});
var ListHotkeysResultSchema = z.object({
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema)
});
var SetHotkeyRequestSchema = z.object({
  binding: GlobalHotkeyBindingSchema
});
var SetHotkeyResultSchema = z.object({
  binding: GlobalHotkeyBindingSchema,
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema)
});
var RemoveHotkeyRequestSchema = z.object({
  id: z.string().min(1).describe("Hotkey binding identifier to delete.")
});
var RemoveHotkeyResultSchema = z.object({
  removed: z.boolean(),
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema)
});
var OpenAppFloatingRequestSchema = z.object({
  appId: z.string().min(1),
  mode: z.enum(["capsule", "panel", "spotlight"]).optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  x: z.number().optional(),
  y: z.number().optional(),
  entry: z.string().optional()
});
var CloseAppFloatingRequestSchema = z.object({ appId: z.string().min(1) });
var AppFloatingResultSchema = z.object({
  ok: z.boolean(),
  visible: z.boolean()
});
var PlanHotkeyWorkflowRequestSchema = z.object({
  scope: HotkeyScopeSchema.optional().describe("Hotkey tier: system or app."),
  appId: z.string().min(1).optional().describe("Owning app identifier (omit or __system__ for system scope)."),
  instruction: z.string().min(1).describe("Natural-language description of what the shortcut should do."),
  inputsHint: z.array(HotkeyInputSourceSchema).optional().describe("Optional user-selected pre-input collectors to prioritize."),
  existingBinding: GlobalHotkeyBindingSchema.optional().describe(
    "Optional existing binding when updating an existing hotkey with natural language."
  )
});
var PlanHotkeyWorkflowResultSchema = z.object({
  label: z.string().describe("Suggested short display label for the hotkey."),
  summary: z.string().describe("Human-readable summary explaining what the composed workflow does."),
  action: GlobalHotkeyActionSchema.describe("Planned hotkey action type."),
  inputs: z.array(HotkeyInputSourceSchema).describe("Planned composable pre-input collectors."),
  steps: z.array(HotkeyWorkflowStepSchema).describe("Ordered validated mixed workflow steps."),
  usedAi: z.boolean().describe("True when planned via LLM, false when produced by deterministic fallback.")
});
var TestHotkeyRequestSchema = z.object({
  id: z.string().min(1).describe("Saved hotkey binding identifier to trigger for a live test run.")
});
var TestHotkeyResultSchema = z.object({
  ok: z.boolean(),
  action: z.string(),
  runId: z.string().optional(),
  skipped: z.boolean().optional(),
  error: z.string().optional()
});
var OpenHelperPermissionRequestSchema = z.object({
  permission: HelperPermissionKindSchema
});
var OpenHelperPermissionResultSchema = z.object({
  ok: z.boolean(),
  permission: HelperPermissionKindSchema
});
var SetModeRequestSchema = z.object({ mode: UserModeSchema });
var SetModeResultSchema = z.object({ mode: UserModeSchema });
var CompleteOnboardingRequestSchema = z.object({
  version: z.number().int().positive(),
  mode: UserModeSchema,
  pluginScopes: PluginScopesSchema
});
var CompleteOnboardingResultSchema = z.object({
  onboardingCompletedVersion: z.number(),
  mode: UserModeSchema,
  pluginScopes: PluginScopesSchema
});
var SetPluginScopesRequestSchema = z.object({
  pluginScopes: PluginScopesSchema.partial()
});
var SetPluginScopesResultSchema = z.object({ pluginScopes: PluginScopesSchema });
var SetAppModelsRequestSchema = z.object({
  primary: ModelSelectionChoiceSchema.nullable().optional(),
  auxiliary: ModelSelectionChoiceSchema.nullable().optional()
});
var SetAppModelsResultSchema = z.object({ appModels: AppModelsStateSchema });
var SetLlmMaxConcurrencyRequestSchema = z.object({
  maxConcurrency: z.number().int().min(1).max(100)
});
var SetLlmMaxConcurrencyResultSchema = z.object({
  llmMaxConcurrency: z.number(),
  llmQueue: LlmQueueStatsSchema
});
var SetDefaultCuaPolicyRequestSchema = z.object({ policy: DefaultCuaPolicySchema });
var SetDefaultCuaPolicyResultSchema = z.object({
  defaultCuaPolicy: DefaultCuaPolicySchema
});
var ResolveApprovalRequestSchema = z.object({
  approvalId: z.string().min(1),
  decision: CapabilityApprovalDecisionSchema
});
var ResolveApprovalResultSchema = z.object({ ok: z.literal(true) });
var SyncVoiceRemoteResultSchema = z.object({ voice: VoiceStatusInfoSchema });
var OpenPathInFinderRequestSchema = z.object({
  target: z.enum(["appsDir", "applicationsDir", "appDir", "bundle"]),
  appId: z.string().optional()
});
var OpenPathInFinderResultSchema = z.object({
  opened: z.boolean(),
  path: z.string()
});
var AutoFixDiagnosticsRequestSchema = z.object({
  checkIds: z.array(z.string()).optional()
});
var AutoFixDiagnosticsResultSchema = z.object({
  fixed: z.array(z.string()),
  report: DiagnosticsReportSchema
});
var ConsumePendingNavResultSchema = z.object({
  nav: PendingNavIntentSchema.nullable()
});

// src/shared/typert.ts
var APP_CENTER_PACKAGE_NAME = "dsh-app-center";
function makeCodec(typeSymbol, schema, description) {
  let cachedJsonSchema;
  return {
    mode: "strict",
    typeSymbol,
    create: () => schema,
    ...description ? { description } : {},
    get jsonSchema() {
      return cachedJsonSchema ??= toJsonSchema(schema);
    }
  };
}
function unaryNoArgs(service, method, description, resultSchema) {
  return {
    service,
    description,
    invocation: { kind: "direct" },
    parameters: [],
    cancellation: { parameter: "signal" },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:result`, resultSchema)
  };
}
function unaryWithRequest(service, method, description, requestSchema, resultSchema, options) {
  const codec = makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:request`, requestSchema);
  return {
    service,
    description,
    invocation: { kind: "direct" },
    parameters: [
      {
        name: "request",
        wire: "request",
        description: `Request payload for ${service}/${method}.`,
        source: "json",
        codec,
        strictCodec: codec,
        ...options?.acceptsUndefined ? { acceptsUndefined: true } : {}
      }
    ],
    cancellation: { parameter: "signal" },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:result`, resultSchema)
  };
}
function streamNoArgs(service, method, description, itemSchema) {
  return {
    service,
    description,
    mode: "stream",
    invocation: { kind: "direct" },
    parameters: [],
    cancellation: { parameter: "signal" },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:item`, itemSchema)
  };
}
var APP_CENTER_REMOTE_SPEC = {
  package: APP_CENTER_PACKAGE_NAME,
  methods: {
    // Domain 1: appCenterApps
    "appCenterApps/listApps": unaryNoArgs(
      "appCenterApps",
      "listApps",
      "List all installed App Center applications.",
      ListAppsResultSchema
    ),
    "appCenterApps/getApp": unaryWithRequest(
      "appCenterApps",
      "getApp",
      "Fetch detailed manifest, status, and sessions for one application.",
      GetAppRequestSchema,
      AppDetailSchema
    ),
    "appCenterApps/launchApp": unaryWithRequest(
      "appCenterApps",
      "launchApp",
      "Launch an installed macOS .app bundle (packing first if needed).",
      LaunchAppRequestSchema,
      LaunchAppResultSchema
    ),
    "appCenterApps/quitApp": unaryWithRequest(
      "appCenterApps",
      "quitApp",
      "Terminate running processes for an installed macOS .app bundle.",
      QuitAppRequestSchema,
      QuitAppResultSchema
    ),
    "appCenterApps/repackApp": unaryWithRequest(
      "appCenterApps",
      "repackApp",
      "Rebuild and ad-hoc sign an application bundle into ~/Applications.",
      RepackAppRequestSchema,
      RepackAppResultSchema
    ),
    "appCenterApps/deleteApp": unaryWithRequest(
      "appCenterApps",
      "deleteApp",
      "Uninstall an application bundle and optionally remove its source directory.",
      DeleteAppRequestSchema,
      DeleteAppResultSchema
    ),
    "appCenterApps/updateAppMeta": unaryWithRequest(
      "appCenterApps",
      "updateAppMeta",
      "Update app display name, description, icon, or displayMode.",
      UpdateAppMetaRequestSchema,
      AppResultSchema
    ),
    "appCenterApps/updateCapabilities": unaryWithRequest(
      "appCenterApps",
      "updateCapabilities",
      "Update an app\u2019s declared capabilities and per-app CUA policy.",
      UpdateCapabilitiesRequestSchema,
      AppResultSchema
    ),
    "appCenterApps/inspectInstallSource": unaryWithRequest(
      "appCenterApps",
      "inspectInstallSource",
      "Stage and inspect an external app source (GitHub, npm, archive, or local folder).",
      InspectInstallSourceRequestSchema,
      InstallPreviewPayloadSchema
    ),
    "appCenterApps/confirmInstallApp": unaryWithRequest(
      "appCenterApps",
      "confirmInstallApp",
      "Confirm and finalize installation of a staged external app.",
      ConfirmInstallAppRequestSchema,
      AppResultSchema
    ),
    "appCenterApps/cancelInstallStaging": unaryWithRequest(
      "appCenterApps",
      "cancelInstallStaging",
      "Discard a staged external app installation preview.",
      CancelInstallStagingRequestSchema,
      CancelInstallStagingResultSchema
    ),
    "appCenterApps/checkAppUpdate": unaryWithRequest(
      "appCenterApps",
      "checkAppUpdate",
      "Check if a newer version is available for an installed app.",
      CheckAppUpdateRequestSchema,
      CheckAppUpdateResultSchema
    ),
    "appCenterApps/updateInstalledApp": unaryWithRequest(
      "appCenterApps",
      "updateInstalledApp",
      "Update an installed app in place from its origin source.",
      UpdateInstalledAppRequestSchema,
      AppResultSchema
    ),
    "appCenterApps/listBuiltinApps": unaryNoArgs(
      "appCenterApps",
      "listBuiltinApps",
      "List bundled flagship applications and their install/update status.",
      ListBuiltinAppsResultSchema
    ),
    "appCenterApps/installBuiltinApp": unaryWithRequest(
      "appCenterApps",
      "installBuiltinApp",
      "Install or upgrade a bundled flagship application.",
      InstallBuiltinAppRequestSchema,
      AppResultSchema
    ),
    "appCenterApps/pickLocalInstallPath": unaryWithRequest(
      "appCenterApps",
      "pickLocalInstallPath",
      "Open macOS file/folder picker for local app installation or path settings.",
      PickLocalInstallPathRequestSchema,
      PickLocalInstallPathResultSchema
    ),
    "appCenterApps/getAppSettings": unaryWithRequest(
      "appCenterApps",
      "getAppSettings",
      "Get declarative settings schema and merged persisted values for an app.",
      GetAppSettingsRequestSchema,
      GetAppSettingsResultSchema
    ),
    "appCenterApps/updateAppSettings": unaryWithRequest(
      "appCenterApps",
      "updateAppSettings",
      "Merge and persist declarative settings values for an app and broadcast settings:changed.",
      UpdateAppSettingsRequestSchema,
      UpdateAppSettingsResultSchema
    ),
    "appCenterApps/startUpgradeApp": unaryWithRequest(
      "appCenterApps",
      "startUpgradeApp",
      "Start a 3-way AI merge build session to smoothly upgrade a customized app working copy.",
      StartUpgradeAppRequestSchema,
      StartUpgradeAppResultSchema
    ),
    "appCenterApps/resetAppToUpstream": unaryWithRequest(
      "appCenterApps",
      "resetAppToUpstream",
      "Backup user changes to a git branch and reset an app working copy to the latest upstream release.",
      ResetAppToUpstreamRequestSchema,
      ResetAppToUpstreamResultSchema
    ),
    "appCenterApps/dismissPendingUpgrade": unaryWithRequest(
      "appCenterApps",
      "dismissPendingUpgrade",
      "Dismiss/snooze the pending upstream upgrade banner for an app.",
      DismissPendingUpgradeRequestSchema,
      DismissPendingUpgradeResultSchema
    ),
    // Domain 5: appCenterCapabilities (Unified Plugin & Policy Capability API)
    "appCenterCapabilities/listCatalog": unaryWithRequest(
      "appCenterCapabilities",
      "listCatalog",
      "List all installed apps and their plugin-exposed capabilities as a structured catalog.",
      ListCapabilityCatalogRequestSchema,
      ListCapabilityCatalogResultSchema,
      { acceptsUndefined: true }
    ),
    "appCenterCapabilities/listCapabilities": unaryWithRequest(
      "appCenterCapabilities",
      "listCapabilities",
      "List exposed capability actions across installed apps (filtered by allowPlugins unless includeDisabled=true as owner).",
      ListCapabilitiesRequestSchema,
      ListCapabilitiesResultSchema,
      { acceptsUndefined: true }
    ),
    "appCenterCapabilities/getCapabilitySchema": unaryWithRequest(
      "appCenterCapabilities",
      "getCapabilitySchema",
      "Return metadata, exposure flags, and JSON Schema for one app capability action.",
      GetCapabilitySchemaRequestSchema,
      GetCapabilitySchemaResultSchema
    ),
    "appCenterCapabilities/invokeCapability": unaryWithRequest(
      "appCenterCapabilities",
      "invokeCapability",
      "Enforce allowPlugins policy, validate input, and invoke an exposed app capability action.",
      InvokeCapabilityRequestSchema,
      CapabilityInvokeResultSchema
    ),
    "appCenterCapabilities/getPolicy": unaryWithRequest(
      "appCenterCapabilities",
      "getPolicy",
      "Get resolved per-action exposure flags, outbound app allowlist, and DSH delegation policy for one app.",
      GetCapabilityPolicyRequestSchema,
      GetCapabilityPolicyResultSchema
    ),
    "appCenterCapabilities/updatePolicy": unaryWithRequest(
      "appCenterCapabilities",
      "updatePolicy",
      "Owner-only: persist partial capability exposure, outbound app allowlist, or DSH delegation policy updates and resync DSH tools.",
      UpdateCapabilityPolicyRequestSchema,
      UpdateCapabilityPolicyResultSchema
    ),
    // Domain 2: appCenterBuilds
    "appCenterBuilds/startCreate": unaryWithRequest(
      "appCenterBuilds",
      "startCreate",
      "Scaffold a new app workspace and launch a guided creation agent session.",
      StartCreateRequestSchema,
      StartCreateResultSchema
    ),
    "appCenterBuilds/startHubChat": unaryWithRequest(
      "appCenterBuilds",
      "startHubChat",
      "Start a visible App Center Hub Agent session able to orchestrate @mentioned apps, edit apps, or create new apps.",
      StartHubChatRequestSchema,
      StartHubChatResultSchema
    ),
    "appCenterBuilds/listHubSessions": unaryNoArgs(
      "appCenterBuilds",
      "listHubSessions",
      "List all visible App Center Hub and app build conversations for history navigation.",
      ListHubSessionsResultSchema
    ),
    "appCenterBuilds/updateHubSession": unaryWithRequest(
      "appCenterBuilds",
      "updateHubSession",
      "Rename or pin/unpin an App Center Hub or build conversation.",
      UpdateHubSessionRequestSchema,
      UpdateHubSessionResultSchema
    ),
    "appCenterBuilds/deleteHubSession": unaryWithRequest(
      "appCenterBuilds",
      "deleteHubSession",
      "Remove an App Center Hub or build conversation from history.",
      DeleteHubSessionRequestSchema,
      DeleteHubSessionResultSchema
    ),
    "appCenterBuilds/startIterate": unaryWithRequest(
      "appCenterBuilds",
      "startIterate",
      "Start an iteration agent session for an existing app.",
      StartIterateRequestSchema,
      StartIterateResultSchema
    ),
    "appCenterBuilds/openBuildPanel": unaryWithRequest(
      "appCenterBuilds",
      "openBuildPanel",
      "Open or focus the standalone Swift Build Panel popup for an app iteration session.",
      OpenBuildPanelRequestSchema,
      OpenBuildPanelResultSchema
    ),
    "appCenterBuilds/getCreationPromptStatus": unaryWithRequest(
      "appCenterBuilds",
      "getCreationPromptStatus",
      "Read live status, timeline, messages, and activity for a build session.",
      GetCreationPromptStatusRequestSchema,
      CreationPromptStatusSchema
    ),
    "appCenterBuilds/readVisualFile": unaryWithRequest(
      "appCenterBuilds",
      "readVisualFile",
      "Safely read a local HTML prototype file referenced by visual ask_user_question.",
      ReadVisualFileRequestSchema,
      ReadVisualFileResultSchema
    ),
    "appCenterBuilds/getModelCatalog": unaryNoArgs(
      "appCenterBuilds",
      "getModelCatalog",
      "List available Host LLM providers and models.",
      ModelCatalogPayloadSchema
    ),
    "appCenterBuilds/selectSessionModel": unaryWithRequest(
      "appCenterBuilds",
      "selectSessionModel",
      "Switch the active LLM model for a build session.",
      SelectSessionModelRequestSchema,
      SelectSessionModelResultSchema
    ),
    "appCenterBuilds/listHiddenSessionIds": unaryNoArgs(
      "appCenterBuilds",
      "listHiddenSessionIds",
      "Return IDs of hidden app-scoped runtime sessions excluded from the DSH chat sidebar.",
      ListHiddenSessionIdsResultSchema
    ),
    // Domain 3: appCenterHelper
    "appCenterHelper/getHelperStatus": unaryNoArgs(
      "appCenterHelper",
      "getHelperStatus",
      "Inspect installation, running state, TCC permissions, and panels of DSH App Center Helper.app.",
      HelperStatusInfoSchema
    ),
    "appCenterHelper/ensureHelperInstalled": unaryWithRequest(
      "appCenterHelper",
      "ensureHelperInstalled",
      "Ensure DSH App Center Helper.app is installed, running, and synced with hotkeys.",
      EnsureHelperInstalledRequestSchema,
      HelperStatusInfoSchema,
      { acceptsUndefined: true }
    ),
    "appCenterHelper/listHotkeys": unaryNoArgs(
      "appCenterHelper",
      "listHotkeys",
      "List all centralized global shortcuts and any conflicts.",
      ListHotkeysResultSchema
    ),
    "appCenterHelper/setHotkey": unaryWithRequest(
      "appCenterHelper",
      "setHotkey",
      "Create or update a centralized global shortcut and sync to Helper.",
      SetHotkeyRequestSchema,
      SetHotkeyResultSchema
    ),
    "appCenterHelper/removeHotkey": unaryWithRequest(
      "appCenterHelper",
      "removeHotkey",
      "Remove a centralized global shortcut and sync to Helper.",
      RemoveHotkeyRequestSchema,
      RemoveHotkeyResultSchema
    ),
    "appCenterHelper/openAppFloating": unaryWithRequest(
      "appCenterHelper",
      "openAppFloating",
      "Open an app\u2019s non-activating floating capsule or panel via Helper.",
      OpenAppFloatingRequestSchema,
      AppFloatingResultSchema
    ),
    "appCenterHelper/closeAppFloating": unaryWithRequest(
      "appCenterHelper",
      "closeAppFloating",
      "Close an app\u2019s floating panel via Helper.",
      CloseAppFloatingRequestSchema,
      AppFloatingResultSchema
    ),
    "appCenterHelper/planHotkeyWorkflow": unaryWithRequest(
      "appCenterHelper",
      "planHotkeyWorkflow",
      "Plan a composable universal or app-scoped hotkey workflow from natural language.",
      PlanHotkeyWorkflowRequestSchema,
      PlanHotkeyWorkflowResultSchema
    ),
    "appCenterHelper/testHotkey": unaryWithRequest(
      "appCenterHelper",
      "testHotkey",
      "Trigger a saved global hotkey binding immediately to test its collectors, runner, and workflow.",
      TestHotkeyRequestSchema,
      TestHotkeyResultSchema
    ),
    "appCenterHelper/openHelperPermission": unaryWithRequest(
      "appCenterHelper",
      "openHelperPermission",
      "Open macOS System Settings privacy pane for a Helper permission (microphone, screen-recording, accessibility).",
      OpenHelperPermissionRequestSchema,
      OpenHelperPermissionResultSchema
    ),
    // Domain 4: appCenterSettings
    "appCenterSettings/getState": unaryNoArgs(
      "appCenterSettings",
      "getState",
      "Fetch complete App Center state snapshot for initializing the Client store.",
      AppCenterStatePayloadSchema
    ),
    "appCenterSettings/setMode": unaryWithRequest(
      "appCenterSettings",
      "setMode",
      "Switch user experience mode (ordinary or professional).",
      SetModeRequestSchema,
      SetModeResultSchema
    ),
    "appCenterSettings/completeOnboarding": unaryWithRequest(
      "appCenterSettings",
      "completeOnboarding",
      "Mark onboarding completed and persist chosen mode and companion plugin scopes.",
      CompleteOnboardingRequestSchema,
      CompleteOnboardingResultSchema
    ),
    "appCenterSettings/setPluginScopes": unaryWithRequest(
      "appCenterSettings",
      "setPluginScopes",
      "Hot-update companion plugin scopes (betterPtc, betterAsk) without restarting DSH.",
      SetPluginScopesRequestSchema,
      SetPluginScopesResultSchema
    ),
    "appCenterSettings/setAppModels": unaryWithRequest(
      "appCenterSettings",
      "setAppModels",
      "Configure primary and auxiliary two-tier AI models for all apps.",
      SetAppModelsRequestSchema,
      SetAppModelsResultSchema
    ),
    "appCenterSettings/setLlmMaxConcurrency": unaryWithRequest(
      "appCenterSettings",
      "setLlmMaxConcurrency",
      "Dynamically adjust the global direct-LLM concurrency limit (1-100).",
      SetLlmMaxConcurrencyRequestSchema,
      SetLlmMaxConcurrencyResultSchema
    ),
    "appCenterSettings/setDefaultCuaPolicy": unaryWithRequest(
      "appCenterSettings",
      "setDefaultCuaPolicy",
      "Set global default Computer Use approval policy (ask or deny).",
      SetDefaultCuaPolicyRequestSchema,
      SetDefaultCuaPolicyResultSchema
    ),
    "appCenterSettings/resolveApproval": unaryWithRequest(
      "appCenterSettings",
      "resolveApproval",
      "Approve or deny a pending high-risk capability approval request.",
      ResolveApprovalRequestSchema,
      ResolveApprovalResultSchema
    ),
    "appCenterSettings/syncVoiceRemote": unaryNoArgs(
      "appCenterSettings",
      "syncVoiceRemote",
      "Probe and switch DSH STT/TTS providers to remote DeepSeek ASR/TTS.",
      SyncVoiceRemoteResultSchema
    ),
    "appCenterSettings/openPathInFinder": unaryWithRequest(
      "appCenterSettings",
      "openPathInFinder",
      "Open or reveal an App Center directory or .app bundle in macOS Finder.",
      OpenPathInFinderRequestSchema,
      OpenPathInFinderResultSchema
    ),
    "appCenterSettings/runDiagnostics": unaryNoArgs(
      "appCenterSettings",
      "runDiagnostics",
      "Run environment, Bridge, Helper, and voice diagnostics.",
      DiagnosticsReportSchema
    ),
    "appCenterSettings/autoFixDiagnostics": unaryWithRequest(
      "appCenterSettings",
      "autoFixDiagnostics",
      "Attempt automatic remediation for fixable diagnostic warnings/errors.",
      AutoFixDiagnosticsRequestSchema,
      AutoFixDiagnosticsResultSchema,
      { acceptsUndefined: true }
    ),
    "appCenterSettings/consumePendingNav": unaryNoArgs(
      "appCenterSettings",
      "consumePendingNav",
      "Read and clear any pending cross-window navigation intent.",
      ConsumePendingNavResultSchema
    ),
    "appCenterSettings/watchEvents": streamNoArgs(
      "appCenterSettings",
      "watchEvents",
      "Open a live Typert push stream of App Center state, capability, approval, and navigation events.",
      AppCenterStreamEventSchema
    )
  }
};
var TYPERT_REMOTE = createTypertRemoteInfo(
  APP_CENTER_REMOTE_SPEC,
  z2
);
var APP_CENTER_PACKAGE_MODEL = {
  services: [
    {
      key: "appCenter",
      exportName: "AppCenterService",
      summary: "Aggregate App Center Host facade holding the 5 domain services, direct LLM queue execution, and third-party extension hooks.",
      description: "Aggregate Cordis service facade (`ctx.appCenter`) for App Center Host capabilities and extension hooks.",
      tags: [],
      members: [
        { kind: "property", name: "apps", signature: "readonly apps: AppCenterAppsService", summary: "App lifecycle, external installation, and built-in catalog service." },
        { kind: "property", name: "builds", signature: "readonly builds: AppCenterBuildsService", summary: "Creation/iteration session and visual prototype service." },
        { kind: "property", name: "helper", signature: "readonly helper: AppCenterHelperService", summary: "Persistent Helper, centralized hotkeys, and floating panels service." },
        { kind: "property", name: "settings", signature: "readonly settings: AppCenterSettingsService", summary: "Settings, diagnostics, approvals, and live event stream service." },
        { kind: "property", name: "capabilitiesService", signature: "readonly capabilitiesService: AppCenterCapabilitiesService", summary: "Unified plugin-facing capability catalog, invocation, and policy service." },
        { kind: "property", name: "capabilities", signature: "readonly capabilities: AppCapabilitiesManager", summary: "Per-APP capability policy engine, DSH tool registry sync, and execution dispatcher." },
        { kind: "method", name: "completeLlm", signature: "completeLlm(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult>", summary: "Execute a stateless direct LLM completion via the global concurrency queue." },
        { kind: "method", name: "streamLlm", signature: "streamLlm(options: DirectLlmRequestOptions, onChunk?: (chunk: Record<string, unknown>) => void): Promise<DirectLlmCompleteResult>", summary: "Execute a stateless streaming LLM completion via the global concurrency queue." },
        { kind: "method", name: "registerInstallSourceProvider", signature: "registerInstallSourceProvider(provider: InstallSourceProvider): () => void", summary: "Register a third-party external app installation source provider." },
        { kind: "method", name: "registerLifecycleHook", signature: "registerLifecycleHook(hook: AppLifecycleHook): () => void", summary: "Register a lifecycle hook observing app install, update, launch, and delete." },
        { kind: "method", name: "registerAppPlugin", signature: "registerAppPlugin(spec: AppPluginRegistrationSpec): Promise<SyncPluginPackageResult>", summary: "Register an independent DSH APP plugin bundle and synchronize its editable working copy." }
      ],
      types: []
    },
    {
      key: "appCenterApps",
      exportName: "AppCenterAppsService",
      summary: "App lifecycle, external installation, built-in catalog, and per-APP capability discovery & invocation.",
      description: "TypertRemoteService (`appCenterApps/*`) for managing App Center applications and invoking exposed per-APP capabilities.",
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods).filter(([ep]) => ep.startsWith("appCenterApps/")).map(([ep, spec]) => ({
        kind: "method",
        name: ep.slice("appCenterApps/".length),
        signature: `@Remote ${ep.slice("appCenterApps/".length)}(${spec.parameters.length > 0 ? "request, signal?" : "signal?"})`,
        summary: spec.description
      })),
      types: []
    },
    {
      key: "appCenterBuilds",
      exportName: "AppCenterBuildsService",
      summary: "App creation/iteration sessions, visual Ask prototypes, model catalog, and hidden session index.",
      description: "TypertRemoteService (`appCenterBuilds/*`) for build/iteration sessions.",
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods).filter(([ep]) => ep.startsWith("appCenterBuilds/")).map(([ep, spec]) => ({
        kind: "method",
        name: ep.slice("appCenterBuilds/".length),
        signature: `@Remote ${ep.slice("appCenterBuilds/".length)}(${spec.parameters.length > 0 ? "request, signal?" : "signal?"})`,
        summary: spec.description
      })),
      types: []
    },
    {
      key: "appCenterHelper",
      exportName: "AppCenterHelperService",
      summary: "Single persistent macOS Helper, centralized global hotkeys, and floating capsules.",
      description: "TypertRemoteService (`appCenterHelper/*`) for DSH App Center Helper.app management.",
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods).filter(([ep]) => ep.startsWith("appCenterHelper/")).map(([ep, spec]) => ({
        kind: "method",
        name: ep.slice("appCenterHelper/".length),
        signature: `@Remote ${ep.slice("appCenterHelper/".length)}(${spec.parameters.length > 0 ? "request, signal?" : "signal?"})`,
        summary: spec.description
      })),
      types: []
    },
    {
      key: "appCenterSettings",
      exportName: "AppCenterSettingsService",
      summary: "Settings, onboarding, companion plugin scopes, AI models, diagnostics, approvals, and live watchEvents stream.",
      description: "TypertRemoteService (`appCenterSettings/*`) for App Center configuration and live state stream.",
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods).filter(([ep]) => ep.startsWith("appCenterSettings/")).map(([ep, spec]) => ({
        kind: "method",
        name: ep.slice("appCenterSettings/".length),
        signature: spec.mode === "stream" ? `@Remote({ mode: 'stream' }) ${ep.slice("appCenterSettings/".length)}(signal?)` : `@Remote ${ep.slice("appCenterSettings/".length)}(${spec.parameters.length > 0 ? "request, signal?" : "signal?"})`,
        summary: spec.description
      })),
      types: []
    },
    {
      key: "appCenterCapabilities",
      exportName: "AppCenterCapabilitiesService",
      summary: "Unified plugin-facing capability catalog, schema inspection, invocation, and per-APP governance policy management.",
      description: "TypertRemoteService (`appCenterCapabilities/*`) exposing installed APP capabilities cleanly to DSH plugins without per-APP service sprawl.",
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods).filter(([ep]) => ep.startsWith("appCenterCapabilities/")).map(([ep, spec]) => ({
        kind: "method",
        name: ep.slice("appCenterCapabilities/".length),
        signature: `@Remote ${ep.slice("appCenterCapabilities/".length)}(${spec.parameters.length > 0 ? "request, signal?" : "signal?"})`,
        summary: spec.description
      })),
      types: []
    }
  ],
  events: [
    { name: "app-center/apps-changed", mode: "emit", signature: "(payload: { appId?: string; reason?: string }) => void", summary: "Emitted when an app is created, installed, updated, repacked, or deleted.", tags: [] },
    { name: "app-center/app-launched", mode: "emit", signature: "(payload: { appId: string; bundlePath: string; mode?: AppDisplayMode }) => void", summary: "Emitted when a standalone app bundle is launched.", tags: [] },
    { name: "app-center/hotkey-triggered", mode: "emit", signature: "(payload: { bindingId: string; appId: string; action: string; shortcut?: string }) => void", summary: "Emitted when a centralized global hotkey fires from Helper.", tags: [] },
    { name: "app-center/approval-requested", mode: "emit", signature: "(request: CapabilityApprovalRequest) => void", summary: "Emitted when a high-risk capability requires user approval.", tags: [] },
    { name: "app-center/plugin-scopes-changed", mode: "emit", signature: "(scopes: PluginScopes) => void", summary: "Emitted when companion plugin scopes (betterPtc/betterAsk) change.", tags: [] },
    { name: "app-center/capabilities-changed", mode: "emit", signature: "(payload: { appId?: string; capabilities: ExposedCapabilityInfo[] }) => void", summary: "Emitted when exposed per-APP capabilities or exposure policies change.", tags: [] },
    { name: "app-center/navigate-app", mode: "emit", signature: "(payload: { appId: string; reason?: string }) => void", summary: "Emitted when Host requests Client to focus/open an embedded sidebar app (e.g. ui-rpc auto-wake).", tags: [] },
    { name: "app-center/open-session", mode: "emit", signature: "(payload: { sessionId: string; appId?: string; title?: string; cwd?: string }) => void", summary: "Emitted when an APP requests DSH Client to jump to a visible main DSH session.", tags: [] },
    { name: "app-center/delegated-session-created", mode: "emit", signature: "(session: DelegatedSessionInfo) => void", summary: "Emitted when an APP delegates a serious research task into a visible main DSH session.", tags: [] },
    { name: "app-center/hidden-sessions-changed", mode: "emit", signature: "(sessionIds: string[]) => void", summary: "Emitted when hidden app session IDs change.", tags: [] },
    { name: "app-center/pending-nav", mode: "emit", signature: "(nav: PendingNavIntent) => void", summary: "Emitted when a cross-window navigation intent arrives.", tags: [] },
    { name: "app-center/build-activity", mode: "emit", signature: "(payload: { sessionId: string; appId?: string }) => void", summary: "Emitted when build session activity changes.", tags: [] }
  ],
  objects: []
};
var TYPERT = {
  package: APP_CENTER_PACKAGE_NAME,
  face: "host",
  schemas: [
    { name: "AppSummary", create: () => AppSummarySchema },
    { name: "AppDetail", create: () => AppDetailSchema },
    { name: "AppManifestV2", create: () => AppManifestV2Schema },
    { name: "AppSettingField", create: () => AppSettingFieldSchema },
    { name: "AppPendingUpgradeInfo", create: () => AppPendingUpgradeInfoSchema },
    { name: "AppProvidedAction", create: () => AppProvidedActionSchema },
    { name: "ExposedCapabilityInfo", create: () => ExposedCapabilityInfoSchema },
    { name: "AppCapabilityCatalogEntry", create: () => AppCapabilityCatalogEntrySchema },
    { name: "ResolvedAppCapabilityPolicy", create: () => ResolvedAppCapabilityPolicySchema },
    { name: "DelegatedSessionInfo", create: () => DelegatedSessionInfoSchema },
    { name: "CapabilityInvokeRequest", create: () => InvokeCapabilityRequestSchema },
    { name: "CapabilityInvokeResult", create: () => CapabilityInvokeResultSchema },
    { name: "AppCenterStatePayload", create: () => AppCenterStatePayloadSchema },
    { name: "AppCenterStreamEvent", create: () => AppCenterStreamEventSchema },
    { name: "StartCreateRequest", create: () => StartCreateRequestSchema },
    { name: "GlobalHotkeyBinding", create: () => GlobalHotkeyBindingSchema },
    { name: "HotkeyWorkflowStep", create: () => HotkeyWorkflowStepSchema },
    { name: "PlanHotkeyWorkflowRequest", create: () => PlanHotkeyWorkflowRequestSchema },
    { name: "PlanHotkeyWorkflowResult", create: () => PlanHotkeyWorkflowResultSchema },
    { name: "PluginScopes", create: () => PluginScopesSchema },
    { name: "HelperStatusInfo", create: () => HelperStatusInfoSchema },
    { name: "DiagnosticsReport", create: () => DiagnosticsReportSchema }
  ],
  model: APP_CENTER_PACKAGE_MODEL,
  get invocations() {
    return TYPERT_REMOTE.descriptors;
  }
};

// src/host/app-capabilities.ts
import { spawn } from "node:child_process";
import { existsSync as existsSync2, realpathSync, statSync as statSync2 } from "node:fs";
import { isAbsolute as isAbsolute2, join as join2, resolve as resolve2, sep } from "node:path";
import { RemoteError } from "@deepseek-ai/dsh-typert-protocol";

// src/shared/json-schema-zod.ts
import { z as z3 } from "zod";
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function toLiteralSchema(val) {
  if (typeof val === "string" || typeof val === "number" || typeof val === "boolean" || val === null) {
    return z3.literal(val);
  }
  return z3.unknown();
}
function buildUnion(members) {
  if (members.length === 0) return z3.unknown();
  if (members.length === 1) return members[0];
  return z3.union(members);
}
function jsonSchemaToZod(schema, options = {}) {
  if (!isPlainObject(schema)) {
    return z3.unknown();
  }
  let result;
  if ("const" in schema) {
    result = toLiteralSchema(schema.const);
  } else if (Array.isArray(schema.enum) && schema.enum.length > 0) {
    const vals = schema.enum;
    if (vals.every((v) => typeof v === "string")) {
      result = z3.enum(vals);
    } else {
      result = buildUnion(vals.map(toLiteralSchema));
    }
  } else if (Array.isArray(schema.anyOf) && schema.anyOf.length > 0) {
    result = buildUnion(schema.anyOf.map((sub) => jsonSchemaToZod(sub, options)));
  } else if (Array.isArray(schema.oneOf) && schema.oneOf.length > 0) {
    result = buildUnion(schema.oneOf.map((sub) => jsonSchemaToZod(sub, options)));
  } else {
    const rawType = schema.type;
    let nullableFromType = false;
    let effectiveType;
    if (Array.isArray(rawType)) {
      const types = rawType.filter((t) => typeof t === "string");
      nullableFromType = types.includes("null");
      const nonNull = types.filter((t) => t !== "null");
      if (nonNull.length === 1) {
        effectiveType = nonNull[0];
      } else if (nonNull.length > 1) {
        result = buildUnion(
          nonNull.map((t) => jsonSchemaToZod({ ...schema, type: t }, options))
        );
        if (nullableFromType || schema.nullable === true) {
          result = result.nullable();
        }
        return applyCommonModifiers(result, schema);
      } else if (nullableFromType) {
        effectiveType = "null";
      }
    } else if (typeof rawType === "string") {
      effectiveType = rawType;
    } else if (isPlainObject(schema.properties)) {
      effectiveType = "object";
    } else if ("items" in schema) {
      effectiveType = "array";
    }
    switch (effectiveType) {
      case "string": {
        let s = z3.string();
        if (typeof schema.minLength === "number" && Number.isFinite(schema.minLength)) {
          s = s.min(Math.max(0, Math.floor(schema.minLength)));
        }
        if (typeof schema.maxLength === "number" && Number.isFinite(schema.maxLength)) {
          s = s.max(Math.max(0, Math.floor(schema.maxLength)));
        }
        if (typeof schema.pattern === "string" && schema.pattern.length > 0) {
          try {
            s = s.regex(new RegExp(schema.pattern));
          } catch {
          }
        }
        result = s;
        break;
      }
      case "number":
      case "integer": {
        let n = z3.number();
        if (effectiveType === "integer") {
          n = n.int();
        }
        if (typeof schema.minimum === "number" && Number.isFinite(schema.minimum)) {
          n = n.min(schema.minimum);
        }
        if (typeof schema.maximum === "number" && Number.isFinite(schema.maximum)) {
          n = n.max(schema.maximum);
        }
        if (typeof schema.exclusiveMinimum === "number" && Number.isFinite(schema.exclusiveMinimum)) {
          n = n.gt(schema.exclusiveMinimum);
        }
        if (typeof schema.exclusiveMaximum === "number" && Number.isFinite(schema.exclusiveMaximum)) {
          n = n.lt(schema.exclusiveMaximum);
        }
        result = n;
        break;
      }
      case "boolean": {
        result = z3.boolean();
        break;
      }
      case "null": {
        result = z3.null();
        break;
      }
      case "array": {
        const itemSchema = schema.items !== void 0 ? jsonSchemaToZod(schema.items, options) : z3.unknown();
        let arr = z3.array(itemSchema);
        if (typeof schema.minItems === "number" && Number.isFinite(schema.minItems)) {
          arr = arr.min(Math.max(0, Math.floor(schema.minItems)));
        }
        if (typeof schema.maxItems === "number" && Number.isFinite(schema.maxItems)) {
          arr = arr.max(Math.max(0, Math.floor(schema.maxItems)));
        }
        result = arr;
        break;
      }
      case "object": {
        const props = isPlainObject(schema.properties) ? schema.properties : {};
        const requiredSet = new Set(
          Array.isArray(schema.required) ? schema.required.filter((k) => typeof k === "string") : []
        );
        const shape = {};
        for (const [key, propSchema] of Object.entries(props)) {
          const converted = jsonSchemaToZod(propSchema, options);
          shape[key] = requiredSet.has(key) ? converted : converted.optional();
        }
        const addProps = schema.additionalProperties;
        if (addProps === false || options.strict === true && addProps === void 0) {
          result = z3.strictObject(shape);
        } else if (isPlainObject(addProps)) {
          result = z3.object(shape).catchall(jsonSchemaToZod(addProps, options));
        } else if (addProps === true) {
          result = z3.looseObject(shape);
        } else {
          result = Object.keys(shape).length === 0 ? z3.record(z3.string(), z3.unknown()) : z3.looseObject(shape);
        }
        break;
      }
      default: {
        result = z3.unknown();
        break;
      }
    }
    if (nullableFromType && effectiveType !== "null") {
      result = result.nullable();
    }
  }
  if (schema.nullable === true) {
    result = result.nullable();
  }
  return applyCommonModifiers(result, schema);
}
function applyCommonModifiers(base, schema) {
  let out = base;
  if ("default" in schema && schema.default !== void 0) {
    out = out.default(schema.default);
  }
  if (typeof schema.description === "string" && schema.description.trim()) {
    out = out.describe(schema.description.trim());
  }
  return out;
}
function sanitizeJsonSchema(schema) {
  if (!isPlainObject(schema)) {
    return { type: "object", properties: {}, additionalProperties: true };
  }
  try {
    const cloned = JSON.parse(JSON.stringify(schema));
    return isPlainObject(cloned) ? cloned : { type: "object", properties: {}, additionalProperties: true };
  } catch {
    return { type: "object", properties: {}, additionalProperties: true };
  }
}

// src/host/packager.ts
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, delimiter, extname, isAbsolute, join, relative, resolve } from "node:path";
import { deflateSync } from "node:zlib";
function sanitizeBundleName(name2, fallbackId) {
  const cleaned = (name2 || "").replace(/[/\\:\0]/g, " ").replace(/^\.+/, "").replace(/\s+/g, " ").trim().slice(0, 64);
  return cleaned || fallbackId || "DSHApp";
}
function sanitizeExecutableName(appId) {
  const cleaned = (appId || "dsh-app").replace(/[^a-zA-Z0-9_-]/g, "-").replace(/^-+|-+$/g, "");
  return cleaned || "dsh-app";
}
function getBundleIdentifier(appId) {
  return `com.deepseek.dsh.app.${(appId || "app").replace(/[^a-zA-Z0-9.-]/g, "-")}`;
}
function normalizeSvgForIcon(svgSource) {
  const openTagMatch = /<svg\b([^>]*)>/i.exec(svgSource);
  if (!openTagMatch) return svgSource;
  const fullTag = openTagMatch[0];
  let attrs = openTagMatch[1];
  const widthMatch = /\bwidth\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs);
  const heightMatch = /\bheight\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs);
  const hasViewBox = /\bviewBox\s*=\s*["'][^"']+["']/i.test(attrs);
  const hasPreserveAspect = /\bpreserveAspectRatio\s*=\s*["'][^"']+["']/i.test(attrs);
  if (!hasViewBox) {
    const vbW = widthMatch ? widthMatch[1] : "1024";
    const vbH = heightMatch ? heightMatch[1] : "1024";
    attrs = `${attrs} viewBox="0 0 ${vbW} ${vbH}"`;
  }
  if (/\bwidth\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bwidth\s*=\s*["'][^"']*["']/i, 'width="1024"');
  } else {
    attrs = `${attrs} width="1024"`;
  }
  if (/\bheight\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bheight\s*=\s*["'][^"']*["']/i, 'height="1024"');
  } else {
    attrs = `${attrs} height="1024"`;
  }
  if (hasPreserveAspect) {
    attrs = attrs.replace(
      /\bpreserveAspectRatio\s*=\s*["'][^"']*["']/i,
      'preserveAspectRatio="xMidYMid meet"'
    );
  } else {
    attrs = `${attrs} preserveAspectRatio="xMidYMid meet"`;
  }
  const normalizedTag = `<svg${attrs}>`;
  return svgSource.slice(0, openTagMatch.index) + normalizedTag + svgSource.slice(openTagMatch.index + fullTag.length);
}
function getBundlePath(appName, appId, applicationsDir) {
  const targetDir = resolve(
    applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join(homedir(), "Applications")
  );
  const safeName = sanitizeBundleName(appName, appId);
  return join(targetDir, `${safeName}.app`);
}
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function buildInfoPlist(params) {
  const { manifest, executableName } = params;
  const bundleId = `com.deepseek.dsh.app.${manifest.id.replace(/[^a-zA-Z0-9.-]/g, "-")}`;
  const isAgentTrayOnly = manifest.runtime?.window?.showOnLaunch === false && manifest.runtime?.tray?.enabled === true;
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    "<dict>",
    "  <key>CFBundleDevelopmentRegion</key>",
    "  <string>zh_CN</string>",
    "  <key>CFBundleDisplayName</key>",
    `  <string>${escapeXml(manifest.name)}</string>`,
    "  <key>CFBundleExecutable</key>",
    `  <string>${escapeXml(executableName)}</string>`,
    "  <key>CFBundleIconFile</key>",
    "  <string>AppIcon</string>",
    "  <key>CFBundleIdentifier</key>",
    `  <string>${escapeXml(bundleId)}</string>`,
    "  <key>CFBundleInfoDictionaryVersion</key>",
    "  <string>6.0</string>",
    "  <key>CFBundleName</key>",
    `  <string>${escapeXml(manifest.name)}</string>`,
    "  <key>CFBundlePackageType</key>",
    "  <string>APPL</string>",
    "  <key>CFBundleShortVersionString</key>",
    `  <string>${escapeXml(manifest.version || "0.1.0")}</string>`,
    "  <key>CFBundleVersion</key>",
    `  <string>${escapeXml(manifest.version || "0.1.0")}</string>`,
    "  <key>LSMinimumSystemVersion</key>",
    "  <string>13.0</string>",
    "  <key>NSHighResolutionCapable</key>",
    "  <true/>",
    "  <key>NSUserNotificationAlertStyle</key>",
    "  <string>alert</string>",
    "  <key>DSHAppId</key>",
    `  <string>${escapeXml(manifest.id)}</string>`
  ];
  if (isAgentTrayOnly) {
    lines.push("  <key>LSUIElement</key>", "  <true/>");
  }
  lines.push("</dict>", "</plist>", "");
  return lines.join("\n");
}
var CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 3988292384 ^ c >>> 1 : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(buf) {
  let c = 4294967295;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 255] ^ c >>> 8;
  }
  return (c ^ 4294967295) >>> 0;
}
function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}
function generateFallbackIconPng(size = 512) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  const margin = Math.floor(size * 0.09);
  const inner = size - margin * 2;
  const radius = Math.floor(inner * 0.22);
  const cx = size / 2;
  const cy = size / 2;
  for (let y = 0; y < size; y += 1) {
    const rowOff = y * stride;
    raw[rowOff] = 0;
    for (let x = 0; x < size; x += 1) {
      const px = rowOff + 1 + x * 4;
      const lx = x - margin;
      const ly = y - margin;
      let inside = lx >= 0 && ly >= 0 && lx < inner && ly < inner;
      if (inside) {
        const dx = lx < radius ? radius - lx : lx >= inner - radius ? lx - (inner - radius - 1) : 0;
        const dy = ly < radius ? radius - ly : ly >= inner - radius ? ly - (inner - radius - 1) : 0;
        if (dx > 0 && dy > 0 && dx * dx + dy * dy > radius * radius) {
          inside = false;
        }
      }
      if (!inside) {
        raw[px] = 0;
        raw[px + 1] = 0;
        raw[px + 2] = 0;
        raw[px + 3] = 0;
        continue;
      }
      const t = (lx + ly) / (inner * 2);
      let r = Math.round(92 + (75 - 92) * t);
      let g = Math.round(183 + (99 - 183) * t);
      let b = Math.round(255 + (222 - 255) * t);
      const nx = Math.abs(x - cx) / (size * 0.22);
      const ny = Math.abs(y - cy) / (size * 0.22);
      if (Math.pow(nx, 0.7) + Math.pow(ny, 0.7) <= 1) {
        r = 250;
        g = 252;
        b = 255;
      }
      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}
function computeIconCacheKey(iconSourcePath) {
  const hash = createHash("sha256");
  hash.update("icns-cache-v1:");
  if (iconSourcePath && existsSync(iconSourcePath)) {
    const ext = extname(iconSourcePath).toLowerCase();
    hash.update(ext + ":");
    if (ext === ".svg") {
      hash.update(normalizeSvgForIcon(readFileSync(iconSourcePath, "utf8")));
    } else {
      hash.update(readFileSync(iconSourcePath));
    }
  } else {
    hash.update("fallback-v1");
  }
  return hash.digest("hex");
}
function generateIcns(iconSourcePath, destIcnsPath, iconCacheDir) {
  let cacheFilePath = null;
  if (iconCacheDir) {
    try {
      const cacheKey = computeIconCacheKey(iconSourcePath);
      cacheFilePath = join(iconCacheDir, `${cacheKey}.icns`);
      if (existsSync(cacheFilePath) && statSync(cacheFilePath).size > 0) {
        copyFileSync(cacheFilePath, destIcnsPath);
        return true;
      }
    } catch {
      cacheFilePath = null;
    }
  }
  const workDir = mkdtempSync(join(tmpdir(), "dsh-app-icon-"));
  try {
    let basePngPath = null;
    if (iconSourcePath && existsSync(iconSourcePath)) {
      const ext = extname(iconSourcePath).toLowerCase();
      if (ext === ".icns") {
        copyFileSync(iconSourcePath, destIcnsPath);
        return true;
      }
      if (ext === ".png") {
        basePngPath = iconSourcePath;
      } else if (ext === ".svg") {
        const normalizedSvgPath = join(workDir, "normalized-icon.svg");
        const rawSvg = readFileSync(iconSourcePath, "utf8");
        writeFileSync(normalizedSvgPath, normalizeSvgForIcon(rawSvg), "utf8");
        const ql = spawnSync(
          "/usr/bin/qlmanage",
          ["-t", "-s", "1024", "-o", workDir, normalizedSvgPath],
          { encoding: "utf8", timeout: 8e3 }
        );
        if (ql.status === 0) {
          const expected = join(workDir, `${basename(normalizedSvgPath)}.png`);
          if (existsSync(expected)) {
            basePngPath = expected;
          } else {
            const firstPng = readdirSync(workDir).find((f) => f.endsWith(".png"));
            if (firstPng) basePngPath = join(workDir, firstPng);
          }
        }
      }
    }
    if (!basePngPath || !existsSync(basePngPath)) {
      basePngPath = join(workDir, "fallback.png");
      writeFileSync(basePngPath, generateFallbackIconPng(512));
    }
    const iconsetDir = join(workDir, "AppIcon.iconset");
    mkdirSync(iconsetDir, { recursive: true });
    const sizes = [
      [16, "icon_16x16.png"],
      [32, "icon_16x16@2x.png"],
      [32, "icon_32x32.png"],
      [64, "icon_32x32@2x.png"],
      [128, "icon_128x128.png"],
      [256, "icon_128x128@2x.png"],
      [256, "icon_256x256.png"],
      [512, "icon_256x256@2x.png"],
      [512, "icon_512x512.png"],
      [1024, "icon_512x512@2x.png"]
    ];
    for (const [px, filename] of sizes) {
      const res = spawnSync(
        "/usr/bin/sips",
        ["-z", String(px), String(px), basePngPath, "--out", join(iconsetDir, filename)],
        { encoding: "utf8", timeout: 1e4 }
      );
      if (res.status !== 0) {
        return false;
      }
    }
    const iconutil = spawnSync(
      "/usr/bin/iconutil",
      ["-c", "icns", iconsetDir, "-o", destIcnsPath],
      { encoding: "utf8", timeout: 15e3 }
    );
    const ok = iconutil.status === 0 && existsSync(destIcnsPath);
    if (ok && cacheFilePath) {
      try {
        mkdirSync(iconCacheDir, { recursive: true });
        copyFileSync(destIcnsPath, cacheFilePath);
      } catch {
      }
    }
    return ok;
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}
var SDK_SYNC_FILES = [
  "dsh-app-sdk.js",
  "dsh-app-sdk.mjs",
  "dsh-app-sdk.d.ts",
  "dsh-ui.css",
  "dsh-ui.js",
  "dsh-quick-edit.js"
];
function syncSdkFiles(pluginRoot, destDirs) {
  const synced = [];
  for (const sdkFile of SDK_SYNC_FILES) {
    const sdkSrc = join(pluginRoot, "sdk", sdkFile);
    if (!existsSync(sdkSrc)) continue;
    for (const destDir of destDirs) {
      mkdirSync(destDir, { recursive: true });
      copyFileSync(sdkSrc, join(destDir, sdkFile));
    }
    synced.push(sdkFile);
  }
  return synced;
}
function getMaxMtimeMs(dirOrFile) {
  if (!existsSync(dirOrFile)) return 0;
  let st;
  try {
    st = statSync(dirOrFile);
  } catch {
    return 0;
  }
  if (!st.isDirectory()) return st.mtimeMs;
  let maxMs = st.mtimeMs;
  for (const entry of readdirSync(dirOrFile, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const child = join(dirOrFile, entry.name);
    const childMs = getMaxMtimeMs(child);
    if (childMs > maxMs) maxMs = childMs;
  }
  return maxMs;
}
function getMinDistJsMtimeMs(distDir) {
  if (!existsSync(distDir)) return 0;
  const jsFiles = readdirSync(distDir).filter((f) => f.endsWith(".js"));
  if (jsFiles.length === 0) return 0;
  let minMs = Infinity;
  for (const f of jsFiles) {
    try {
      const m = statSync(join(distDir, f)).mtimeMs;
      if (m < minMs) minMs = m;
    } catch {
      return 0;
    }
  }
  return Number.isFinite(minMs) ? minMs : 0;
}
function runAppBuildIfPresent(appDir, options) {
  const buildScript = join(appDir, "scripts", "build.mjs");
  if (!existsSync(buildScript)) return { ran: false };
  if (!options?.force) {
    const distDir = join(appDir, "ui", "dist");
    const minDistMs = getMinDistJsMtimeMs(distDir);
    if (minDistMs > 0) {
      const newestInputMs = Math.max(
        getMaxMtimeMs(join(appDir, "src")),
        getMaxMtimeMs(buildScript),
        getMaxMtimeMs(join(appDir, "tsconfig.json"))
      );
      if (newestInputMs > 0 && minDistMs >= newestInputMs) {
        return { ran: false, skipped: true };
      }
    }
  }
  const env = { ...process.env };
  const resolvedPluginRoot = options?.pluginRoot ? resolve(options.pluginRoot) : process.env.DSH_APP_CENTER_PLUGIN_ROOT;
  if (resolvedPluginRoot) {
    env.DSH_APP_CENTER_PLUGIN_ROOT = resolvedPluginRoot;
    const pluginNodeModules = join(resolvedPluginRoot, "node_modules");
    if (existsSync(pluginNodeModules)) {
      env.NODE_PATH = env.NODE_PATH ? `${pluginNodeModules}${delimiter}${env.NODE_PATH}` : pluginNodeModules;
    }
  }
  const res = spawnSync(process.execPath, [buildScript], {
    cwd: appDir,
    env,
    encoding: "utf8",
    timeout: 6e4
  });
  if (res.status !== 0) {
    throw new Error(
      `App TypeScript build failed (${buildScript}): ${(res.stderr || res.stdout || "unknown error").trim()}`
    );
  }
  return { ran: true };
}
function packageApp(appDir, manifest, appToken, options) {
  const applicationsDir = resolve(
    options.applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join(homedir(), "Applications")
  );
  mkdirSync(applicationsDir, { recursive: true });
  const bundlePath = getBundlePath(manifest.name, manifest.id, applicationsDir);
  const executableName = sanitizeExecutableName(manifest.id);
  let sourceExecutable;
  if (manifest.runtime?.type === "custom" && manifest.runtime.executable) {
    const customPath = isAbsolute(manifest.runtime.executable) ? manifest.runtime.executable : resolve(appDir, manifest.runtime.executable);
    if (!existsSync(customPath)) {
      throw new Error(`Custom app executable not found: ${customPath}`);
    }
    sourceExecutable = customPath;
  } else {
    sourceExecutable = resolve(
      options.shellBinaryPath ?? join(options.pluginRoot, "native", "bin", "dsh-app-shell")
    );
    if (!existsSync(sourceExecutable)) {
      throw new Error(
        `Native shell binary not found at ${sourceExecutable}. Build it via native/build.sh first.`
      );
    }
  }
  if (existsSync(bundlePath)) {
    rmSync(bundlePath, { recursive: true, force: true });
  }
  const contentsDir = join(bundlePath, "Contents");
  const macosDir = join(contentsDir, "MacOS");
  const resourcesDir = join(contentsDir, "Resources");
  mkdirSync(macosDir, { recursive: true });
  mkdirSync(resourcesDir, { recursive: true });
  const destExecutable = join(macosDir, executableName);
  copyFileSync(sourceExecutable, destExecutable);
  chmodSync(destExecutable, 493);
  writeFileSync(
    join(contentsDir, "Info.plist"),
    buildInfoPlist({ manifest, executableName }),
    "utf8"
  );
  const runtimeJsonPath = join(resourcesDir, "app-runtime.json");
  writeFileSync(
    runtimeJsonPath,
    JSON.stringify(
      {
        appId: manifest.id,
        appDir: resolve(appDir),
        appToken
      },
      null,
      2
    ) + "\n",
    { encoding: "utf8", mode: 384 }
  );
  chmodSync(runtimeJsonPath, 384);
  syncSdkFiles(options.pluginRoot, [join(appDir, "sdk"), join(resourcesDir, "sdk")]);
  const iconCandidate = manifest.icon ? resolve(appDir, manifest.icon) : null;
  const iconCacheDir = join(
    resolve(
      options.dataDir ?? process.env.DSH_APP_CENTER_DIR ?? join(homedir(), ".dsh", "app-center")
    ),
    ".icon-cache"
  );
  const iconGenerated = generateIcns(iconCandidate, join(resourcesDir, "AppIcon.icns"), iconCacheDir);
  let signed = false;
  if (!options.skipCodesign && process.platform === "darwin") {
    const signRes = spawnSync(
      "/usr/bin/codesign",
      ["--force", "--deep", "--sign", "-", bundlePath],
      { encoding: "utf8", timeout: 3e4 }
    );
    if (signRes.status !== 0) {
      throw new Error(
        `codesign failed for ${bundlePath}: ${signRes.stderr || signRes.stdout || "unknown error"}`
      );
    }
    signed = true;
  }
  return {
    bundlePath,
    executableName,
    signed,
    iconGenerated
  };
}
function launchBundle(bundlePath) {
  if (!existsSync(bundlePath)) {
    throw new Error(`App bundle not found at ${bundlePath}. Package it first.`);
  }
  const res = spawnSync("/usr/bin/open", ["-a", bundlePath], {
    encoding: "utf8",
    timeout: 15e3
  });
  if (res.status !== 0) {
    throw new Error(
      `Failed to launch ${bundlePath}: ${res.stderr || res.stdout || "unknown error"}`
    );
  }
  return { bundlePath, launched: true };
}
function findRunningAppPids(appId, bundlePath) {
  if (process.platform !== "darwin") return [];
  const executableName = sanitizeExecutableName(appId);
  const exactExecPath = join(resolve(bundlePath), "Contents", "MacOS", executableName);
  const res = spawnSync("/usr/bin/pgrep", ["-f", exactExecPath], {
    encoding: "utf8",
    timeout: 3e3
  });
  if (res.status !== 0 || !res.stdout) return [];
  const pids = [];
  for (const line of res.stdout.split(/\r?\n/)) {
    const pid = Number(line.trim());
    if (Number.isInteger(pid) && pid > 1 && pid !== process.pid) {
      pids.push(pid);
    }
  }
  return pids;
}
function quitRunningApp(appId, bundlePath) {
  if (process.platform !== "darwin") {
    return { quitAttempted: false, signaledPids: [] };
  }
  const bundleId = getBundleIdentifier(appId);
  spawnSync(
    "/usr/bin/osascript",
    ["-e", `tell application id "${bundleId}" to quit`],
    { encoding: "utf8", timeout: 3e3 }
  );
  const remaining = findRunningAppPids(appId, bundlePath);
  const signaledPids = [];
  for (const pid of remaining) {
    try {
      process.kill(pid, "SIGTERM");
      signaledPids.push(pid);
    } catch {
    }
  }
  return { quitAttempted: true, signaledPids };
}
function reloadRunningAppUi(appId, bundlePath) {
  const pids = findRunningAppPids(appId, bundlePath);
  const signaledPids = [];
  for (const pid of pids) {
    try {
      process.kill(pid, "SIGUSR1");
      signaledPids.push(pid);
    } catch {
    }
  }
  return { signaled: signaledPids.length, pids: signaledPids };
}
function uninstallBundle(bundlePath, applicationsDir) {
  const absBundle = resolve(bundlePath);
  const absAppsDir = resolve(applicationsDir);
  const rel = relative(absAppsDir, absBundle);
  if (!absBundle.endsWith(".app") || !rel || rel.startsWith("..") || isAbsolute(rel)) {
    throw new Error(`Refusing to uninstall bundle outside applicationsDir: ${bundlePath}`);
  }
  if (!existsSync(absBundle)) return false;
  rmSync(absBundle, { recursive: true, force: true });
  return true;
}

// src/host/types-dsh.ts
function getHostService(ctx, serviceName) {
  if (typeof ctx.get === "function") {
    return ctx.get(serviceName);
  }
  return ctx[serviceName];
}

// src/host/app-capabilities.ts
var DEFAULT_CAPABILITY_TIMEOUT_MS = 15e3;
var MAX_CAPABILITY_TIMEOUT_MS = 6e4;
var DEFAULT_UI_WAKE_TIMEOUT_MS = 8e3;
var MAX_HEADLESS_STDOUT_BYTES = 2 * 1024 * 1024;
var MAX_HEADLESS_STDERR_BYTES = 256 * 1024;
var DELEGATE_TO_DSH_TOOL_NAME = "delegate_to_dsh";
var APP_CENTER_SKILLS_PROVIDER_NAME = "dsh-app-center-apps";
var APP_CENTER_SKILL_RANK = 550;
function toLosslessJson(value) {
  if (value === void 0) return null;
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return String(value);
  }
}
function isScalarOfType(type, value) {
  if (type === "string") return typeof value === "string";
  if (type === "number") return typeof value === "number" && Number.isFinite(value);
  if (type === "integer") return typeof value === "number" && Number.isInteger(value);
  if (type === "boolean") return typeof value === "boolean";
  if (type === "null") return value === null;
  return false;
}
var DSH_SCHEMA_TYPES = /* @__PURE__ */ new Set([
  "object",
  "array",
  "string",
  "number",
  "integer",
  "boolean",
  "null"
]);
function toDshToolJsonSchema(raw, options) {
  const depth = options?.depth ?? 0;
  const fallbackObject = {
    type: "object",
    properties: {},
    additionalProperties: true
  };
  if (depth > 8 || !raw || typeof raw !== "object" || Array.isArray(raw)) {
    return options?.requireObjectRoot ? fallbackObject : {};
  }
  const rec = raw;
  const out = {};
  if (typeof rec.description === "string") out.description = rec.description;
  if (typeof rec.title === "string") out.title = rec.title;
  if ("default" in rec && rec.default !== void 0) {
    out.default = toLosslessJson(rec.default);
  }
  if ("examples" in rec && rec.examples !== void 0) {
    out.examples = toLosslessJson(rec.examples);
  }
  if (Array.isArray(rec.oneOf) && rec.oneOf.length >= 2 && !options?.requireObjectRoot) {
    out.oneOf = rec.oneOf.map((branch) => toDshToolJsonSchema(branch, { depth: depth + 1 }));
    return out;
  }
  let schemaType = typeof rec.type === "string" ? rec.type : void 0;
  if (Array.isArray(rec.type)) {
    const firstValid = rec.type.find(
      (t) => typeof t === "string" && DSH_SCHEMA_TYPES.has(t) && t !== "null"
    );
    schemaType = firstValid ?? (rec.type.includes("null") ? "null" : void 0);
  }
  if (!schemaType && rec.properties && typeof rec.properties === "object") {
    schemaType = "object";
  }
  if (!schemaType && rec.items && typeof rec.items === "object") {
    schemaType = "array";
  }
  if (options?.requireObjectRoot && schemaType !== "object") {
    schemaType = "object";
  }
  if (!schemaType || !DSH_SCHEMA_TYPES.has(schemaType)) {
    return options?.requireObjectRoot ? { ...fallbackObject, ...out } : out;
  }
  out.type = schemaType;
  if (schemaType === "object") {
    const cleanProps = {};
    if (rec.properties && typeof rec.properties === "object" && !Array.isArray(rec.properties)) {
      for (const [k, v] of Object.entries(rec.properties)) {
        cleanProps[k] = toDshToolJsonSchema(v, { depth: depth + 1 });
      }
    }
    out.properties = cleanProps;
    if (Array.isArray(rec.required)) {
      const req = [...new Set(
        rec.required.filter(
          (k) => typeof k === "string" && Object.prototype.hasOwnProperty.call(cleanProps, k)
        )
      )];
      if (req.length > 0) out.required = req;
    }
    if (typeof rec.additionalProperties === "boolean") {
      out.additionalProperties = rec.additionalProperties;
    }
    return out;
  }
  if (schemaType === "array") {
    if (rec.items && typeof rec.items === "object" && !Array.isArray(rec.items)) {
      out.items = toDshToolJsonSchema(rec.items, { depth: depth + 1 });
    }
    return out;
  }
  if (Array.isArray(rec.enum) && rec.enum.length > 0) {
    const validEnum = rec.enum.filter((v) => isScalarOfType(schemaType, v));
    if (validEnum.length > 0) {
      out.enum = validEnum;
    }
  }
  if ("const" in rec && isScalarOfType(schemaType, rec.const)) {
    if (!Array.isArray(out.enum) || out.enum.includes(rec.const)) {
      out.const = rec.const;
    }
  }
  return out;
}
function resolveJailedHandlerPath(appDir, relHandler) {
  const trimmed = String(relHandler || "").trim();
  if (!trimmed || trimmed.includes("\0") || isAbsolute2(trimmed)) {
    throw new RemoteError(
      "app-center/bad-request",
      `Invalid headless handler path "${relHandler}": must be a relative path inside the app directory.`,
      { field: "handler" }
    );
  }
  if (!existsSync2(appDir)) {
    throw new RemoteError("app-center/not-found", `App directory does not exist: ${appDir}`, {});
  }
  const realAppDir = realpathSync(appDir);
  const candidate = resolve2(realAppDir, trimmed);
  if (candidate !== realAppDir && !candidate.startsWith(realAppDir + sep)) {
    throw new RemoteError(
      "app-center/forbidden",
      `Headless handler "${relHandler}" escapes app directory.`,
      { reason: "path-traversal" }
    );
  }
  if (!existsSync2(candidate)) {
    throw new RemoteError(
      "app-center/not-found",
      `Headless handler file not found: "${relHandler}".`,
      {}
    );
  }
  const realCandidate = realpathSync(candidate);
  if (realCandidate !== realAppDir && !realCandidate.startsWith(realAppDir + sep)) {
    throw new RemoteError(
      "app-center/forbidden",
      `Headless handler symlink "${relHandler}" escapes app directory.`,
      { reason: "symlink-traversal" }
    );
  }
  const st = statSync2(realCandidate);
  if (!st.isFile()) {
    throw new RemoteError(
      "app-center/bad-request",
      `Headless handler "${relHandler}" is not a regular file.`,
      { field: "handler" }
    );
  }
  return realCandidate;
}
function parseHeadlessJsonOutput(stdout) {
  const trimmed = stdout.trim();
  if (!trimmed) {
    return { ok: false, error: "Headless handler produced empty stdout." };
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const rec = parsed;
      if (typeof rec.ok === "boolean") {
        return {
          ok: rec.ok,
          ..."result" in rec ? { result: rec.result } : {},
          ...typeof rec.error === "string" ? { error: rec.error } : {}
        };
      }
      return { ok: true, result: parsed };
    }
    return { ok: true, result: parsed };
  } catch {
    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (let i = lines.length - 1; i >= 0; i -= 1) {
      try {
        const parsed = JSON.parse(lines[i]);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const rec = parsed;
          if (typeof rec.ok === "boolean") {
            return {
              ok: rec.ok,
              ..."result" in rec ? { result: rec.result } : {},
              ...typeof rec.error === "string" ? { error: rec.error } : {}
            };
          }
          return { ok: true, result: parsed };
        }
      } catch {
      }
    }
    return {
      ok: false,
      error: `Headless handler returned invalid JSON: ${trimmed.slice(0, 240)}`
    };
  }
}
var AppCapabilitiesManager = class {
  ctx;
  registry;
  bridge;
  options;
  selfRuntimeToolsCache = /* @__PURE__ */ new Map();
  universalCallTool;
  activeToolsService = null;
  activeSkillsService = null;
  skillProviderControl = null;
  disposeSkillProvider = null;
  disposeUniversalCallInclusion = null;
  disposeUniversalCallRegistration = null;
  disposeDelegateInclusion = null;
  disposeSelfRuntimeInclusion = null;
  lastDiskAppsSignature = "";
  lastKnownAppIds = /* @__PURE__ */ new Set();
  disposed = false;
  constructor(options) {
    this.ctx = options.ctx;
    this.registry = options.registry;
    this.bridge = options.bridge;
    this.options = options;
    this.universalCallTool = this.buildUniversalCallTool();
    const initialSnap = this.captureDiskAppsSnapshot();
    this.lastDiskAppsSignature = initialSnap.signature;
    this.lastKnownAppIds = initialSnap.appIds;
    this.bindToolsService();
    this.bindSkillsService();
  }
  captureDiskAppsSnapshot() {
    const ids = this.registry.listAppIds();
    const appIds = new Set(ids);
    const parts = [];
    for (const appId of ids) {
      const manifest = this.registry.readManifest(appId);
      if (!manifest) {
        parts.push(`${appId}:invalid`);
        continue;
      }
      parts.push(`${appId}|${JSON.stringify(manifest)}`);
    }
    return { signature: parts.join("\n"), appIds };
  }
  refreshDiskSnapshot() {
    const snap = this.captureDiskAppsSnapshot();
    this.lastDiskAppsSignature = snap.signature;
    this.lastKnownAppIds = snap.appIds;
  }
  /* ---------------- DSH Tools Reactive Binding ---------------- */
  bindToolsService() {
    const attach = (tools) => {
      if (this.disposed) return;
      if (this.activeToolsService === tools) return;
      this.detachToolsService();
      this.activeToolsService = tools;
      this.registerUniversalCallTool(tools);
      this.registerDelegateToDshInclusion(tools);
      this.registerSelfRuntimeToolsInclusion(tools);
      this.syncUniversalCallFallbackRegistration();
    };
    if (typeof this.ctx.inject === "function") {
      try {
        this.ctx.inject(["tools"], (toolsCtx) => {
          const svc = getHostService(toolsCtx, "tools");
          if (!svc) return;
          attach(svc);
          const effectHost = toolsCtx;
          if (typeof effectHost.effect === "function") {
            effectHost.effect(() => () => {
              if (this.activeToolsService === svc) {
                this.detachToolsService();
              }
            }, "app-center:dsh-tools-sync");
          }
        });
      } catch {
      }
    }
    const immediate = getHostService(this.ctx, "tools");
    if (immediate) {
      attach(immediate);
    }
  }
  detachToolsService() {
    this.selfRuntimeToolsCache.clear();
    if (this.disposeUniversalCallInclusion) {
      try {
        this.disposeUniversalCallInclusion();
      } catch {
      }
      this.disposeUniversalCallInclusion = null;
    }
    if (this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration();
      } catch {
      }
      this.disposeUniversalCallRegistration = null;
    }
    if (this.disposeDelegateInclusion) {
      try {
        this.disposeDelegateInclusion();
      } catch {
      }
      this.disposeDelegateInclusion = null;
    }
    if (this.disposeSelfRuntimeInclusion) {
      try {
        this.disposeSelfRuntimeInclusion();
      } catch {
      }
      this.disposeSelfRuntimeInclusion = null;
    }
    this.activeToolsService = null;
  }
  /* ---------------- DSH Skills Reactive Binding (`ctx.skills.registerProvider`) ---------------- */
  bindSkillsService() {
    const attach = (skills) => {
      if (this.disposed) return;
      if (this.activeSkillsService === skills) return;
      if (typeof skills.registerProvider !== "function") return;
      this.detachSkillsService();
      this.activeSkillsService = skills;
      try {
        this.disposeSkillProvider = skills.registerProvider((control) => {
          this.skillProviderControl = control;
          return {
            name: APP_CENTER_SKILLS_PROVIDER_NAME,
            list: (options) => this.listAppSkillCandidates(options),
            get: (candidate, options) => this.getAppSkillDefinition(candidate, options)
          };
        });
      } catch (err) {
        console.warn("[dsh-app-center] failed to register dynamic ctx.skills provider:", err);
        this.activeSkillsService = null;
        this.skillProviderControl = null;
        this.disposeSkillProvider = null;
      }
    };
    if (typeof this.ctx.inject === "function") {
      try {
        this.ctx.inject(["skills"], (skillsCtx) => {
          const svc = getHostService(skillsCtx, "skills");
          if (!svc) return;
          attach(svc);
          const effectHost = skillsCtx;
          if (typeof effectHost.effect === "function") {
            effectHost.effect(() => () => {
              if (this.activeSkillsService === svc) {
                this.detachSkillsService();
              }
            }, "app-center:dsh-skills-provider");
          }
        });
      } catch {
      }
    }
    const immediate = getHostService(this.ctx, "skills") ?? getHostService(this.ctx, "skill");
    if (immediate) {
      attach(immediate);
    }
  }
  detachSkillsService() {
    if (this.disposeSkillProvider) {
      try {
        this.disposeSkillProvider();
      } catch {
      }
      this.disposeSkillProvider = null;
    }
    this.skillProviderControl = null;
    this.activeSkillsService = null;
  }
  invalidateSkillsCatalog() {
    try {
      this.skillProviderControl?.invalidate();
    } catch {
    }
  }
  getSkillCallableActions(manifest, policy) {
    const actions = manifest.provides?.actions ?? [];
    const enabled = [];
    for (const action of actions) {
      const flags = policy.actions[action.name];
      const allowDsh = flags?.allowDsh === true;
      const allowOtherApps = flags?.allowOtherApps === true;
      if (!allowDsh && !allowOtherApps) continue;
      enabled.push({ action, allowDsh, allowOtherApps });
    }
    return enabled;
  }
  async listAppSkillCandidates(options) {
    if (this.disposed || options?.signal?.aborted) return [];
    const candidates = [];
    const usedNames = /* @__PURE__ */ new Set();
    for (const appId of this.registry.listAppIds()) {
      if (options?.signal?.aborted) return [];
      const manifest = this.registry.readManifest(appId);
      if (!manifest) continue;
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      const enabled = this.getSkillCallableActions(manifest, policy);
      if (enabled.length === 0) continue;
      let skillName = buildAppSkillName(manifest.id);
      if (usedNames.has(skillName)) {
        let suffix = 2;
        while (usedNames.has(`${skillName}-${suffix}`)) suffix += 1;
        skillName = `${skillName}-${suffix}`;
      }
      usedNames.add(skillName);
      const actionTitles = enabled.map(({ action }) => action.title || action.name).slice(0, 6);
      const extraCount = enabled.length > 6 ? ` (+${enabled.length - 6} more)` : "";
      const summaryDesc = manifest.description ? `${manifest.name}: ${manifest.description} Actions: ${actionTitles.join(", ")}${extraCount}.` : `${manifest.name} App Center actions: ${actionTitles.join(", ")}${extraCount}.`;
      candidates.push({
        name: skillName,
        description: summaryDesc,
        whenToUse: `Load when you need to invoke ${manifest.name} (${manifest.id}) capabilities via ${APP_CENTER_CALL_TOOL_NAME}.`,
        invocation: { modelInvocable: true, userInvocable: false },
        source: "runtime",
        provider: APP_CENTER_SKILLS_PROVIDER_NAME,
        rank: APP_CENTER_SKILL_RANK,
        locator: { appId: manifest.id }
      });
    }
    return candidates;
  }
  async getAppSkillDefinition(candidate, options) {
    if (this.disposed || options?.signal?.aborted) return void 0;
    const locatorObj = candidate?.locator && typeof candidate.locator === "object" ? candidate.locator : void 0;
    let appId = typeof locatorObj?.appId === "string" ? locatorObj.appId : "";
    if (!appId) {
      appId = this.registry.listAppIds().find((id) => buildAppSkillName(id) === candidate.name) ?? "";
    }
    if (!appId) return void 0;
    const manifest = this.registry.readManifest(appId);
    if (!manifest) return void 0;
    const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
    const enabled = this.getSkillCallableActions(manifest, policy);
    if (enabled.length === 0) return void 0;
    const lines = [
      `# ${manifest.name} (\`${manifest.id}\`)`,
      ""
    ];
    if (manifest.description) {
      lines.push(manifest.description, "");
    }
    lines.push(
      `Invoke any enabled action below with the universal tool \`${APP_CENTER_CALL_TOOL_NAME}\`:`,
      "",
      "```json",
      JSON.stringify({ appId: manifest.id, action: "<actionName>", input: {} }, null, 2),
      "```",
      "",
      "## Available Actions",
      ""
    );
    for (const { action, allowDsh, allowOtherApps } of enabled) {
      const heading = action.title ? `### \`${action.name}\` \u2014 ${action.title}` : `### \`${action.name}\``;
      const audiences = [];
      if (allowDsh) audiences.push("DSH main chat");
      if (allowOtherApps) audiences.push("App Center Hub & other App Center apps");
      lines.push(
        heading,
        "",
        action.description,
        "",
        `- **Mode**: \`${action.mode}\`${action.readOnly ? " (read-only)" : ""}`,
        `- **Callable from**: ${audiences.join(", ")}`,
        "- **Input Schema**:",
        "```json",
        JSON.stringify(sanitizeJsonSchema(action.inputSchema), null, 2),
        "```"
      );
      if (action.outputSchema) {
        lines.push(
          "- **Output Schema**:",
          "```json",
          JSON.stringify(sanitizeJsonSchema(action.outputSchema), null, 2),
          "```"
        );
      }
      lines.push("");
    }
    return {
      name: candidate.name,
      description: candidate.description,
      ...candidate.whenToUse ? { whenToUse: candidate.whenToUse } : {},
      invocation: { modelInvocable: true, userInvocable: false },
      source: "runtime",
      provider: APP_CENTER_SKILLS_PROVIDER_NAME,
      content: lines.join("\n").trimEnd()
    };
  }
  /** Lists currently exposed dynamic Skill names (for diagnostics & tests). */
  listRegisteredSkillNames() {
    if (this.disposed) return [];
    const names = [];
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId);
      if (!manifest) continue;
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      if (this.getSkillCallableActions(manifest, policy).length > 0) {
        names.push(buildAppSkillName(manifest.id));
      }
    }
    return names.sort();
  }
  hasAnyDshEnabledAction() {
    if (this.disposed) return false;
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId);
      if (!manifest) continue;
      const actions = manifest.provides?.actions ?? [];
      if (actions.length === 0) continue;
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      if (actions.some((a) => policy.actions[a.name]?.allowDsh === true)) {
        return true;
      }
    }
    return false;
  }
  hasAnySkillCallableAction() {
    if (this.disposed) return false;
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId);
      if (!manifest) continue;
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      if (this.getSkillCallableActions(manifest, policy).length > 0) {
        return true;
      }
    }
    return false;
  }
  canScopeUseUniversalCall(scope) {
    if (this.disposed) return false;
    const callerAppId = this.resolveRuntimeAppIdFromScope(scope);
    if (callerAppId) {
      return this.listCapabilitiesForApp(callerAppId).length > 0;
    }
    if (this.isAppCenterHubScope(scope)) {
      return this.hasAnySkillCallableAction();
    }
    return this.hasAnyDshEnabledAction();
  }
  buildUniversalCallTool() {
    return {
      name: APP_CENTER_CALL_TOOL_NAME,
      description: "Invoke an exposed capability action on an installed App Center app. Read the app\u2019s dynamic Skill (`dsh-app-<appId>`) first to inspect available actions and their input schemas.",
      parameters: toDshToolJsonSchema(
        {
          type: "object",
          properties: {
            appId: {
              type: "string",
              description: 'Target installed App Center app identifier (e.g. "knowledge-studio").'
            },
            action: {
              type: "string",
              description: "Declared capability action name exposed by the target app."
            },
            input: {
              type: "object",
              description: "Optional structured JSON input object matching the action\u2019s inputSchema.",
              properties: {},
              additionalProperties: true
            }
          },
          required: ["appId", "action"],
          additionalProperties: false
        },
        { requireObjectRoot: true }
      ),
      host: "independent",
      timeoutMs: MAX_CAPABILITY_TIMEOUT_MS,
      isConcurrencySafe: (rawArgs) => {
        if (!rawArgs || typeof rawArgs !== "object" || Array.isArray(rawArgs)) return false;
        const rec = rawArgs;
        const appId = typeof rec.appId === "string" ? rec.appId.trim() : "";
        const actionName = typeof rec.action === "string" ? rec.action.trim() : "";
        if (!appId || !actionName) return false;
        const manifest = this.registry.readManifest(appId);
        const act = manifest?.provides?.actions?.find((a) => a.name === actionName);
        return act?.readOnly === true;
      },
      output: {
        schema: {
          type: "object",
          properties: {
            ok: { type: "boolean" },
            appId: { type: "string" },
            action: { type: "string" },
            result: { description: "Structured JSON result returned by the APP capability." },
            error: { type: "string" }
          },
          required: ["ok", "appId", "action"],
          additionalProperties: true
        },
        render: (_args, value) => [{ type: "text", text: JSON.stringify(value) }]
      },
      execute: async (rawArgs, exec) => {
        const args = rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs) ? rawArgs : {};
        const appId = typeof args.appId === "string" ? args.appId.trim() : "";
        const actionName = typeof args.action === "string" ? args.action.trim() : "";
        if (!appId) {
          throw new Error(`${APP_CENTER_CALL_TOOL_NAME} requires a non-empty appId.`);
        }
        if (!actionName) {
          throw new Error(`${APP_CENTER_CALL_TOOL_NAME} requires a non-empty action.`);
        }
        const callerAppId = this.resolveRuntimeAppIdFromScope(exec?.agent);
        if (callerAppId) {
          const authz = this.canAppInvoke(callerAppId, appId, actionName);
          if (!authz.allowed) {
            throw new Error(
              authz.reason || `App "${callerAppId}" is not authorized to invoke "${appId}/${actionName}".`
            );
          }
        } else if (this.isAppCenterHubScope(exec?.agent)) {
          const livePolicy = this.getPolicy(appId);
          const flags = livePolicy.actions[actionName];
          if (flags?.allowOtherApps !== true && flags?.allowDsh !== true) {
            throw new Error(
              `Capability "${appId}/${actionName}" is disabled for App Center Hub and DSH calls.`
            );
          }
        } else {
          const livePolicy = this.getPolicy(appId);
          if (livePolicy.actions[actionName]?.allowDsh !== true) {
            throw new Error(
              `Capability "${appId}/${actionName}" is disabled for DSH Agent calls.`
            );
          }
        }
        const outcome = await this.invokeCapability(
          appId,
          actionName,
          args.input,
          void 0,
          exec?.signal
        );
        if (!outcome.ok) {
          throw new Error(outcome.error || `Capability "${appId}/${actionName}" failed.`);
        }
        return toLosslessJson({
          ok: true,
          appId: outcome.appId,
          action: outcome.action,
          ...outcome.result !== void 0 ? { result: outcome.result } : {}
        });
      }
    };
  }
  registerUniversalCallTool(tools) {
    if (this.disposeUniversalCallInclusion) {
      try {
        this.disposeUniversalCallInclusion();
      } catch {
      }
      this.disposeUniversalCallInclusion = null;
    }
    if (typeof tools.include === "function") {
      try {
        this.disposeUniversalCallInclusion = tools.include({
          get: (name2, scope) => {
            if (name2 !== APP_CENTER_CALL_TOOL_NAME) return void 0;
            return this.canScopeUseUniversalCall(scope) ? this.universalCallTool : void 0;
          },
          getAll: (scope) => {
            return this.canScopeUseUniversalCall(scope) ? [this.universalCallTool] : [];
          }
        });
      } catch (err) {
        console.warn("[dsh-app-center] failed to include universal app_center_call tool:", err);
      }
    }
  }
  syncUniversalCallFallbackRegistration() {
    if (this.disposeUniversalCallInclusion) return;
    const tools = this.activeToolsService ?? getHostService(this.ctx, "tools");
    if (!tools || typeof tools.register !== "function") return;
    const shouldRegister = !this.disposed && this.hasAnySkillCallableAction();
    if (shouldRegister && !this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration = tools.register(this.universalCallTool);
      } catch (err) {
        console.warn("[dsh-app-center] failed to register fallback app_center_call tool:", err);
      }
    } else if (!shouldRegister && this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration();
      } catch {
      }
      this.disposeUniversalCallRegistration = null;
    }
  }
  /**
   * Returns true when `scope` belongs to an App Center Hub session
   * (tagged `appId === APP_CENTER_HUB_APP_ID && role === 'build'` and not delegated,
   * or an untagged session running under an App Center preset).
   * Hub sessions are authorized at the same tier as inter-app calls (`allowOtherApps || allowDsh`),
   * while external normal DSH chats, per-app build sessions, and delegated sessions remain
   * strictly gated by `allowDsh` (preventing preset-based privilege escalation).
   */
  isAppCenterHubScope(scope) {
    if (!scope || typeof scope !== "object") return false;
    const rec = scope;
    const sessionObj = rec.session && typeof rec.session === "object" ? rec.session : void 0;
    const configObj = rec.config && typeof rec.config === "object" ? rec.config : void 0;
    const headerObj = sessionObj?.header && typeof sessionObj.header === "object" ? sessionObj.header : void 0;
    const candidates = [rec.id, rec.sessionId, sessionObj?.id];
    for (const candidate of candidates) {
      if (typeof candidate !== "string" || !candidate) continue;
      const tag = this.registry.getSessionTag(candidate);
      if (!tag) continue;
      if (tag.delegated === true) return false;
      return tag.appId === APP_CENTER_HUB_APP_ID && tag.role === "build";
    }
    const presetCandidates = [
      rec.preset,
      rec.agentPreset,
      rec.presetId,
      sessionObj?.agentPreset,
      sessionObj?.preset,
      configObj?.agentPreset,
      configObj?.preset,
      headerObj?.agentPreset
    ];
    for (const p of presetCandidates) {
      if (p === PRESET_ORDINARY_ID || p === PRESET_PROFESSIONAL_ID) {
        return true;
      }
    }
    return false;
  }
  resolveRuntimeAppIdFromScope(scope) {
    if (!scope || typeof scope !== "object") return null;
    const rec = scope;
    const sessionObj = rec.session && typeof rec.session === "object" ? rec.session : void 0;
    const candidates = [rec.id, rec.sessionId, sessionObj?.id];
    for (const candidate of candidates) {
      if (typeof candidate !== "string" || !candidate) continue;
      const tag = this.registry.getSessionTag(candidate);
      if (tag && tag.role === "runtime" && tag.delegated !== true) {
        return tag.appId;
      }
    }
    return null;
  }
  resolveDelegationAppIdFromScope(scope) {
    const appId = this.resolveRuntimeAppIdFromScope(scope);
    return appId && this.canAppDelegateToDsh(appId) ? appId : null;
  }
  buildDelegateToDshTool() {
    return {
      name: DELEGATE_TO_DSH_TOOL_NAME,
      description: "Delegate a heavy, long-horizon, or multi-step engineering/research/reproduction task to a visible main DSH session in a target workspace folder. Returns sessionId, title, cwd, and jump metadata so the user can monitor and collaborate in DSH.",
      parameters: {
        type: "object",
        properties: {
          title: {
            type: "string",
            description: "Short descriptive title for the delegated DSH session."
          },
          prompt: {
            type: "string",
            description: "Detailed, self-contained instructions for the DSH agent to execute."
          },
          cwd: {
            type: "string",
            description: "Target workspace folder path (supports ~/). Created automatically when createDir is not false."
          },
          createDir: {
            type: "boolean",
            description: "Create the target cwd directory if it does not yet exist (default true)."
          },
          contextSummary: {
            type: "string",
            description: "Optional concise background context from the current APP."
          },
          preset: {
            type: "string",
            enum: ["ptc", "standard", "minimal"],
            description: "DSH agent preset to use (default ptc)."
          }
        },
        required: ["title", "prompt", "cwd"],
        additionalProperties: false
      },
      host: "independent",
      timeoutMs: 3e4,
      isConcurrencySafe: () => false,
      output: {
        schema: {
          type: "object",
          properties: {
            delegated: { type: "boolean" },
            sessionId: { type: "string" },
            title: { type: "string" },
            cwd: { type: "string" },
            appId: { type: "string" },
            appName: { type: "string" },
            openAction: { type: "string" }
          },
          required: ["delegated", "sessionId", "title", "cwd", "appId", "appName", "openAction"],
          additionalProperties: true
        },
        render: (_args, value) => [{ type: "text", text: JSON.stringify(value) }]
      },
      execute: async (rawArgs, exec) => {
        const appId = this.resolveDelegationAppIdFromScope(exec?.agent);
        if (!appId) {
          throw new Error(
            "delegate_to_dsh is only available inside APP runtime sessions with DSH delegation enabled."
          );
        }
        if (!this.options.delegateSessionForApp) {
          throw new Error("DSH session delegation service is not available.");
        }
        const args = rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs) ? rawArgs : {};
        const title = typeof args.title === "string" ? args.title.trim() : "";
        const prompt = typeof args.prompt === "string" ? args.prompt.trim() : "";
        const cwd = typeof args.cwd === "string" ? args.cwd.trim() : "";
        if (!prompt) {
          throw new Error("delegate_to_dsh requires a non-empty prompt.");
        }
        const preset = args.preset === "standard" || args.preset === "minimal" || args.preset === "ptc" ? args.preset : "ptc";
        const session = await this.options.delegateSessionForApp(appId, {
          title: title || void 0,
          prompt,
          cwd: cwd || void 0,
          createDir: args.createDir !== false,
          contextSummary: typeof args.contextSummary === "string" ? args.contextSummary : void 0,
          preset
        });
        return {
          delegated: true,
          sessionId: session.sessionId,
          title: session.title,
          cwd: session.cwd,
          appId: session.appId,
          appName: session.appName,
          openAction: "open-dsh-session"
        };
      }
    };
  }
  registerDelegateToDshInclusion(tools) {
    if (this.disposeDelegateInclusion) {
      try {
        this.disposeDelegateInclusion();
      } catch {
      }
      this.disposeDelegateInclusion = null;
    }
    if (typeof tools.include !== "function") return;
    const toolDef = this.buildDelegateToDshTool();
    try {
      this.disposeDelegateInclusion = tools.include({
        get: (name2, scope) => {
          if (name2 !== DELEGATE_TO_DSH_TOOL_NAME) return void 0;
          return this.resolveDelegationAppIdFromScope(scope) ? toolDef : void 0;
        },
        getAll: (scope) => {
          return this.resolveDelegationAppIdFromScope(scope) ? [toolDef] : [];
        }
      });
    } catch (err) {
      console.warn("[dsh-app-center] failed to include scoped delegate_to_dsh tool:", err);
    }
  }
  buildSelfRuntimeCapabilityTool(manifest, action, toolName) {
    const label = action.title ? `${action.title} \u2014 ` : "";
    const parameters = toDshToolJsonSchema(action.inputSchema, { requireObjectRoot: true });
    const timeoutMs = Math.min(
      MAX_CAPABILITY_TIMEOUT_MS,
      Math.max(500, Math.floor(action.timeoutMs ?? DEFAULT_CAPABILITY_TIMEOUT_MS))
    );
    return {
      name: toolName,
      description: `[${manifest.name}] ${label}${action.description}`,
      parameters,
      host: "independent",
      timeoutMs,
      isConcurrencySafe: () => action.readOnly === true,
      output: {
        schema: {
          type: "object",
          properties: {
            ok: { type: "boolean" },
            appId: { type: "string" },
            action: { type: "string" },
            result: { description: "Structured JSON result returned by the APP capability." },
            error: { type: "string" }
          },
          required: ["ok", "appId", "action"],
          additionalProperties: true
        },
        render: (_args, value) => [{ type: "text", text: JSON.stringify(value) }]
      },
      execute: async (args, exec) => {
        const runtimeAppId = this.resolveRuntimeAppIdFromScope(exec?.agent);
        if (runtimeAppId !== manifest.id) {
          throw new Error(
            `Self-runtime tool "${toolName}" is only available inside "${manifest.id}" runtime sessions.`
          );
        }
        const liveManifest = this.registry.readManifest(manifest.id);
        const liveAction = liveManifest?.provides?.actions?.find((a) => a.name === action.name);
        if (!liveAction || liveAction.exposeToSelfRuntime !== true) {
          throw new Error(
            `Capability "${manifest.id}/${action.name}" is not exposed to self-runtime sessions.`
          );
        }
        const outcome = await this.invokeCapability(
          manifest.id,
          action.name,
          args,
          void 0,
          exec?.signal
        );
        if (!outcome.ok) {
          throw new Error(outcome.error || `Capability "${manifest.id}/${action.name}" failed.`);
        }
        return toLosslessJson({
          ok: true,
          appId: outcome.appId,
          action: outcome.action,
          ...outcome.result !== void 0 ? { result: outcome.result } : {}
        });
      }
    };
  }
  buildSelfRuntimeToolsForApp(appId) {
    if (this.disposed) return [];
    const manifest = this.registry.readManifest(appId);
    const actions = manifest?.provides?.actions ?? [];
    if (!manifest || actions.length === 0) return [];
    const out = [];
    const usedNames = /* @__PURE__ */ new Set();
    for (const action of actions) {
      if (action.exposeToSelfRuntime !== true) continue;
      let toolName = buildSelfRuntimeToolName(appId, action);
      if (usedNames.has(toolName)) {
        toolName = buildDshToolName(appId, action.name);
      }
      if (usedNames.has(toolName)) continue;
      usedNames.add(toolName);
      out.push(this.buildSelfRuntimeCapabilityTool(manifest, action, toolName));
    }
    return out;
  }
  getManifestMtimeMs(appId) {
    try {
      const manifestPath = join2(this.registry.getAppDir(appId), "app.json");
      return statSync2(manifestPath).mtimeMs;
    } catch {
      return -1;
    }
  }
  getSelfRuntimeToolsForApp(appId) {
    if (this.disposed) return [];
    const mtimeMs = this.getManifestMtimeMs(appId);
    const cached = this.selfRuntimeToolsCache.get(appId);
    if (cached && cached.mtimeMs === mtimeMs) {
      return cached.tools;
    }
    const tools = this.buildSelfRuntimeToolsForApp(appId);
    this.selfRuntimeToolsCache.set(appId, { mtimeMs, tools });
    return tools;
  }
  invalidateSelfRuntimeToolsCache(appId) {
    if (appId) {
      this.selfRuntimeToolsCache.delete(appId);
    } else {
      this.selfRuntimeToolsCache.clear();
    }
  }
  registerSelfRuntimeToolsInclusion(tools) {
    if (this.disposeSelfRuntimeInclusion) {
      try {
        this.disposeSelfRuntimeInclusion();
      } catch {
      }
      this.disposeSelfRuntimeInclusion = null;
    }
    if (typeof tools.include !== "function") return;
    try {
      this.disposeSelfRuntimeInclusion = tools.include({
        get: (name2, scope) => {
          const appId = this.resolveRuntimeAppIdFromScope(scope);
          if (!appId) return void 0;
          return this.getSelfRuntimeToolsForApp(appId).find((t) => t.name === name2);
        },
        getAll: (scope) => {
          const appId = this.resolveRuntimeAppIdFromScope(scope);
          if (!appId) return [];
          return this.getSelfRuntimeToolsForApp(appId);
        }
      });
    } catch (err) {
      console.warn("[dsh-app-center] failed to include scoped self-runtime tools:", err);
    }
  }
  /** Returns the currently active universal DSH tool names (for diagnostics & tests). */
  listRegisteredDshToolNames() {
    if (this.disposed || !this.activeToolsService) return [];
    return this.hasAnyDshEnabledAction() ? [APP_CENTER_CALL_TOOL_NAME] : [];
  }
  /* ---------------- Lifecycle Sync ---------------- */
  async syncAll() {
    if (this.disposed) return;
    this.refreshDiskSnapshot();
    this.invalidateSelfRuntimeToolsCache();
    this.syncUniversalCallFallbackRegistration();
    this.invalidateSkillsCatalog();
    try {
      this.activeToolsService?.notifyChange?.();
    } catch {
    }
    this.notifyChanged(void 0);
  }
  async syncApp(appId, emitEvent = true) {
    if (this.disposed) return;
    this.refreshDiskSnapshot();
    this.invalidateSelfRuntimeToolsCache(appId);
    this.syncUniversalCallFallbackRegistration();
    this.invalidateSkillsCatalog();
    try {
      this.activeToolsService?.notifyChange?.();
    } catch {
    }
    if (emitEvent) this.notifyChanged(appId);
  }
  async unregisterApp(appId, emitEvent = true) {
    this.refreshDiskSnapshot();
    this.invalidateSelfRuntimeToolsCache(appId);
    this.syncUniversalCallFallbackRegistration();
    this.invalidateSkillsCatalog();
    try {
      this.activeToolsService?.notifyChange?.();
    } catch {
    }
    if (emitEvent) this.notifyChanged(appId);
  }
  /**
   * Detects apps created, removed, or modified directly on disk under `appsDir`
   * (e.g. scaffolded by the Hub Agent via `init-app.mjs` without going through RPC)
   * and immediately refreshes dynamic Skills, universal/self-runtime tools, and
   * default hotkeys without requiring a DSH restart.
   */
  async reconcileDiscoveredApps(options) {
    if (this.disposed) {
      return {
        changed: false,
        addedAppIds: [],
        removedAppIds: [],
        hotkeysChanged: false,
        hotkeys: [],
        conflicts: []
      };
    }
    const next = this.captureDiskAppsSnapshot();
    if (next.signature === this.lastDiskAppsSignature) {
      return {
        changed: false,
        addedAppIds: [],
        removedAppIds: [],
        hotkeysChanged: false,
        hotkeys: [],
        conflicts: []
      };
    }
    const addedAppIds = [];
    for (const id of next.appIds) {
      if (!this.lastKnownAppIds.has(id)) addedAppIds.push(id);
    }
    const removedAppIds = [];
    for (const id of this.lastKnownAppIds) {
      if (!next.appIds.has(id)) removedAppIds.push(id);
    }
    this.lastDiskAppsSignature = next.signature;
    this.lastKnownAppIds = next.appIds;
    let hotkeysChanged = false;
    let hotkeys = [];
    let conflicts = [];
    try {
      const beforeHotkeysJson = JSON.stringify(this.registry.listHotkeys());
      for (const removedId of removedAppIds) {
        this.registry.removeHotkeysForApp(removedId);
      }
      const synced = this.registry.syncAllAppDefaultHotkeys();
      hotkeys = synced.hotkeys;
      conflicts = synced.conflicts;
      hotkeysChanged = JSON.stringify(hotkeys) !== beforeHotkeysJson;
    } catch {
    }
    this.invalidateSelfRuntimeToolsCache();
    this.syncUniversalCallFallbackRegistration();
    this.invalidateSkillsCatalog();
    try {
      this.activeToolsService?.notifyChange?.();
    } catch {
    }
    if (options?.emitEvent !== false) {
      this.notifyChanged(void 0);
    }
    return { changed: true, addedAppIds, removedAppIds, hotkeysChanged, hotkeys, conflicts };
  }
  async dispose() {
    this.disposed = true;
    this.detachSkillsService();
    this.detachToolsService();
  }
  /* ---------------- Policy Management & Authorization ---------------- */
  getPolicy(appId) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    return this.registry.resolveAppCapabilityPolicy(appId, manifest);
  }
  async updatePolicy(request) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    this.registry.setAppCapabilityPolicyOverride(appId, {
      ...request.actions !== void 0 ? { actions: request.actions } : {},
      ...request.allowCallOtherApps !== void 0 ? { allowCallOtherApps: request.allowCallOtherApps } : {},
      ...request.callOtherAppsScope !== void 0 ? { callOtherAppsScope: request.callOtherAppsScope } : {},
      ...request.allowedTargets !== void 0 ? { allowedTargets: request.allowedTargets } : {},
      ...request.allowDshDelegation !== void 0 ? { allowDshDelegation: request.allowDshDelegation } : {}
    });
    this.invalidateSelfRuntimeToolsCache(appId);
    this.syncUniversalCallFallbackRegistration();
    this.invalidateSkillsCatalog();
    try {
      this.activeToolsService?.notifyChange?.();
    } catch {
    }
    const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
    this.notifyChanged(appId);
    return policy;
  }
  canPluginInvoke(targetAppId, actionName) {
    const manifest = this.registry.readManifest(targetAppId);
    if (!manifest) return false;
    const action = manifest.provides?.actions?.find((a) => a.name === actionName);
    if (!action) return false;
    const policy = this.registry.resolveAppCapabilityPolicy(targetAppId, manifest);
    return policy.actions[actionName]?.allowPlugins === true;
  }
  canAppInvoke(callerAppId, targetAppId, actionName) {
    const targetManifest = this.registry.readManifest(targetAppId);
    if (!targetManifest) {
      return { allowed: false, reason: `Target app "${targetAppId}" not found.` };
    }
    const action = targetManifest.provides?.actions?.find((a) => a.name === actionName);
    if (!action) {
      return {
        allowed: false,
        reason: `Action "${actionName}" is not exposed by app "${targetAppId}".`
      };
    }
    if (callerAppId === targetAppId) {
      return { allowed: true };
    }
    const targetPolicy = this.registry.resolveAppCapabilityPolicy(targetAppId, targetManifest);
    if (targetPolicy.actions[actionName]?.allowOtherApps !== true) {
      return {
        allowed: false,
        reason: `Capability "${targetAppId}/${actionName}" is not enabled for other apps.`
      };
    }
    const callerPolicy = this.registry.resolveAppCapabilityPolicy(callerAppId);
    if (!callerPolicy.allowCallOtherApps) {
      return {
        allowed: false,
        reason: `App "${callerAppId}" is not allowed to call other apps' capabilities.`
      };
    }
    if (callerPolicy.callOtherAppsScope === "selected") {
      const matched = callerPolicy.allowedTargets.some(
        (target) => target.appId === targetAppId && (!target.actions || target.actions.length === 0 || target.actions.includes(actionName))
      );
      if (!matched) {
        return {
          allowed: false,
          reason: `App "${callerAppId}" is not permitted to invoke "${targetAppId}/${actionName}".`
        };
      }
    }
    return { allowed: true };
  }
  canAppDelegateToDsh(appId) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) return false;
    return this.registry.resolveAppCapabilityPolicy(appId, manifest).allowDshDelegation === true;
  }
  /* ---------------- Discovery & Catalog ---------------- */
  buildExposedCapabilityInfo(manifest, action, policy, wsOnline) {
    const exposure = policy.actions[action.name] ?? {
      allowOtherApps: true,
      allowDsh: false,
      allowPlugins: true
    };
    return {
      appId: manifest.id,
      appName: manifest.name,
      action: action.name,
      ...action.title ? { title: action.title } : {},
      description: action.description,
      mode: action.mode,
      ...action.wakeMode ? { wakeMode: action.wakeMode } : {},
      ...action.timeoutMs !== void 0 ? { timeoutMs: action.timeoutMs } : {},
      readOnly: action.readOnly === true,
      inputSchema: sanitizeJsonSchema(action.inputSchema),
      ...action.outputSchema ? { outputSchema: sanitizeJsonSchema(action.outputSchema) } : {},
      exposure,
      ...exposure.allowDsh || exposure.allowOtherApps ? { dshSkillName: buildAppSkillName(manifest.id) } : {},
      ...exposure.allowDsh ? { dshToolName: APP_CENTER_CALL_TOOL_NAME } : {},
      ...action.exposeToSelfRuntime === true ? {
        exposeToSelfRuntime: true,
        runtimeToolName: buildSelfRuntimeToolName(manifest.id, action)
      } : {},
      ...action.uiContexts && action.uiContexts.length > 0 ? { uiContexts: [...action.uiContexts] } : {},
      ...action.screenshotMeta ? { screenshotMeta: { ...action.screenshotMeta } } : {},
      online: action.mode === "headless" ? true : wsOnline
    };
  }
  listCatalog(options) {
    const includeDisabled = options?.includeDisabled === true;
    const entries = [];
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId);
      if (!manifest) continue;
      const actions = manifest.provides?.actions ?? [];
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      const wsOnline = this.bridge.hasAppWsClient(appId);
      const capabilities = actions.map((a) => this.buildExposedCapabilityInfo(manifest, a, policy, wsOnline)).filter((c) => includeDisabled || c.exposure.allowPlugins);
      const appDir = this.registry.getAppDir(appId);
      const { iconSvg, iconDataUrl } = this.registry.readIconPreview(appDir, manifest.icon);
      entries.push({
        appId: manifest.id,
        appName: manifest.name,
        description: manifest.description,
        version: manifest.version,
        ...iconSvg ? { iconSvg } : {},
        ...iconDataUrl ? { iconDataUrl } : {},
        online: wsOnline,
        capabilities
      });
    }
    return entries;
  }
  listCapabilities(options) {
    const includeDisabled = options?.includeDisabled === true;
    const appIds = options?.appId ? [options.appId] : this.registry.listAppIds();
    const out = [];
    for (const appId of appIds) {
      const manifest = this.registry.readManifest(appId);
      const actions = manifest?.provides?.actions ?? [];
      if (!manifest || actions.length === 0) continue;
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest);
      const wsOnline = this.bridge.hasAppWsClient(appId);
      for (const action of actions) {
        const info = this.buildExposedCapabilityInfo(manifest, action, policy, wsOnline);
        if (!includeDisabled && !info.exposure.allowPlugins) continue;
        out.push(info);
      }
    }
    return out;
  }
  /**
   * Lists all declared capabilities across apps (including plugin-disabled ones),
   * intended for owner-facing App Center state snapshots & UI management.
   */
  listExposedCapabilities(appIdFilter) {
    return this.listCapabilities({ appId: appIdFilter, includeDisabled: true });
  }
  /**
   * Lists ONLY capabilities that `callerAppId` is allowed to invoke (plus its own).
   */
  listCapabilitiesForApp(callerAppId, appIdFilter) {
    const all = this.listCapabilities({ appId: appIdFilter, includeDisabled: true });
    return all.filter((cap) => this.canAppInvoke(callerAppId, cap.appId, cap.action).allowed);
  }
  getCapabilitySchema(appId, actionName, options) {
    const caps = this.listCapabilities({
      appId,
      includeDisabled: options?.includeDisabled === true
    });
    return caps.find((c) => c.action === actionName) ?? null;
  }
  /* ---------------- Execution Engine ---------------- */
  async invokeCapability(appId, actionName, rawInput, options, signal) {
    const startedAt = Date.now();
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const action = manifest.provides?.actions?.find((a) => a.name === actionName);
    if (!action) {
      throw new RemoteError(
        "app-center/not-found",
        `Action "${actionName}" is not exposed by app "${appId}".`,
        { appId, action: actionName }
      );
    }
    const inputSchema = jsonSchemaToZod(action.inputSchema);
    const candidateInput = rawInput === void 0 ? {} : rawInput;
    const parsedInput = inputSchema.safeParse(candidateInput);
    if (!parsedInput.success) {
      const issues = parsedInput.error.issues.map((i) => `${i.path.join(".") || "<root>"}: ${i.message}`).join("; ");
      throw new RemoteError(
        "app-center/bad-request",
        `Invalid input for ${appId}/${actionName}: ${issues}`,
        { field: "input" }
      );
    }
    const validatedInput = parsedInput.data;
    const timeoutMs = Math.min(
      MAX_CAPABILITY_TIMEOUT_MS,
      Math.max(500, Math.floor(options?.timeoutMs ?? action.timeoutMs ?? DEFAULT_CAPABILITY_TIMEOUT_MS))
    );
    if (action.mode === "headless") {
      return await this.executeHeadless(manifest, action, validatedInput, timeoutMs, startedAt, signal);
    }
    return await this.executeUiRpc(
      manifest,
      action,
      validatedInput,
      timeoutMs,
      options?.autoWake !== false,
      startedAt,
      signal
    );
  }
  async executeHeadless(manifest, action, input, timeoutMs, startedAt, signal) {
    const appDir = this.registry.getAppDir(manifest.id);
    if (!action.handler) {
      throw new RemoteError(
        "app-center/bad-request",
        `Headless action "${manifest.id}/${action.name}" has no handler script declared.`,
        { field: "handler" }
      );
    }
    const handlerPath = resolveJailedHandlerPath(appDir, action.handler);
    const appToken = this.registry.getOrCreateToken(manifest.id);
    const bridgeUrl = this.bridge.getStatus()?.httpUrl ?? "";
    const payload = JSON.stringify({
      appId: manifest.id,
      appDir,
      action: action.name,
      input,
      bridgeUrl,
      appToken
    });
    return await new Promise((resolvePromise, rejectPromise) => {
      if (signal?.aborted) {
        rejectPromise(
          new RemoteError(
            "app-center/capability-failed",
            `Capability "${manifest.id}/${action.name}" was aborted before launch.`,
            { appId: manifest.id, action: action.name }
          )
        );
        return;
      }
      const child = spawn(process.execPath, [handlerPath], {
        cwd: appDir,
        stdio: ["pipe", "pipe", "pipe"],
        env: {
          ...process.env,
          DSH_APP_ID: manifest.id,
          DSH_APP_DIR: appDir,
          DSH_APP_TOKEN: appToken,
          DSH_BRIDGE_HTTP_URL: bridgeUrl
        }
      });
      let stdout = "";
      let stdoutBytes = 0;
      let stderr = "";
      let stderrBytes = 0;
      let settled = false;
      let timedOut = false;
      let aborted = false;
      let overflowed = false;
      const finish = (fn) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
        fn();
      };
      const killChild = () => {
        try {
          if (!child.killed) child.kill("SIGKILL");
        } catch {
        }
      };
      const onAbort = () => {
        aborted = true;
        killChild();
        finish(() => {
          rejectPromise(
            new RemoteError(
              "app-center/capability-failed",
              `Headless capability "${manifest.id}/${action.name}" was cancelled.`,
              { appId: manifest.id, action: action.name }
            )
          );
        });
      };
      signal?.addEventListener("abort", onAbort, { once: true });
      const timer = setTimeout(() => {
        timedOut = true;
        killChild();
        finish(() => {
          rejectPromise(
            new RemoteError(
              "app-center/capability-timeout",
              `Headless capability "${manifest.id}/${action.name}" timed out after ${timeoutMs}ms.`,
              { appId: manifest.id, action: action.name, timeoutMs }
            )
          );
        });
      }, timeoutMs);
      if (typeof timer.unref === "function") timer.unref();
      child.stdout?.on("data", (chunk) => {
        const buf = typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk;
        stdoutBytes += buf.byteLength;
        if (stdoutBytes > MAX_HEADLESS_STDOUT_BYTES) {
          overflowed = true;
          killChild();
          return;
        }
        stdout += buf.toString("utf8");
      });
      child.stderr?.on("data", (chunk) => {
        const buf = typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk;
        if (stderrBytes < MAX_HEADLESS_STDERR_BYTES) {
          stderrBytes += buf.byteLength;
          stderr += buf.toString("utf8");
        }
      });
      child.once("error", (err) => {
        finish(() => {
          rejectPromise(
            new RemoteError(
              "app-center/capability-failed",
              `Failed to spawn headless capability "${manifest.id}/${action.name}": ${err.message}`,
              { appId: manifest.id, action: action.name }
            )
          );
        });
      });
      child.once("close", (code) => {
        if (timedOut || aborted) return;
        finish(() => {
          const durationMs = Date.now() - startedAt;
          if (overflowed) {
            rejectPromise(
              new RemoteError(
                "app-center/capability-failed",
                `Headless capability "${manifest.id}/${action.name}" exceeded ${MAX_HEADLESS_STDOUT_BYTES} bytes stdout limit.`,
                { appId: manifest.id, action: action.name }
              )
            );
            return;
          }
          const parsed = parseHeadlessJsonOutput(stdout);
          if (code !== 0 && parsed.ok) {
            resolvePromise({
              ok: false,
              appId: manifest.id,
              action: action.name,
              mode: "headless",
              durationMs,
              error: stderr.trim() || `Handler exited with code ${String(code)}.`
            });
            return;
          }
          if (!parsed.ok) {
            resolvePromise({
              ok: false,
              appId: manifest.id,
              action: action.name,
              mode: "headless",
              durationMs,
              error: parsed.error || stderr.trim() || `Handler failed (exit ${String(code)}).`
            });
            return;
          }
          resolvePromise({
            ok: true,
            appId: manifest.id,
            action: action.name,
            mode: "headless",
            durationMs,
            result: parsed.result
          });
        });
      });
      try {
        child.stdin?.write(payload + "\n");
        child.stdin?.end();
      } catch {
      }
    });
  }
  async executeUiRpc(manifest, action, input, timeoutMs, autoWake, startedAt, signal) {
    let online = this.bridge.hasAppWsClient(manifest.id);
    let woke = false;
    const wakeMode = action.wakeMode ?? "auto";
    if (!online && autoWake && wakeMode !== "none") {
      const wakeAttempted = await this.wakeAppUi(manifest, wakeMode);
      if (wakeAttempted) {
        woke = true;
        const wakeTimeout = Math.min(
          timeoutMs,
          this.options.wakeTimeoutMs ?? DEFAULT_UI_WAKE_TIMEOUT_MS
        );
        online = await this.bridge.waitForAppWsClient(manifest.id, wakeTimeout, signal);
      }
    }
    if (!online) {
      return {
        ok: false,
        appId: manifest.id,
        action: action.name,
        mode: "ui-rpc",
        woke,
        durationMs: Date.now() - startedAt,
        error: wakeMode === "none" || !autoWake ? `App "${manifest.name}" (${manifest.id}) UI is offline (auto-wake disabled).` : `App "${manifest.name}" (${manifest.id}) UI did not connect within wake timeout.`
      };
    }
    const elapsed = Date.now() - startedAt;
    const remainingMs = Math.max(1e3, timeoutMs - elapsed);
    const response = await this.bridge.invokeAppUiCapability(
      manifest.id,
      action.name,
      input,
      remainingMs,
      signal
    );
    return {
      ok: response.ok,
      appId: manifest.id,
      action: action.name,
      mode: "ui-rpc",
      ...woke ? { woke: true } : {},
      durationMs: Date.now() - startedAt,
      ...response.ok ? { result: response.result } : { error: response.error ?? "UI RPC failed." }
    };
  }
  async wakeAppUi(manifest, wakeMode) {
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir);
    const bundleInstalled = existsSync2(bundlePath);
    const displayMode = resolveDisplayMode(manifest, bundleInstalled);
    const launchFn = this.options.launchBundle ?? launchBundle;
    const tryLaunchBundle = () => {
      try {
        let targetBundle = bundlePath;
        if (!existsSync2(targetBundle)) {
          const appDir = this.registry.getAppDir(manifest.id);
          const token = this.registry.getOrCreateToken(manifest.id);
          const packed = packageApp(appDir, manifest, token, {
            applicationsDir: this.registry.applicationsDir,
            dataDir: this.registry.dataDir,
            pluginRoot: this.registry.pluginRoot,
            shellBinaryPath: this.options.shellBinaryPath,
            skipCodesign: this.options.skipCodesign
          });
          targetBundle = packed.bundlePath;
        }
        launchFn(targetBundle);
        return true;
      } catch {
        return false;
      }
    };
    if (wakeMode === "floating") {
      try {
        await this.bridge.openAppFloating(manifest.id);
        return true;
      } catch {
        return false;
      }
    }
    if (wakeMode === "app" || wakeMode === "auto" && displayMode === "app") {
      return tryLaunchBundle();
    }
    const hasClientStream = this.options.hasActiveEventSubscribers?.() ?? false;
    if (hasClientStream && this.options.emitNavigateApp) {
      this.options.emitNavigateApp(manifest.id, "capability-wake");
      return true;
    }
    if (manifest.runtime?.floating?.enabled) {
      try {
        await this.bridge.openAppFloating(manifest.id);
        return true;
      } catch {
      }
    }
    if (bundleInstalled || displayMode === "both") {
      return tryLaunchBundle();
    }
    if (this.options.emitNavigateApp) {
      this.options.emitNavigateApp(manifest.id, "capability-wake");
      return true;
    }
    return false;
  }
  notifyChanged(appId) {
    try {
      this.options.onCapabilitiesChanged?.(appId, this.listExposedCapabilities());
    } catch {
    }
  }
};

// src/host/bridge.ts
import { spawn as spawn3 } from "node:child_process";
import { createHash as createHash3, randomBytes as randomBytes3, randomUUID, timingSafeEqual as timingSafeEqual3 } from "node:crypto";
import { chmodSync as chmodSync4, existsSync as existsSync8, mkdirSync as mkdirSync5, readFileSync as readFileSync7, realpathSync as realpathSync5, statSync as statSync7, unlinkSync, writeFileSync as writeFileSync5 } from "node:fs";
import { createServer } from "node:http";
import { homedir as homedir4 } from "node:os";
import { basename as basename5, dirname as dirname4, join as join7, resolve as resolve7, sep as sep4 } from "node:path";

// src/host/deepseek-api.ts
import { existsSync as existsSync4, readFileSync as readFileSync3, statSync as statSync4 } from "node:fs";
import { basename as basename3 } from "node:path";

// src/host/bridge-system.ts
import { execFile } from "node:child_process";
import { lookup } from "node:dns/promises";
import {
  existsSync as existsSync3,
  mkdirSync as mkdirSync2,
  readdirSync as readdirSync2,
  readFileSync as readFileSync2,
  realpathSync as realpathSync2,
  renameSync,
  rmSync as rmSync2,
  statSync as statSync3,
  writeFileSync as writeFileSync2
} from "node:fs";
import { createRequire } from "node:module";
import { isIP } from "node:net";
import { homedir as homedir2 } from "node:os";
import { basename as basename2, dirname, extname as extname2, isAbsolute as isAbsolute3, join as join3, relative as relative2, resolve as resolve3, sep as sep2 } from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var MAX_SYSTEM_FILE_BYTES = 50 * 1024 * 1024;
var MAX_NET_FETCH_BYTES = 50 * 1024 * 1024;
var MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".cjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".wasm": "application/wasm",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};
function getMimeType(filePath) {
  return MIME_TYPES[extname2(filePath).toLowerCase()] ?? "application/octet-stream";
}
function resolveJailedFile(rootDir, relUrlPath) {
  const realRoot = existsSync3(rootDir) ? realpathSync2(rootDir) : resolve3(rootDir);
  let decoded = "";
  try {
    decoded = decodeURIComponent(relUrlPath);
  } catch {
    return null;
  }
  const cleanRel = decoded.replace(/^\/+/, "");
  if (!cleanRel || cleanRel.includes("\0") || cleanRel.split("/").includes("..")) {
    return null;
  }
  const candidate = resolve3(realRoot, cleanRel);
  if (candidate !== realRoot && !candidate.startsWith(realRoot + sep2)) {
    return null;
  }
  if (!existsSync3(candidate)) return null;
  const realCandidate = realpathSync2(candidate);
  if (realCandidate !== realRoot && !realCandidate.startsWith(realRoot + sep2)) {
    return null;
  }
  const st = statSync3(realCandidate);
  if (!st.isFile()) return null;
  return realCandidate;
}
var GENUI_ASSET_FILENAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.js$/;
function resolveGenuiAssetFile(pluginRoot, filename) {
  if (!GENUI_ASSET_FILENAME_RE.test(filename)) return null;
  let pkgJsonPath = null;
  try {
    const req = createRequire(join3(resolve3(pluginRoot), "package.json"));
    pkgJsonPath = req.resolve("@changfenhuang/dsh-genui/package.json");
  } catch {
    const direct = join3(resolve3(pluginRoot), "node_modules", "@changfenhuang", "dsh-genui", "package.json");
    if (existsSync3(direct)) pkgJsonPath = direct;
  }
  if (!pkgJsonPath) return null;
  const assetsDir = join3(dirname(pkgJsonPath), "lib", "assets");
  return resolveJailedFile(assetsDir, filename);
}
function injectEmbedBootstrapScript(html, embedConfig) {
  const serialized = JSON.stringify(embedConfig).replace(/</g, "\\u003c");
  const tag = `<script>window.__DSH_APP_EMBED__=${serialized};</script>`;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `  ${tag}
</head>`);
  }
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, (m) => `${m}
  ${tag}`);
  }
  return `${tag}
${html}`;
}
var BLOCKED_PATH_PREFIXES = () => {
  const home = homedir2();
  return [
    join3(home, ".ssh"),
    join3(home, ".gnupg"),
    join3(home, ".aws"),
    join3(home, ".kube"),
    join3(home, ".netrc"),
    join3(home, ".dsh", "app-center", "tokens.json"),
    join3(home, ".dsh", "app-center", "runtime.json"),
    "/etc/shadow",
    "/etc/sudoers",
    "/private/etc/shadow",
    "/private/etc/sudoers"
  ].map((p) => resolve3(p));
};
function isBlockedSensitivePath(targetPath) {
  const abs = resolve3(targetPath);
  let real = abs;
  try {
    if (existsSync3(abs)) {
      real = realpathSync2(abs);
    } else {
      const parent = dirname(abs);
      if (existsSync3(parent)) {
        real = join3(realpathSync2(parent), basename2(abs));
      }
    }
  } catch {
    real = abs;
  }
  for (const blocked of BLOCKED_PATH_PREFIXES()) {
    if (abs === blocked || abs.startsWith(blocked + sep2) || real === blocked || real.startsWith(blocked + sep2)) {
      return true;
    }
  }
  return false;
}
function resolveAppSystemPath(appDir, inputPath, opts) {
  const raw = typeof inputPath === "string" ? inputPath.trim() : "";
  if (!raw) {
    if (opts?.allowDefaultToAppDir) return resolve3(appDir);
    throw new Error("path is required.");
  }
  if (raw.includes("\0")) {
    throw new Error("Invalid path.");
  }
  const expanded = raw.startsWith("~/") ? join3(homedir2(), raw.slice(2)) : raw;
  const resolvedPath = isAbsolute3(expanded) ? resolve3(expanded) : resolve3(appDir, expanded);
  if (isBlockedSensitivePath(resolvedPath)) {
    throw new Error(`Access denied to protected system path: ${resolvedPath}`);
  }
  return resolvedPath;
}
function escapeAppleScriptString(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
async function systemPickFile(opts) {
  if (process.platform !== "darwin") {
    throw new Error("File picker is only supported on macOS.");
  }
  const chooseDir = Boolean(opts.directories || opts.canChooseDirectories) && opts.files !== true;
  const promptText = escapeAppleScriptString(opts.title || (chooseDir ? "\u9009\u62E9\u6587\u4EF6\u5939" : "\u9009\u62E9\u6587\u4EF6"));
  const multiple = opts.multiple === true;
  const exts = (opts.allowedExtensions ?? opts.extensions ?? []).map((e) => String(e).replace(/^\./, "").trim()).filter((e) => /^[a-zA-Z0-9._-]+$/.test(e));
  const clauses = [`with prompt "${promptText}"`];
  if (multiple) clauses.push("with multiple selections allowed");
  if (!chooseDir && exts.length > 0) {
    clauses.push(`of type {${exts.map((e) => `"${e}"`).join(", ")}}`);
  }
  if (opts.defaultDir && existsSync3(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve3(opts.defaultDir))}")`);
  }
  const cmd = chooseDir ? `choose folder ${clauses.join(" ")}` : `choose file ${clauses.join(" ")}`;
  const script = multiple ? `try
set picked to ${cmd}
set outText to ""
repeat with f in picked
  set outText to outText & (POSIX path of f) & linefeed
end repeat
return outText
on error number -128
return "__CANCELED__"
end try` : `try
set picked to ${cmd}
return POSIX path of picked
on error number -128
return "__CANCELED__"
end try`;
  const { stdout } = await execFileAsync("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const raw = stdout.trim();
  if (!raw || raw === "__CANCELED__") {
    return { canceled: true, paths: [] };
  }
  const paths = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((p) => p.length > 1 ? p.replace(/\/+$/, "") : p);
  return { canceled: paths.length === 0, paths };
}
async function systemSaveFile(opts) {
  if (process.platform !== "darwin") {
    throw new Error("Save dialog is only supported on macOS.");
  }
  const clauses = [`with prompt "${escapeAppleScriptString(opts.title || "\u4FDD\u5B58\u6587\u4EF6")}"`];
  if (opts.defaultName && opts.defaultName.trim()) {
    clauses.push(`default name "${escapeAppleScriptString(opts.defaultName.trim())}"`);
  }
  if (opts.defaultDir && existsSync3(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve3(opts.defaultDir))}")`);
  }
  const script = `try
set p to choose file name ${clauses.join(" ")}
return POSIX path of p
on error number -128
return "__CANCELED__"
end try`;
  const { stdout } = await execFileAsync("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const raw = stdout.trim();
  if (!raw || raw === "__CANCELED__") {
    return { canceled: true, path: "" };
  }
  return { canceled: false, path: raw };
}
function systemReadFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  if (!existsSync3(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const st = statSync3(filePath);
  if (!st.isFile()) {
    throw new Error(`Not a regular file: ${filePath}`);
  }
  const limit = typeof opts.maxBytes === "number" && opts.maxBytes > 0 ? Math.min(opts.maxBytes, MAX_SYSTEM_FILE_BYTES) : MAX_SYSTEM_FILE_BYTES;
  if (st.size > limit) {
    throw new Error(`File size (${st.size} bytes) exceeds limit (${limit} bytes).`);
  }
  const encoding = opts.encoding === "base64" ? "base64" : "utf8";
  const buf = readFileSync2(filePath);
  return {
    ok: true,
    path: filePath,
    name: basename2(filePath),
    size: buf.length,
    encoding,
    content: encoding === "base64" ? buf.toString("base64") : buf.toString("utf8")
  };
}
function systemWriteFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  const encoding = opts.encoding === "base64" ? "base64" : "utf8";
  const content = typeof opts.content === "string" ? opts.content : "";
  const buf = encoding === "base64" ? Buffer.from(content, "base64") : Buffer.from(content, "utf8");
  if (buf.length > MAX_SYSTEM_FILE_BYTES) {
    throw new Error(`Write size (${buf.length} bytes) exceeds 50 MiB limit.`);
  }
  mkdirSync2(dirname(filePath), { recursive: true });
  writeFileSync2(filePath, buf);
  return {
    ok: true,
    path: filePath,
    bytes: buf.length
  };
}
function assertNotProtectedRootTarget(appDir, targetPath, verb) {
  const absTarget = resolve3(targetPath);
  const realTarget = existsSync3(absTarget) ? realpathSync2(absTarget) : absTarget;
  const protectedDirs = [
    "/",
    resolve3(homedir2()),
    resolve3(appDir)
  ].map((p) => existsSync3(p) ? realpathSync2(p) : resolve3(p));
  for (const prot of protectedDirs) {
    if (realTarget === prot || prot.startsWith(realTarget + sep2) || absTarget === prot || prot.startsWith(absTarget + sep2)) {
      throw new Error(`Refusing to ${verb} protected root or ancestor directory: ${absTarget}`);
    }
  }
}
function systemDeleteFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  assertNotProtectedRootTarget(appDir, filePath, "delete");
  if (!existsSync3(filePath)) {
    throw new Error(`Path not found: ${filePath}`);
  }
  const st = statSync3(filePath);
  if (st.isDirectory() && opts.recursive !== true) {
    throw new Error(`Refusing to delete directory without recursive: true (${filePath})`);
  }
  rmSync2(filePath, { recursive: opts.recursive === true, force: false });
  return { ok: true, path: filePath, deleted: true };
}
function systemRenameFile(appDir, opts) {
  const fromPath = resolveAppSystemPath(appDir, opts.from);
  const toPath = resolveAppSystemPath(appDir, opts.to);
  assertNotProtectedRootTarget(appDir, fromPath, "rename");
  assertNotProtectedRootTarget(appDir, toPath, "overwrite");
  if (!existsSync3(fromPath)) {
    throw new Error(`Source path not found: ${fromPath}`);
  }
  if (fromPath !== toPath && existsSync3(toPath) && opts.overwrite !== true) {
    throw new Error(`Destination already exists: ${toPath}`);
  }
  mkdirSync2(dirname(toPath), { recursive: true });
  renameSync(fromPath, toPath);
  return { ok: true, from: fromPath, to: toPath };
}
function systemMkdir(appDir, opts) {
  const targetDir = resolveAppSystemPath(appDir, opts.path);
  mkdirSync2(targetDir, { recursive: opts.recursive !== false });
  return { ok: true, path: targetDir };
}
function systemListDir(appDir, opts) {
  const targetDir = resolveAppSystemPath(appDir, opts.path, { allowDefaultToAppDir: true });
  if (!existsSync3(targetDir)) {
    return { ok: true, path: targetDir, entries: [] };
  }
  const st = statSync3(targetDir);
  if (!st.isDirectory()) {
    throw new Error(`Not a directory: ${targetDir}`);
  }
  const recursive = opts.recursive === true;
  const includeHidden = opts.includeHidden === true;
  const maxDepth = typeof opts.maxDepth === "number" && opts.maxDepth >= 0 ? Math.min(opts.maxDepth, 8) : 4;
  const entries = [];
  const walk = (dir, depth) => {
    if (entries.length >= 2e3) return;
    for (const dirent of readdirSync2(dir, { withFileTypes: true })) {
      if (entries.length >= 2e3) return;
      if (dirent.name === ".DS_Store" || dirent.name === "node_modules" || dirent.name === ".git") {
        continue;
      }
      if (!includeHidden && dirent.name.startsWith(".")) {
        continue;
      }
      const full = join3(dir, dirent.name);
      let childStat;
      try {
        childStat = statSync3(full);
      } catch {
        continue;
      }
      const isDirectory = childStat.isDirectory();
      entries.push({
        name: dirent.name,
        path: full,
        relativePath: relative2(targetDir, full),
        isDirectory,
        size: isDirectory ? 0 : childStat.size,
        mtimeMs: childStat.mtimeMs
      });
      if (recursive && isDirectory && depth < maxDepth) {
        walk(full, depth + 1);
      }
    }
  };
  walk(targetDir, 0);
  entries.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
    return a.relativePath.localeCompare(b.relativePath);
  });
  return { ok: true, path: targetDir, entries };
}
async function systemRevealInFinder(appDir, targetPath) {
  const resolved = resolveAppSystemPath(appDir, targetPath);
  if (!existsSync3(resolved)) {
    throw new Error(`Path not found: ${resolved}`);
  }
  if (process.platform === "darwin") {
    await execFileAsync("/usr/bin/open", ["-R", resolved]);
  }
  return { ok: true, path: resolved };
}
async function systemOpenExternal(appDir, target) {
  const raw = String(target || "").trim();
  if (!raw) throw new Error("url or path is required.");
  if (/^(https?:|mailto:)/i.test(raw)) {
    if (process.platform === "darwin") {
      await execFileAsync("/usr/bin/open", [raw]);
    }
    return { ok: true };
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    throw new Error(`Unsupported URL scheme: ${raw.split(":")[0]}`);
  }
  const resolved = resolveAppSystemPath(appDir, raw);
  if (!existsSync3(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  if (process.platform === "darwin") {
    await execFileAsync("/usr/bin/open", [resolved]);
  }
  return { ok: true };
}
function isPrivateOrReservedIp(ip) {
  const normalized = ip.trim().toLowerCase();
  const ver = isIP(normalized);
  if (ver === 4) {
    const parts = normalized.split(".").map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (ver === 6) {
    if (normalized === "::" || normalized === "::1") return true;
    if (normalized.startsWith("::ffff:")) {
      const mapped = normalized.slice(7);
      if (isIP(mapped) === 4) return isPrivateOrReservedIp(mapped);
    }
    if (/^(fc|fd)/i.test(normalized)) return true;
    if (/^fe[89ab]/i.test(normalized)) return true;
    if (/^ff/i.test(normalized)) return true;
    return false;
  }
  return true;
}
async function assertSafePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported protocol "${parsed.protocol}". Only http and https are allowed.`);
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!hostname || hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname.endsWith(".internal")) {
    throw new Error(`Blocked private/local hostname: "${hostname}"`);
  }
  if (isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error(`Blocked private/reserved IP address: "${hostname}"`);
    }
    return parsed;
  }
  const records = await lookup(hostname, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error(`DNS resolution failed for "${hostname}"`);
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error(`Blocked URL resolving to private/reserved IP (${rec.address})`);
    }
  }
  return parsed;
}
async function netFetchProxy(opts, parentSignal) {
  const method = String(opts.method || "GET").toUpperCase();
  if (!["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    throw new Error(`Unsupported HTTP method: "${method}"`);
  }
  const timeoutMs = typeof opts.timeoutMs === "number" && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0 ? Math.min(opts.timeoutMs, 6e4) : 3e4;
  const reqHeaders = {
    "User-Agent": "DSH-App-Center/0.5 (macOS)"
  };
  if (opts.headers && typeof opts.headers === "object") {
    for (const [k, v] of Object.entries(opts.headers)) {
      const lk = k.toLowerCase();
      if (lk === "host" || lk === "connection" || lk === "content-length") continue;
      if (typeof v === "string") reqHeaders[k] = v;
    }
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  const onParentAbort = () => ac.abort();
  parentSignal?.addEventListener("abort", onParentAbort, { once: true });
  try {
    let currentUrl = opts.url;
    let resp = null;
    for (let hop = 0; hop < 6; hop += 1) {
      const safeUrl = await assertSafePublicUrl(currentUrl);
      resp = await fetch(safeUrl.toString(), {
        method: hop === 0 ? method : "GET",
        headers: reqHeaders,
        body: hop === 0 && method !== "GET" && method !== "HEAD" ? opts.body : void 0,
        redirect: "manual",
        signal: ac.signal
      });
      if (resp.status >= 300 && resp.status < 400) {
        const loc = resp.headers.get("location");
        if (!loc) break;
        currentUrl = new URL(loc, safeUrl).toString();
        continue;
      }
      break;
    }
    if (!resp) {
      throw new Error("No response received.");
    }
    const contentLength = Number(resp.headers.get("content-length") ?? 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_NET_FETCH_BYTES) {
      throw new Error(`Remote response exceeds 50 MiB limit (${contentLength} bytes).`);
    }
    const chunks = [];
    let total = 0;
    if (resp.body) {
      const reader = resp.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          total += value.byteLength;
          if (total > MAX_NET_FETCH_BYTES) {
            await reader.cancel();
            throw new Error("Remote response exceeded 50 MiB limit while streaming.");
          }
          chunks.push(Buffer.from(value.buffer, value.byteOffset, value.byteLength));
        }
      }
    }
    const buf = Buffer.concat(chunks);
    const responseType = opts.responseType === "base64" ? "base64" : "text";
    const outHeaders = {};
    resp.headers.forEach((val, key) => {
      outHeaders[key] = val;
    });
    return {
      ok: resp.ok,
      status: resp.status,
      statusText: resp.statusText,
      url: resp.url || currentUrl,
      contentType: resp.headers.get("content-type") || "application/octet-stream",
      headers: outHeaders,
      body: responseType === "base64" ? buf.toString("base64") : buf.toString("utf8"),
      byteLength: buf.length
    };
  } finally {
    clearTimeout(timer);
    parentSignal?.removeEventListener("abort", onParentAbort);
  }
}

// src/host/deepseek-api.ts
var DEFAULT_DEEPSEEK_BASE_URL = "https://api.deepseek.com";
var DEFAULT_DEEPSEEK_API_KEY_ENV = "DEEPSEEK_API_KEY";
var DeepSeekApiError = class extends Error {
  status;
  code;
  upstreamStatus;
  constructor(status, code, message, upstreamStatus) {
    super(message);
    this.name = "DeepSeekApiError";
    this.status = status;
    this.code = code;
    this.upstreamStatus = upstreamStatus;
  }
};
function readLlmDeepSeekSettingsSnapshot(ctx) {
  const settings = getHostService(ctx, "settings");
  if (!settings) return null;
  try {
    if (typeof settings.get === "function") {
      const val = settings.get("llm-deepseek");
      if (val && typeof val === "object" && !Array.isArray(val)) {
        return val;
      }
    }
  } catch {
  }
  try {
    if (typeof settings.describe === "function") {
      const list = settings.describe({ redactSecrets: false });
      if (Array.isArray(list)) {
        const hit = list.find((d) => d && d.ns === "llm-deepseek");
        if (hit?.value && typeof hit.value === "object" && !Array.isArray(hit.value)) {
          return hit.value;
        }
      }
    }
  } catch {
  }
  return null;
}
function normalizeBaseUrl(raw) {
  if (typeof raw !== "string") return void 0;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return void 0;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return void 0;
    return trimmed;
  } catch {
    return void 0;
  }
}
async function resolveDeepSeekConfig(ctx) {
  const snapshot = readLlmDeepSeekSettingsSnapshot(ctx);
  const apiKeyEnv = typeof snapshot?.apiKeyEnv === "string" && snapshot.apiKeyEnv.trim() ? snapshot.apiKeyEnv.trim() : DEFAULT_DEEPSEEK_API_KEY_ENV;
  const baseURL = normalizeBaseUrl(snapshot?.baseURL) ?? normalizeBaseUrl(process.env.DEEPSEEK_BASE_URL) ?? DEFAULT_DEEPSEEK_BASE_URL;
  let apiKey;
  if (typeof snapshot?.apiKey === "string" && snapshot.apiKey.trim()) {
    apiKey = snapshot.apiKey.trim();
  }
  if (!apiKey) {
    const credentials = getHostService(ctx, "credentials");
    if (credentials) {
      try {
        if (typeof credentials.resolve === "function") {
          const resolved = await credentials.resolve(apiKeyEnv);
          if (typeof resolved?.value === "string" && resolved.value.trim()) {
            apiKey = resolved.value.trim();
          }
        } else if (typeof credentials.get === "function") {
          const got = await credentials.get(apiKeyEnv);
          if (typeof got === "string" && got.trim()) {
            apiKey = got.trim();
          } else if (got && typeof got === "object" && typeof got.value === "string" && got.value.trim()) {
            apiKey = got.value.trim();
          }
        }
      } catch {
      }
    }
  }
  if (!apiKey) {
    const fromEnv = process.env[apiKeyEnv] ?? process.env[DEFAULT_DEEPSEEK_API_KEY_ENV];
    if (typeof fromEnv === "string" && fromEnv.trim()) {
      apiKey = fromEnv.trim();
    }
  }
  return {
    ...apiKey ? { apiKey } : {},
    baseURL,
    apiKeyEnv
  };
}
function defaultFileNameForMime(mimeType) {
  const lower = mimeType.toLowerCase().split(";")[0].trim();
  const extMap = {
    "application/pdf": "pdf",
    "application/msword": "doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
    "application/vnd.ms-powerpoint": "ppt",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/bmp": "bmp",
    "image/tiff": "tiff"
  };
  const ext = extMap[lower] ?? "bin";
  return `document.${ext}`;
}
function decodeBase64Payload(raw) {
  const cleaned = raw.replace(/\s+/g, "");
  if (!cleaned || cleaned.length % 4 === 1 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) {
    throw new DeepSeekApiError(400, "INVALID_BASE64", "Invalid base64 file payload.");
  }
  const buf = Buffer.from(cleaned, "base64");
  if (buf.byteLength === 0) {
    throw new DeepSeekApiError(400, "EMPTY_FILE", "File payload is empty.");
  }
  if (buf.byteLength > MAX_SYSTEM_FILE_BYTES) {
    throw new DeepSeekApiError(
      400,
      "FILE_TOO_LARGE",
      `File exceeds 50 MiB limit (${buf.byteLength} bytes).`
    );
  }
  return buf;
}
function resolveOcrFileInput(appDir, body) {
  const explicitFileName = typeof body.fileName === "string" && body.fileName.trim() ? basename3(body.fileName.trim()) : void 0;
  const explicitMime = typeof body.mimeType === "string" && body.mimeType.trim() ? body.mimeType.trim().split(";")[0].trim() : void 0;
  if (typeof body.filePath === "string" && body.filePath.trim()) {
    let resolvedPath;
    try {
      resolvedPath = resolveAppSystemPath(appDir, body.filePath);
    } catch (err) {
      throw new DeepSeekApiError(
        403,
        "PATH_FORBIDDEN",
        err instanceof Error ? err.message : String(err)
      );
    }
    if (!existsSync4(resolvedPath)) {
      throw new DeepSeekApiError(400, "FILE_NOT_FOUND", `File not found: ${resolvedPath}`);
    }
    const st = statSync4(resolvedPath);
    if (!st.isFile()) {
      throw new DeepSeekApiError(400, "INVALID_FILE", `Not a regular file: ${resolvedPath}`);
    }
    if (st.size <= 0) {
      throw new DeepSeekApiError(400, "EMPTY_FILE", `File is empty: ${resolvedPath}`);
    }
    if (st.size > MAX_SYSTEM_FILE_BYTES) {
      throw new DeepSeekApiError(
        400,
        "FILE_TOO_LARGE",
        `File size (${st.size} bytes) exceeds 50 MiB limit.`
      );
    }
    const bytes = readFileSync3(resolvedPath);
    const mimeType = explicitMime || getMimeType(resolvedPath).split(";")[0].trim();
    const fileName = explicitFileName || basename3(resolvedPath);
    return { bytes, fileName, mimeType };
  }
  if (typeof body.dataUrl === "string" && body.dataUrl.trim()) {
    const match = /^data:([^;,]+)?;base64,([\s\S]+)$/i.exec(body.dataUrl.trim());
    if (!match) {
      throw new DeepSeekApiError(
        400,
        "INVALID_DATA_URL",
        "dataUrl must be a base64-encoded data URL (data:<mime>;base64,...)."
      );
    }
    const mimeType = explicitMime || match[1]?.trim() || "application/octet-stream";
    const bytes = decodeBase64Payload(match[2]);
    const fileName = explicitFileName || defaultFileNameForMime(mimeType);
    return { bytes, fileName, mimeType };
  }
  if (typeof body.base64 === "string" && body.base64.trim()) {
    const trimmed = body.base64.trim();
    if (/^data:/i.test(trimmed)) {
      return resolveOcrFileInput(appDir, {
        ...body,
        dataUrl: trimmed,
        base64: void 0
      });
    }
    const mimeType = explicitMime || "application/octet-stream";
    const bytes = decodeBase64Payload(trimmed);
    const fileName = explicitFileName || defaultFileNameForMime(mimeType);
    return { bytes, fileName, mimeType };
  }
  throw new DeepSeekApiError(
    400,
    "INVALID_INPUT",
    "OCR request requires one of filePath, dataUrl, or base64."
  );
}
function extractUpstreamErrorMessage(rawText, status, label) {
  const trimmed = rawText.trim();
  if (trimmed) {
    try {
      const parsed = JSON.parse(trimmed);
      const errField = parsed.error;
      if (typeof errField === "string" && errField.trim()) return errField.trim();
      if (errField && typeof errField === "object") {
        const msg = errField.message;
        if (typeof msg === "string" && msg.trim()) return msg.trim();
      }
      if (typeof parsed.message === "string" && parsed.message.trim()) return parsed.message.trim();
    } catch {
      return `${label} error (HTTP ${status}): ${trimmed.slice(0, 240)}`;
    }
  }
  return `${label} error (HTTP ${status})`;
}
function createCombinedTimeoutSignal(timeoutMs, parentSignal) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error(`Request timed out after ${timeoutMs}ms`)), timeoutMs);
  if (typeof timer.unref === "function") timer.unref();
  const onParentAbort = () => ac.abort(parentSignal?.reason);
  if (parentSignal) {
    if (parentSignal.aborted) {
      ac.abort(parentSignal.reason);
    } else {
      parentSignal.addEventListener("abort", onParentAbort, { once: true });
    }
  }
  return {
    signal: ac.signal,
    cleanup: () => {
      clearTimeout(timer);
      parentSignal?.removeEventListener("abort", onParentAbort);
    }
  };
}
var OCR_GROUNDING_DETECT_RE = /<[｜|]\/?(?:ref|box|det)[｜|]>/i;
var OCR_GROUNDING_LINE_START_RE = /^[ \t]*(?:<[｜|](?:ref|box|det)[｜|]>[\s\S]*?<[｜|]\/(?:ref|box|det)[｜|]>[ \t]*)+/gim;
var OCR_GROUNDING_INLINE_RE = /<[｜|](?:ref|box|det)[｜|]>[\s\S]*?<[｜|]\/(?:ref|box|det)[｜|]>/gi;
var OCR_GROUNDING_STRAY_RE = /<[｜|]\/?(?:ref|box|det)[｜|]>/gi;
function stripDeepSeekOcrGroundingTags(text) {
  const input = String(text ?? "");
  if (!input || !OCR_GROUNDING_DETECT_RE.test(input)) {
    return input;
  }
  return input.replace(/\r\n/g, "\n").replace(OCR_GROUNDING_LINE_START_RE, "").replace(OCR_GROUNDING_INLINE_RE, "").replace(OCR_GROUNDING_STRAY_RE, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
async function runDeepSeekOcr(ctx, appDir, body, options) {
  const rawPurpose = body.purpose ?? "rich_layout_recognition";
  if (rawPurpose !== "text_recognition" && rawPurpose !== "rich_layout_recognition") {
    throw new DeepSeekApiError(
      400,
      "INVALID_PURPOSE",
      `Invalid OCR purpose "${String(rawPurpose)}": expected "text_recognition" or "rich_layout_recognition".`
    );
  }
  const { bytes, fileName, mimeType } = resolveOcrFileInput(appDir, body);
  const config = await resolveDeepSeekConfig(ctx);
  if (!config.apiKey) {
    throw new DeepSeekApiError(
      503,
      "MISSING_CREDENTIAL",
      `DeepSeek API key (${config.apiKeyEnv}) is not configured in DSH credentials or environment.`
    );
  }
  const timeoutMs = typeof body.timeoutMs === "number" && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0 ? Math.min(3e5, Math.max(5e3, Math.floor(body.timeoutMs))) : 12e4;
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(bytes)], { type: mimeType }), fileName);
  form.append("purpose", rawPurpose);
  const fetchFn = options?.fetchImpl ?? globalThis.fetch;
  const { signal, cleanup } = createCombinedTimeoutSignal(timeoutMs, options?.signal);
  try {
    let resp;
    try {
      resp = await fetchFn(`${config.baseURL}/v1/tools/ocr`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          Accept: "application/json"
        },
        body: form,
        signal
      });
    } catch (err) {
      throw new DeepSeekApiError(
        502,
        "UPSTREAM_TRANSPORT",
        `DeepSeek OCR request failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    const rawText = await resp.text();
    if (!resp.ok) {
      throw new DeepSeekApiError(
        502,
        "UPSTREAM_ERROR",
        extractUpstreamErrorMessage(rawText, resp.status, "DeepSeek OCR"),
        resp.status
      );
    }
    const trimmed = rawText.trim();
    if (!trimmed) {
      throw new DeepSeekApiError(502, "UPSTREAM_EMPTY", "DeepSeek OCR returned an empty response body.");
    }
    let parsed;
    try {
      const jsonVal = JSON.parse(trimmed);
      if (!jsonVal || typeof jsonVal !== "object" || Array.isArray(jsonVal)) {
        throw new Error("Expected JSON object");
      }
      parsed = jsonVal;
    } catch (err) {
      throw new DeepSeekApiError(
        502,
        "UPSTREAM_INVALID_JSON",
        `DeepSeek OCR returned invalid JSON: ${err instanceof Error ? err.message : String(err)}`
      );
    }
    const rawPages = Array.isArray(parsed.pages) ? parsed.pages : [];
    const pages = rawPages.map((p, idx) => {
      const rec = p && typeof p === "object" ? p : {};
      const finishReason = typeof rec.finish_reason === "string" ? rec.finish_reason : typeof rec.finishReason === "string" ? rec.finishReason : "stop";
      const rawPageText = typeof rec.text === "string" ? rec.text : "";
      const cleanPageText = stripDeepSeekOcrGroundingTags(rawPageText);
      const hadGroundingTags = cleanPageText !== rawPageText;
      return {
        index: typeof rec.index === "number" && Number.isFinite(rec.index) ? rec.index : idx,
        text: cleanPageText,
        ...hadGroundingTags ? { rawText: rawPageText } : {},
        finishReason
      };
    });
    const pageCount = typeof parsed.page_count === "number" && Number.isFinite(parsed.page_count) ? parsed.page_count : typeof parsed.pageCount === "number" && Number.isFinite(parsed.pageCount) ? parsed.pageCount : pages.length;
    const fullText = pages.map((p) => p.text).filter((t) => t.length > 0).join("\n\n");
    const usage = parsed.usage && typeof parsed.usage === "object" && !Array.isArray(parsed.usage) ? parsed.usage : void 0;
    const purposeOut = parsed.purpose === "text_recognition" || parsed.purpose === "rich_layout_recognition" ? parsed.purpose : rawPurpose;
    return {
      ok: true,
      id: typeof parsed.id === "string" && parsed.id ? parsed.id : "",
      purpose: purposeOut,
      pageCount,
      pages,
      fullText,
      ...usage ? { usage } : {}
    };
  } finally {
    cleanup();
  }
}
function normalizeSearchItems(rawList, maxResults) {
  const out = [];
  for (const raw of rawList) {
    if (out.length >= maxResults) break;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const rec = raw;
    const imageObj = rec.image && typeof rec.image === "object" && !Array.isArray(rec.image) ? rec.image : void 0;
    const imageUrlCandidate = typeof rec.imageUrl === "string" && rec.imageUrl.trim() || typeof rec.image_url === "string" && rec.image_url.trim() || typeof imageObj?.url === "string" && imageObj.url.trim() || typeof rec.thumbnail_url === "string" && rec.thumbnail_url.trim() || typeof rec.thumbnailUrl === "string" && rec.thumbnailUrl.trim() || void 0;
    const urlCandidate = typeof rec.url === "string" && rec.url.trim() || typeof rec.link === "string" && rec.link.trim() || typeof rec.page_url === "string" && rec.page_url.trim() || typeof rec.source_url === "string" && rec.source_url.trim() || imageUrlCandidate || "";
    if (!urlCandidate) continue;
    const titleCandidate = typeof rec.title === "string" && rec.title.trim() || typeof rec.name === "string" && rec.name.trim() || typeof imageObj?.alt === "string" && imageObj.alt.trim() || void 0;
    const snippetCandidate = typeof rec.snippet === "string" && rec.snippet.trim() || typeof rec.summary === "string" && rec.summary.trim() || typeof rec.description === "string" && rec.description.trim() || typeof rec.content === "string" && rec.content.trim() || void 0;
    const publishedCandidate = typeof rec.publishedAt === "string" && rec.publishedAt.trim() || typeof rec.published_at === "string" && rec.published_at.trim() || typeof rec.date === "string" && rec.date.trim() || typeof rec.page_age === "string" && rec.page_age.trim() || void 0;
    out.push({
      ...titleCandidate ? { title: titleCandidate } : {},
      url: urlCandidate,
      ...snippetCandidate ? { snippet: snippetCandidate } : {},
      ...imageUrlCandidate ? { imageUrl: imageUrlCandidate } : {},
      ...publishedCandidate ? { publishedAt: publishedCandidate } : {}
    });
  }
  return out;
}
async function runDeepSeekSearch(ctx, body, options) {
  const mode = body.mode ?? "text";
  if (mode !== "text" && mode !== "text_to_image" && mode !== "image_to_image") {
    throw new DeepSeekApiError(
      400,
      "INVALID_MODE",
      `Invalid search mode "${String(mode)}": expected "text", "text_to_image", or "image_to_image".`
    );
  }
  const query = typeof body.query === "string" ? body.query.trim() : "";
  const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";
  if (mode === "image_to_image") {
    if (!imageUrl && !query) {
      throw new DeepSeekApiError(
        400,
        "INVALID_QUERY",
        "image_to_image search requires a non-empty imageUrl."
      );
    }
  } else if (!query) {
    throw new DeepSeekApiError(400, "INVALID_QUERY", "query must be a non-empty string.");
  }
  const maxResults = typeof body.maxResults === "number" && Number.isFinite(body.maxResults) && body.maxResults > 0 ? Math.min(50, Math.max(1, Math.floor(body.maxResults))) : 10;
  const timeoutMs = typeof body.timeoutMs === "number" && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0 ? Math.min(12e4, Math.max(3e3, Math.floor(body.timeoutMs))) : 3e4;
  const config = await resolveDeepSeekConfig(ctx);
  const fetchFn = options?.fetchImpl ?? globalThis.fetch;
  const { signal, cleanup } = createCombinedTimeoutSignal(timeoutMs, options?.signal);
  const tryWebFallback = async () => {
    if (mode !== "text" || !query) return null;
    const web = getHostService(ctx, "web");
    if (typeof web?.search !== "function") return null;
    try {
      const webRes = await web.search({ query, maxResults }, signal);
      const sources = Array.isArray(webRes?.sources) ? webRes.sources : [];
      const results = normalizeSearchItems(sources, maxResults);
      return {
        ok: true,
        mode,
        query,
        results,
        provider: "dsh-web"
      };
    } catch {
      return null;
    }
  };
  try {
    if (!config.apiKey) {
      const fallback = await tryWebFallback();
      if (fallback) return fallback;
      throw new DeepSeekApiError(
        503,
        "MISSING_CREDENTIAL",
        `DeepSeek API key (${config.apiKeyEnv}) is not configured and ctx.web.search fallback is unavailable.`
      );
    }
    const requestPayload = {
      type: mode,
      count: maxResults,
      ...query ? { query } : {},
      ...imageUrl ? { image_url: imageUrl } : {},
      ...body.needContent === true ? { need_content: true } : {}
    };
    let resp = null;
    let transportError = null;
    try {
      resp = await fetchFn(`${config.baseURL}/v1/tools/search`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(requestPayload),
        signal
      });
    } catch (err) {
      transportError = err instanceof Error ? err : new Error(String(err));
    }
    if (transportError || !resp) {
      const fallback = await tryWebFallback();
      if (fallback) return fallback;
      throw new DeepSeekApiError(
        502,
        "UPSTREAM_TRANSPORT",
        `DeepSeek Search request failed: ${transportError?.message ?? "no response"}`
      );
    }
    const rawText = await resp.text();
    if (!resp.ok) {
      if (mode === "text" && (resp.status === 404 || resp.status === 405 || resp.status === 501 || resp.status === 503)) {
        const fallback = await tryWebFallback();
        if (fallback) return fallback;
      }
      throw new DeepSeekApiError(
        502,
        "UPSTREAM_ERROR",
        extractUpstreamErrorMessage(rawText, resp.status, "DeepSeek Search"),
        resp.status
      );
    }
    const trimmed = rawText.trim();
    let parsed = {};
    if (trimmed) {
      try {
        const val = JSON.parse(trimmed);
        if (Array.isArray(val)) {
          parsed = { results: val };
        } else if (val && typeof val === "object") {
          parsed = val;
        }
      } catch (err) {
        if (mode === "text") {
          const fallback = await tryWebFallback();
          if (fallback) return fallback;
        }
        throw new DeepSeekApiError(
          502,
          "UPSTREAM_INVALID_JSON",
          `DeepSeek Search returned invalid JSON: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }
    const rawList = Array.isArray(parsed.results) ? parsed.results : Array.isArray(parsed.items) ? parsed.items : Array.isArray(parsed.sources) ? parsed.sources : Array.isArray(parsed.data) ? parsed.data : [];
    return {
      ok: true,
      mode,
      query,
      results: normalizeSearchItems(rawList, maxResults),
      provider: "deepseek-tools-search"
    };
  } finally {
    cleanup();
  }
}

// src/host/live-activity.ts
import { basename as basename4 } from "node:path";
var MAX_TRACKED_SESSIONS = 64;
var MAX_RECENT_ACTIONS = 4;
var MAX_DETAIL_LEN = 60;
var MAX_LIVE_STREAM_CHARS = 24e3;
function sanitizeShort(input, maxLen = MAX_DETAIL_LEN) {
  if (typeof input !== "string") return void 0;
  const collapsed = input.replace(/[\r\n\t\x00-\x1f]+/g, " ").replace(/\s+/g, " ").trim();
  if (!collapsed) return void 0;
  return collapsed.length > maxLen ? `${collapsed.slice(0, maxLen - 1)}\u2026` : collapsed;
}
function safeBaseName(pathVal) {
  if (typeof pathVal !== "string" || !pathVal.trim()) return void 0;
  const base = basename4(pathVal.trim());
  return sanitizeShort(base, 48);
}
function safeCommandSummary(cmdVal) {
  if (typeof cmdVal !== "string") return void 0;
  const firstLine = cmdVal.trim().split(/[\r\n;&|]+/)[0]?.trim();
  if (!firstLine) return void 0;
  const tokens = firstLine.split(/\s+/).filter((t) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(t));
  if (tokens.length === 0) return void 0;
  const head = tokens[0];
  const second = tokens[1] && !tokens[1].startsWith("-") ? tokens[1] : void 0;
  return sanitizeShort(second ? `${head} ${second}` : head, 44);
}
function safeUrlHostOrQuery(args) {
  const query = args.query ?? args.q ?? args.search;
  if (typeof query === "string" && query.trim()) {
    return sanitizeShort(query, 48);
  }
  const urlVal = args.url ?? args.uri;
  if (typeof urlVal === "string" && urlVal.trim()) {
    try {
      const parsed = new URL(urlVal.trim());
      return sanitizeShort(parsed.hostname, 48);
    } catch {
      return sanitizeShort(urlVal, 40);
    }
  }
  return void 0;
}
function parseToolArgs(raw) {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === "string" && raw.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
    }
  }
  return {};
}
function extractSanitizedToolDetail(toolName, rawArgs) {
  const name2 = toolName.toLowerCase();
  const args = parseToolArgs(rawArgs);
  if (name2.includes("write") || name2.includes("edit") || name2.includes("read") || name2.includes("fs") || name2.includes("file") || name2.includes("glob") || name2.includes("grep") || name2.includes("patch")) {
    return safeBaseName(args.path ?? args.file_path ?? args.filePath ?? args.target ?? args.filename) ?? sanitizeShort(args.pattern ?? args.query, 44);
  }
  if (name2.includes("bash") || name2.includes("shell") || name2.includes("pwsh") || name2.includes("exec")) {
    return safeCommandSummary(args.command ?? args.cmd ?? args.script);
  }
  if (name2.includes("web") || name2.includes("fetch") || name2.includes("search")) {
    return safeUrlHostOrQuery(args);
  }
  if (name2.includes("subagent")) {
    return sanitizeShort(args.description ?? args.name ?? args.role ?? args.title, 48);
  }
  if (name2 === "run_code") {
    return sanitizeShort(args.description ?? args.label, 48);
  }
  return sanitizeShort(args.title ?? args.description ?? args.name, 44);
}
var LiveActivityTracker = class {
  sessions = /* @__PURE__ */ new Map();
  attach(ctx) {
    const disposers = [];
    if (typeof ctx.on === "function") {
      const offEvent = ctx.on(
        "session/event",
        (session, event) => {
          const sid = this.extractSessionId(session, event);
          if (sid && event && typeof event === "object") {
            this.handleSessionEvent(sid, event);
          }
        },
        { global: true }
      );
      if (typeof offEvent === "function") disposers.push(offEvent);
      const offStream = ctx.on(
        "agent/assistant-stream",
        (payload) => {
          if (!payload || typeof payload !== "object") return;
          const rec = payload;
          const agent = rec.agent;
          const sid = this.extractSessionId(agent?.session ?? rec.session, rec);
          const frame = rec.frame && typeof rec.frame === "object" ? rec.frame : rec;
          if (sid) {
            this.handleAssistantStream(sid, frame);
          }
        },
        { global: true }
      );
      if (typeof offStream === "function") disposers.push(offStream);
    }
    return () => {
      for (const off of disposers.splice(0)) {
        try {
          off();
        } catch {
        }
      }
      this.sessions.clear();
    };
  }
  extractSessionId(session, fallback) {
    if (session && typeof session === "object") {
      const s = session;
      if (typeof s.id === "string" && s.id) return s.id;
      if (typeof s.sessionId === "string" && s.sessionId) return s.sessionId;
    }
    if (fallback && typeof fallback === "object") {
      const f = fallback;
      if (typeof f.sessionId === "string" && f.sessionId) return f.sessionId;
    }
    return null;
  }
  getOrCreate(sessionId, now) {
    const existing = this.sessions.get(sessionId);
    if (existing) return existing;
    if (this.sessions.size >= MAX_TRACKED_SESSIONS) {
      let oldestKey = null;
      let oldestTs = Infinity;
      for (const [key, val] of this.sessions.entries()) {
        if (val.lastActivityAt < oldestTs) {
          oldestTs = val.lastActivityAt;
          oldestKey = key;
        }
      }
      if (oldestKey) this.sessions.delete(oldestKey);
    }
    const created = {
      startedAt: now,
      lastActivityAt: now,
      phase: "thinking",
      activeTools: 0,
      activeToolStack: [],
      trackedSubagents: 0,
      recentActions: [],
      liveReasoning: "",
      liveText: "",
      liveStreamSeq: 0
    };
    this.sessions.set(sessionId, created);
    return created;
  }
  resetLiveStreamBuffer(state) {
    state.liveReasoning = "";
    state.liveText = "";
    state.liveReasoningStartedAt = void 0;
  }
  appendCapped(current, delta) {
    if (!delta) return current;
    if (current.length >= MAX_LIVE_STREAM_CHARS) return current;
    const remaining = MAX_LIVE_STREAM_CHARS - current.length;
    return current + (delta.length > remaining ? delta.slice(0, remaining) : delta);
  }
  extractStreamDelta(frame) {
    const rawChunk = frame.chunk !== void 0 ? frame.chunk : frame;
    if (typeof rawChunk === "string") return { reasoning: "", text: rawChunk };
    if (!rawChunk || typeof rawChunk !== "object") return { reasoning: "", text: "" };
    const rec = rawChunk;
    const cType = typeof rec.type === "string" ? rec.type.toLowerCase() : "";
    const cKind = typeof rec.kind === "string" ? rec.kind.toLowerCase() : "";
    const isReasoning = cType === "reasoning-delta" || cType === "thinking-delta" || cType === "reasoning" || cType === "thinking" || cKind === "reasoning" || cKind === "thinking";
    if (isReasoning) {
      const val = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : typeof rec.thinking === "string" ? rec.thinking : typeof rec.reasoning === "string" ? rec.reasoning : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
      return { reasoning: val, text: "" };
    }
    if ((typeof rec.reasoning === "string" || typeof rec.thinking === "string") && typeof rec.delta !== "string" && typeof rec.text !== "string") {
      return {
        reasoning: typeof rec.reasoning === "string" ? rec.reasoning : String(rec.thinking),
        text: ""
      };
    }
    if (cType === "text-delta" || cType === "output_text.delta" || cType === "text" || cType === "chunk" || !cType) {
      const val = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
      return { reasoning: "", text: val };
    }
    return { reasoning: "", text: "" };
  }
  pushRecentAction(state, label) {
    const clean = sanitizeShort(label, MAX_DETAIL_LEN);
    if (!clean) return;
    if (state.recentActions[state.recentActions.length - 1] === clean) return;
    state.recentActions.push(clean);
    if (state.recentActions.length > MAX_RECENT_ACTIONS) {
      state.recentActions.splice(0, state.recentActions.length - MAX_RECENT_ACTIONS);
    }
  }
  handleAssistantStream(sessionId, frame, now = Date.now()) {
    const st = this.getOrCreate(sessionId, now);
    st.lastActivityAt = now;
    if (st.phase === "idle") {
      st.startedAt = now;
      st.phase = "thinking";
    } else if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
      st.phase = "thinking";
    }
    if (frame.type === "start") {
      this.resetLiveStreamBuffer(st);
      st.liveStreamSeq += 1;
      if (st.activeTools === 0) {
        st.toolName = void 0;
        st.detail = void 0;
      }
      return;
    }
    const { reasoning, text } = this.extractStreamDelta(frame);
    if (reasoning) {
      if (st.liveReasoningStartedAt === void 0) {
        st.liveReasoningStartedAt = now;
      }
      st.liveReasoning = this.appendCapped(st.liveReasoning, reasoning);
    }
    if (text) {
      st.liveText = this.appendCapped(st.liveText, text);
    }
  }
  handleSessionEvent(sessionId, event, now = Date.now()) {
    const evType = typeof event.type === "string" ? event.type : "";
    if (!evType) return;
    const st = this.getOrCreate(sessionId, now);
    st.lastActivityAt = now;
    const data = event.data && typeof event.data === "object" ? event.data : event;
    switch (evType) {
      case "turn/start":
      case "turn/started": {
        if (st.phase === "idle") {
          st.startedAt = now;
        }
        st.phase = "thinking";
        st.activeTools = 0;
        st.activeToolStack = [];
        st.toolName = void 0;
        st.detail = void 0;
        this.resetLiveStreamBuffer(st);
        st.liveStreamSeq += 1;
        break;
      }
      case "turn/end":
      case "turn/ended":
      case "turn/completed": {
        st.phase = "idle";
        st.activeTools = 0;
        st.activeToolStack = [];
        st.trackedSubagents = 0;
        st.toolName = void 0;
        st.detail = void 0;
        this.resetLiveStreamBuffer(st);
        break;
      }
      case "step/start":
      case "step/started":
      case "assistant/attempt": {
        if (st.phase === "idle") st.startedAt = now;
        this.resetLiveStreamBuffer(st);
        st.liveStreamSeq += 1;
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
        }
        break;
      }
      case "tool/call":
      case "tool/ptc-dispatch-start": {
        if (st.phase === "idle") st.startedAt = now;
        const rawToolName = data.name ?? data.toolName ?? data.tool ?? event.name ?? event.toolName ?? "tool";
        const toolName = sanitizeShort(String(rawToolName), 40) ?? "tool";
        const rawArgs = data.args ?? data.arguments ?? data.input ?? data.params ?? event.args;
        const detail = extractSanitizedToolDetail(toolName, rawArgs);
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId;
        const callId = typeof rawCallId === "string" && rawCallId.trim() ? rawCallId.trim() : void 0;
        st.activeTools += 1;
        st.activeToolStack.push({ callId, toolName, detail });
        st.toolName = toolName;
        st.detail = detail;
        st.phase = toolName.toLowerCase().includes("subagent") ? "subagent" : "tool";
        this.pushRecentAction(st, detail ? `${toolName} \xB7 ${detail}` : toolName);
        break;
      }
      case "tool/result":
      case "tool/ptc-dispatch": {
        st.activeTools = Math.max(0, st.activeTools - 1);
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId;
        const callId = typeof rawCallId === "string" && rawCallId.trim() ? rawCallId.trim() : void 0;
        const rawToolName = data.name ?? data.toolName ?? event.name ?? event.toolName;
        const toolName = typeof rawToolName === "string" ? sanitizeShort(rawToolName, 40) : void 0;
        if (st.activeToolStack.length > 0) {
          let popIdx = -1;
          if (callId) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].callId === callId) {
                popIdx = i;
                break;
              }
            }
          }
          if (popIdx === -1 && toolName) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].toolName === toolName) {
                popIdx = i;
                break;
              }
            }
          }
          if (popIdx === -1) popIdx = st.activeToolStack.length - 1;
          st.activeToolStack.splice(popIdx, 1);
        }
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
          st.toolName = void 0;
          st.detail = void 0;
        } else if (st.activeToolStack.length > 0 && st.phase !== "approval" && st.phase !== "question") {
          const top = st.activeToolStack[st.activeToolStack.length - 1];
          st.toolName = top.toolName;
          st.detail = top.detail;
          st.phase = top.toolName.toLowerCase().includes("subagent") ? "subagent" : "tool";
        }
        break;
      }
      case "subagent/start": {
        if (st.phase === "idle") st.startedAt = now;
        st.trackedSubagents += 1;
        const subName = sanitizeShort(data.name ?? data.description ?? data.role, 40);
        if (st.activeTools === 0) {
          st.phase = "subagent";
          st.toolName = "subagent";
          st.detail = subName;
        }
        this.pushRecentAction(st, subName ? `subagent \xB7 ${subName}` : "subagent");
        break;
      }
      case "subagent/end": {
        st.trackedSubagents = Math.max(0, st.trackedSubagents - 1);
        if (st.trackedSubagents === 0 && st.activeTools === 0 && st.phase === "subagent") {
          st.phase = "thinking";
          st.toolName = void 0;
          st.detail = void 0;
        }
        break;
      }
      case "approval/asked": {
        if (st.phase === "idle") st.startedAt = now;
        const rawToolName = data.toolName ?? data.name ?? event.toolName;
        const toolName = typeof rawToolName === "string" ? sanitizeShort(rawToolName, 40) : void 0;
        const reason = sanitizeShort(data.reason ?? event.reason, MAX_DETAIL_LEN);
        st.phase = "approval";
        st.toolName = toolName;
        st.detail = reason;
        this.pushRecentAction(st, toolName ? `approval \xB7 ${toolName}` : "approval");
        break;
      }
      case "approval/decided": {
        if (st.phase === "approval") {
          st.phase = st.activeTools > 0 ? "tool" : st.trackedSubagents > 0 ? "subagent" : "thinking";
          if (st.activeTools === 0) {
            st.toolName = void 0;
            st.detail = void 0;
          }
        }
        break;
      }
      case "assistant/message": {
        this.resetLiveStreamBuffer(st);
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question" && st.phase !== "idle") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
        }
        break;
      }
      default:
        break;
    }
  }
  get(sessionId) {
    return this.sessions.get(sessionId);
  }
  getLiveStreamMessage(sessionId, now = Date.now()) {
    const entry = this.sessions.get(sessionId);
    if (!entry) return null;
    const reasoning = entry.liveReasoning.trim();
    const text = entry.liveText;
    if (!reasoning && !text.trim()) return null;
    const reasoningDurationMs = reasoning && entry.liveReasoningStartedAt !== void 0 && now >= entry.liveReasoningStartedAt ? Math.round(now - entry.liveReasoningStartedAt) : void 0;
    return {
      id: `live-stream-${sessionId}-${entry.liveStreamSeq}`,
      role: "assistant",
      text,
      ...reasoning ? { reasoning } : {},
      ...reasoningDurationMs !== void 0 ? { reasoningDurationMs } : {},
      streaming: true
    };
  }
  snapshot(sessionId, opts) {
    const entry = this.sessions.get(sessionId);
    const now = opts.now ?? Date.now();
    const pendingInput = opts.pendingInput ?? [];
    const activeSubagents = Math.max(opts.activeSubagents, entry?.trackedSubagents ?? 0);
    let phase;
    if (pendingInput.includes("approval")) {
      phase = "approval";
    } else if (pendingInput.includes("question")) {
      phase = "question";
    } else if (!opts.running) {
      phase = "idle";
    } else if (activeSubagents > 0 && entry?.phase !== "tool") {
      phase = "subagent";
    } else if (entry && entry.phase !== "idle") {
      phase = entry.phase;
    } else {
      phase = "thinking";
    }
    const elapsedMs = opts.running && entry?.startedAt ? Math.max(0, now - entry.startedAt) : void 0;
    return {
      phase,
      toolName: phase === "idle" ? void 0 : entry?.toolName,
      detail: phase === "idle" ? void 0 : entry?.detail,
      activeSubagents,
      elapsedMs,
      lastActivityAt: entry?.lastActivityAt,
      recentActions: entry?.recentActions.length ? [...entry.recentActions] : void 0
    };
  }
};
function appendLiveStreamDraft(messages, draft) {
  if (!draft) return messages;
  const last = messages[messages.length - 1];
  if (last && last.role === "assistant") {
    const sameText = Boolean(draft.text.trim()) && last.text.trim() === draft.text.trim();
    const sameReasoning = Boolean(draft.reasoning?.trim()) && (last.reasoning?.trim() ?? "") === (draft.reasoning?.trim() ?? "");
    if (sameText || sameReasoning && !draft.text.trim()) {
      return messages;
    }
  }
  return [...messages, draft];
}

// src/host/helper-manager.ts
import { spawn as spawn2, spawnSync as spawnSync2 } from "node:child_process";
import { createHash as createHash2, randomBytes, timingSafeEqual } from "node:crypto";
import {
  chmodSync as chmodSync2,
  copyFileSync as copyFileSync2,
  existsSync as existsSync5,
  mkdirSync as mkdirSync3,
  readFileSync as readFileSync4,
  rmSync as rmSync3,
  writeFileSync as writeFileSync3
} from "node:fs";
import { dirname as dirname2, join as join4, resolve as resolve4 } from "node:path";
var HELPER_BUNDLE_ID = "com.deepseek.dsh.app-center.helper";
var HELPER_APP_NAME = "DSH App Center Helper.app";
var HELPER_EXECUTABLE_NAME = "dsh-app-helper";
function buildHelperInfoPlist() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    "<dict>",
    "  <key>CFBundleDevelopmentRegion</key>",
    "  <string>zh_CN</string>",
    "  <key>CFBundleDisplayName</key>",
    "  <string>DSH App Center Helper</string>",
    "  <key>CFBundleExecutable</key>",
    `  <string>${HELPER_EXECUTABLE_NAME}</string>`,
    "  <key>CFBundleIdentifier</key>",
    `  <string>${HELPER_BUNDLE_ID}</string>`,
    "  <key>CFBundleInfoDictionaryVersion</key>",
    "  <string>6.0</string>",
    "  <key>CFBundleName</key>",
    "  <string>DSH App Center Helper</string>",
    "  <key>CFBundlePackageType</key>",
    "  <string>APPL</string>",
    "  <key>CFBundleShortVersionString</key>",
    "  <string>1.0.0</string>",
    "  <key>CFBundleVersion</key>",
    "  <string>1</string>",
    "  <key>LSMinimumSystemVersion</key>",
    "  <string>13.0</string>",
    "  <key>LSUIElement</key>",
    "  <true/>",
    "  <key>NSHighResolutionCapable</key>",
    "  <true/>",
    "  <key>NSMicrophoneUsageDescription</key>",
    "  <string>DeepSeek Harness APP \u4E2D\u5FC3\u901A\u8FC7\u5E38\u9A7B\u52A9\u624B\u7EDF\u4E00\u91C7\u96C6\u8BED\u97F3\u8F93\u5165\uFF0C\u6388\u6743\u4E00\u6B21\u5373\u53EF\u4F9B\u6240\u6709 APP \u4F7F\u7528\u3002</string>",
    "</dict>",
    "</plist>",
    ""
  ].join("\n");
}
function normalizeCaptureRegion(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const obj = raw;
  const x = typeof obj.x === "number" && Number.isFinite(obj.x) ? obj.x : void 0;
  const y = typeof obj.y === "number" && Number.isFinite(obj.y) ? obj.y : void 0;
  const width = typeof obj.width === "number" && Number.isFinite(obj.width) && obj.width > 0 ? obj.width : void 0;
  const height = typeof obj.height === "number" && Number.isFinite(obj.height) && obj.height > 0 ? obj.height : void 0;
  if (x === void 0 || y === void 0 || width === void 0 || height === void 0) {
    return void 0;
  }
  const region = { x, y, width, height };
  if (typeof obj.scaleFactor === "number" && Number.isFinite(obj.scaleFactor) && obj.scaleFactor > 0) {
    region.scaleFactor = obj.scaleFactor;
  }
  if (typeof obj.screenX === "number" && Number.isFinite(obj.screenX)) {
    region.screenX = obj.screenX;
  }
  if (typeof obj.screenY === "number" && Number.isFinite(obj.screenY)) {
    region.screenY = obj.screenY;
  }
  if (typeof obj.screenWidth === "number" && Number.isFinite(obj.screenWidth) && obj.screenWidth > 0) {
    region.screenWidth = obj.screenWidth;
  }
  if (typeof obj.screenHeight === "number" && Number.isFinite(obj.screenHeight) && obj.screenHeight > 0) {
    region.screenHeight = obj.screenHeight;
  }
  return region;
}
function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 1) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
var HelperManager = class {
  dataDir;
  pluginRoot;
  helperDir;
  bundlePath;
  runtimeFilePath;
  tokenFilePath;
  helperBinaryPath;
  skipCodesign;
  disabled;
  fetchImpl;
  mockControlBaseUrl;
  mockToken;
  bridgeUrl = "";
  child = null;
  lastConflicts = [];
  ensureInFlight = null;
  disposed = false;
  disposeController = new AbortController();
  constructor(options) {
    this.dataDir = resolve4(options.dataDir);
    this.pluginRoot = resolve4(options.pluginRoot);
    this.helperDir = join4(this.dataDir, "helper");
    this.bundlePath = join4(this.helperDir, HELPER_APP_NAME);
    this.runtimeFilePath = join4(this.dataDir, "helper-runtime.json");
    this.tokenFilePath = join4(this.dataDir, "helper-token");
    this.helperBinaryPath = resolve4(
      options.helperBinaryPath ?? join4(this.pluginRoot, "native", "bin", HELPER_EXECUTABLE_NAME)
    );
    this.skipCodesign = options.skipCodesign === true;
    this.disabled = options.disabled ?? ((process.env.DSH_APP_CENTER_DISABLE_HELPER === "1" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1") && process.env.DSH_APP_CENTER_ENABLE_HELPER !== "1" && !options.mockControlBaseUrl);
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch.bind(globalThis);
    this.mockControlBaseUrl = options.mockControlBaseUrl?.replace(/\/+$/, "");
    this.mockToken = options.mockToken;
  }
  setBridgeUrl(url) {
    this.bridgeUrl = url.replace(/\/+$/, "");
  }
  getHelperToken() {
    if (this.mockToken) return this.mockToken;
    if (existsSync5(this.tokenFilePath)) {
      try {
        const existing = readFileSync4(this.tokenFilePath, "utf8").trim();
        if (existing.length >= 24) return existing;
      } catch {
      }
    }
    const token = randomBytes(32).toString("base64url");
    mkdirSync3(dirname2(this.tokenFilePath), { recursive: true });
    writeFileSync3(this.tokenFilePath, token + "\n", { encoding: "utf8", mode: 384 });
    try {
      chmodSync2(this.tokenFilePath, 384);
    } catch {
    }
    return token;
  }
  verifyHelperToken(candidate) {
    if (typeof candidate !== "string" || !candidate) return false;
    const expected = this.getHelperToken();
    const a = Buffer.from(expected, "utf8");
    const b = Buffer.from(candidate, "utf8");
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  }
  getLastHotkeyConflicts() {
    return [...this.lastConflicts];
  }
  getExpectedBinarySha() {
    const shaFile = `${this.helperBinaryPath}.sha256`;
    if (existsSync5(shaFile)) {
      try {
        const recorded = readFileSync4(shaFile, "utf8").trim();
        if (recorded) return recorded;
      } catch {
      }
    }
    if (!existsSync5(this.helperBinaryPath)) return null;
    try {
      return createHash2("sha256").update(readFileSync4(this.helperBinaryPath)).digest("hex");
    } catch {
      return null;
    }
  }
  getInstalledBinarySha() {
    const shaPath = join4(this.bundlePath, "Contents", "Resources", "binary.sha256");
    if (!existsSync5(shaPath)) return null;
    try {
      return readFileSync4(shaPath, "utf8").trim() || null;
    } catch {
      return null;
    }
  }
  isInstalled() {
    if (this.mockControlBaseUrl) return true;
    return existsSync5(
      join4(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME)
    );
  }
  /**
   * Installs or updates `DSH App Center Helper.app` ONLY when missing or when
   * `dsh-app-helper` SHA-256 changes. Never re-signs an up-to-date Helper bundle.
   */
  ensureInstalled(options) {
    if (this.mockControlBaseUrl) {
      return { installed: true, updated: false, binarySha: "mock-sha" };
    }
    if (process.platform !== "darwin") {
      return { installed: false, updated: false, error: "Helper App is macOS-only." };
    }
    if (!existsSync5(this.helperBinaryPath)) {
      return {
        installed: false,
        updated: false,
        error: `Helper binary not found at ${this.helperBinaryPath}. Run ./native/build.sh first.`
      };
    }
    const expectedSha = this.getExpectedBinarySha() ?? "";
    const installedSha = this.getInstalledBinarySha();
    const execPath = join4(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME);
    if (!options?.force && existsSync5(execPath) && installedSha && installedSha === expectedSha) {
      return { installed: true, updated: false, binarySha: installedSha };
    }
    this.stopLocalProcess();
    mkdirSync3(this.helperDir, { recursive: true });
    if (existsSync5(this.bundlePath)) {
      rmSync3(this.bundlePath, { recursive: true, force: true });
    }
    const contentsDir = join4(this.bundlePath, "Contents");
    const macosDir = join4(contentsDir, "MacOS");
    const resourcesDir = join4(contentsDir, "Resources");
    mkdirSync3(macosDir, { recursive: true });
    mkdirSync3(resourcesDir, { recursive: true });
    copyFileSync2(this.helperBinaryPath, execPath);
    chmodSync2(execPath, 493);
    writeFileSync3(join4(contentsDir, "Info.plist"), buildHelperInfoPlist(), "utf8");
    writeFileSync3(join4(resourcesDir, "binary.sha256"), expectedSha + "\n", "utf8");
    if (!this.skipCodesign && process.platform === "darwin") {
      const sign = spawnSync2(
        "/usr/bin/codesign",
        ["--force", "--deep", "--sign", "-", this.bundlePath],
        { encoding: "utf8", timeout: 3e4 }
      );
      if (sign.status !== 0) {
        return {
          installed: false,
          updated: false,
          error: `codesign failed for Helper App: ${(sign.stderr || sign.stdout || "unknown").trim()}`
        };
      }
    }
    return { installed: true, updated: true, binarySha: expectedSha };
  }
  readRuntimeFile() {
    if (!existsSync5(this.runtimeFilePath)) return null;
    try {
      const raw = JSON.parse(readFileSync4(this.runtimeFilePath, "utf8"));
      if (typeof raw.pid === "number" && typeof raw.port === "number" && raw.port > 0 && typeof raw.token === "string" && raw.token.length > 0) {
        return raw;
      }
      return null;
    } catch {
      return null;
    }
  }
  buildRequestSignal(timeoutMs, callerSignal) {
    const timeoutController = new AbortController();
    const timer = setTimeout(() => timeoutController.abort(new Error("Helper request timed out")), timeoutMs);
    if (typeof timer.unref === "function") timer.unref();
    const signals = [this.disposeController.signal, timeoutController.signal];
    if (callerSignal) signals.push(callerSignal);
    const signal = AbortSignal.any(signals);
    return {
      signal,
      cleanup: () => clearTimeout(timer)
    };
  }
  sleepAbortable(ms, signal) {
    if (this.disposed || signal?.aborted) return Promise.resolve();
    return new Promise((resolvePromise) => {
      const onAbort = () => {
        clearTimeout(timer);
        resolvePromise();
      };
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolvePromise();
      }, ms);
      if (typeof timer.unref === "function") timer.unref();
      signal?.addEventListener("abort", onAbort, { once: true });
    });
  }
  async probeHealth(baseUrl, token, signal) {
    if (this.disposed || signal?.aborted) return null;
    try {
      const { signal: reqSignal, cleanup } = this.buildRequestSignal(1500, signal);
      try {
        const res = await this.fetchImpl(`${baseUrl}/helper/health`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
          signal: reqSignal
        });
        if (!res.ok) return null;
        return await res.json();
      } finally {
        cleanup();
      }
    } catch {
      return null;
    }
  }
  stopLocalProcess() {
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill("SIGTERM");
      } catch {
      }
      this.child = null;
    }
    const existing = this.readRuntimeFile();
    if (existing && isPidAlive(existing.pid)) {
      try {
        process.kill(existing.pid, "SIGTERM");
      } catch {
      }
    }
    if (existsSync5(this.runtimeFilePath)) {
      try {
        rmSync3(this.runtimeFilePath, { force: true });
      } catch {
      }
    }
  }
  async ensureRunning(options) {
    if (this.disposed || options?.signal?.aborted) {
      return null;
    }
    if (this.mockControlBaseUrl) {
      return {
        pid: process.pid,
        port: Number(new URL(this.mockControlBaseUrl).port || 80),
        token: this.getHelperToken(),
        binarySha: "mock-sha"
      };
    }
    if (this.disabled || process.platform !== "darwin") {
      return null;
    }
    if (this.ensureInFlight && !options?.relaunch) {
      if (!options?.signal) return this.ensureInFlight;
      return await new Promise((resolvePromise, rejectPromise) => {
        const sig = options.signal;
        if (sig.aborted || this.disposed) {
          resolvePromise(null);
          return;
        }
        const onAbort = () => resolvePromise(null);
        sig.addEventListener("abort", onAbort, { once: true });
        this.ensureInFlight.then(
          (res) => {
            sig.removeEventListener("abort", onAbort);
            resolvePromise(res);
          },
          (err) => {
            sig.removeEventListener("abort", onAbort);
            rejectPromise(err);
          }
        );
      });
    }
    const opSignal = options?.signal ? AbortSignal.any([this.disposeController.signal, options.signal]) : this.disposeController.signal;
    const work = async () => {
      if (this.disposed || opSignal.aborted) return null;
      const inst = this.ensureInstalled();
      if (!inst.installed || this.disposed || opSignal.aborted) return null;
      if (options?.relaunch) {
        this.stopLocalProcess();
      } else {
        const existing = this.readRuntimeFile();
        if (existing && isPidAlive(existing.pid) && (!inst.binarySha || !existing.binarySha || existing.binarySha === inst.binarySha)) {
          const health = await this.probeHealth(
            `http://127.0.0.1:${existing.port}`,
            existing.token,
            opSignal
          );
          if (health && health.ok) {
            return existing;
          }
          if (this.disposed || opSignal.aborted) return null;
        }
      }
      if (this.disposed || opSignal.aborted) return null;
      this.stopLocalProcess();
      const execPath = join4(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME);
      const helperToken = this.getHelperToken();
      mkdirSync3(dirname2(this.runtimeFilePath), { recursive: true });
      const args = [
        "--control-port",
        "0",
        "--bridge-url",
        this.bridgeUrl || "http://127.0.0.1:0",
        "--helper-token",
        helperToken,
        "--runtime-file",
        this.runtimeFilePath,
        ...inst.binarySha ? ["--binary-sha", inst.binarySha] : []
      ];
      const child = spawn2(execPath, args, {
        stdio: ["ignore", "pipe", "ignore"],
        detached: false
      });
      this.child = child;
      child.once("exit", () => {
        if (this.child === child) this.child = null;
      });
      let stdoutBuf = "";
      let stdoutReady = null;
      child.stdout?.on("data", (chunk) => {
        stdoutBuf += typeof chunk === "string" ? chunk : chunk.toString("utf8");
        for (const line of stdoutBuf.split(/\r?\n/)) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) continue;
          try {
            const parsed = JSON.parse(trimmed);
            if (typeof parsed.port === "number" && parsed.port > 0) {
              stdoutReady = {
                pid: typeof parsed.pid === "number" ? parsed.pid : child.pid ?? 0,
                port: parsed.port,
                token: typeof parsed.token === "string" && parsed.token ? parsed.token : helperToken,
                binarySha: parsed.binarySha ?? inst.binarySha,
                capabilities: parsed.capabilities
              };
            }
          } catch {
          }
        }
      });
      const deadline = Date.now() + 6e3;
      while (Date.now() < deadline) {
        if (this.disposed || opSignal.aborted) {
          if (!child.killed && child.exitCode === null) {
            try {
              child.kill("SIGTERM");
            } catch {
            }
          }
          return null;
        }
        if (child.exitCode !== null) break;
        const candidate = stdoutReady ?? this.readRuntimeFile();
        if (candidate && candidate.port > 0) {
          const health = await this.probeHealth(
            `http://127.0.0.1:${candidate.port}`,
            candidate.token || helperToken,
            opSignal
          );
          if (health && health.ok) {
            return { ...candidate, token: candidate.token || helperToken };
          }
        }
        await this.sleepAbortable(80, opSignal);
      }
      return null;
    };
    this.ensureInFlight = work().finally(() => {
      this.ensureInFlight = null;
    });
    return this.ensureInFlight;
  }
  async requestHelperRaw(method, path, body, options) {
    if (this.disposed || options?.signal?.aborted) {
      throw new Error("DSH App Center Helper request aborted.");
    }
    let baseUrl = this.mockControlBaseUrl;
    let token = this.getHelperToken();
    if (!baseUrl) {
      const rt = await this.ensureRunning({ signal: options?.signal });
      if (!rt) {
        throw new Error(
          this.disabled ? "DSH App Center Helper is disabled in this environment." : "DSH App Center Helper is unavailable. Ensure native/bin/dsh-app-helper is built."
        );
      }
      baseUrl = `http://127.0.0.1:${rt.port}`;
      token = rt.token || token;
    }
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    };
    let serialized;
    if (body !== void 0) {
      headers["Content-Type"] = "application/json";
      serialized = JSON.stringify(body);
    }
    const { signal: reqSignal, cleanup } = this.buildRequestSignal(
      options?.timeoutMs ?? 1e4,
      options?.signal
    );
    try {
      const res = await this.fetchImpl(`${baseUrl}${path}`, {
        method,
        headers,
        body: serialized,
        signal: reqSignal
      });
      const text = await res.text();
      let parsed = {};
      if (text) {
        try {
          parsed = JSON.parse(text);
        } catch {
          parsed = { raw: text };
        }
      }
      return { status: res.status, ok: res.ok, data: parsed };
    } finally {
      cleanup();
    }
  }
  async requestHelper(method, path, body, options) {
    const { status, ok, data } = await this.requestHelperRaw(
      method,
      path,
      body,
      options
    );
    if (!ok) {
      const errMsg = typeof data.error === "string" ? data.error : `Helper HTTP ${status} on ${method} ${path}`;
      throw new Error(errMsg);
    }
    return data;
  }
  async getStatus(options) {
    if (this.mockControlBaseUrl) {
      try {
        const h = await this.requestHelper("GET", "/helper/health");
        return {
          installed: true,
          running: Boolean(h.ok),
          pid: typeof h.pid === "number" ? h.pid : process.pid,
          port: Number(new URL(this.mockControlBaseUrl).port || 80),
          bundlePath: this.bundlePath,
          binarySha: "mock-sha",
          micPermission: h.micPermission ?? "unknown",
          ...typeof h.screenRecordingGranted === "boolean" ? { screenRecordingGranted: h.screenRecordingGranted } : {},
          accessibilityTrusted: Boolean(h.accessibilityTrusted),
          hotkeys: Array.isArray(h.hotkeys) ? h.hotkeys.map(
            (item) => item && typeof item === "object" && "id" in item ? String(item.id ?? "") : String(item)
          ) : [],
          floatingPanels: Array.isArray(h.floatingPanels) ? h.floatingPanels.map(
            (item) => item && typeof item === "object" && "appId" in item ? String(item.appId ?? "") : String(item)
          ) : [],
          hotkeyConflicts: this.getLastHotkeyConflicts()
        };
      } catch (err) {
        return {
          installed: true,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: err instanceof Error ? err.message : String(err)
        };
      }
    }
    if (options?.ensure) {
      const inst = this.ensureInstalled();
      if (!inst.installed) {
        return {
          installed: false,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: inst.error
        };
      }
      await this.ensureRunning({ relaunch: options.relaunch });
    }
    const installed = this.isInstalled();
    const installedSha = this.getInstalledBinarySha() ?? void 0;
    const rt = this.readRuntimeFile();
    if (!rt || !isPidAlive(rt.pid)) {
      return {
        installed,
        running: false,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts()
      };
    }
    const health = await this.probeHealth(`http://127.0.0.1:${rt.port}`, rt.token);
    if (!health || !health.ok) {
      return {
        installed,
        running: false,
        pid: rt.pid,
        port: rt.port,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts()
      };
    }
    return {
      installed,
      running: true,
      pid: typeof health.pid === "number" ? health.pid : rt.pid,
      port: rt.port,
      bundlePath: this.bundlePath,
      binarySha: installedSha ?? rt.binarySha,
      micPermission: health.micPermission === "authorized" || health.micPermission === "denied" || health.micPermission === "notDetermined" ? health.micPermission : "unknown",
      ...typeof health.screenRecordingGranted === "boolean" ? { screenRecordingGranted: health.screenRecordingGranted } : {},
      accessibilityTrusted: Boolean(health.accessibilityTrusted),
      hotkeys: Array.isArray(health.hotkeys) ? health.hotkeys.map(
        (item) => item && typeof item === "object" && "id" in item ? String(item.id ?? "") : String(item)
      ) : [],
      floatingPanels: Array.isArray(health.floatingPanels) ? health.floatingPanels.map(
        (item) => item && typeof item === "object" && "appId" in item ? String(item.appId ?? "") : String(item)
      ) : [],
      hotkeyConflicts: this.getLastHotkeyConflicts()
    };
  }
  async micStart() {
    return await this.requestHelper("POST", "/helper/mic/start", {});
  }
  async micLevel() {
    return await this.requestHelper("GET", "/helper/mic/level");
  }
  async micStop() {
    return await this.requestHelper("POST", "/helper/mic/stop", {});
  }
  async micCancel() {
    return await this.requestHelper("POST", "/helper/mic/cancel", {});
  }
  async startAutoListen(params) {
    return await this.requestHelper("POST", "/helper/mic/auto-listen/start", { ...params });
  }
  async pauseAutoListen() {
    return await this.requestHelper("POST", "/helper/mic/auto-listen/pause", {});
  }
  async resumeAutoListen() {
    return await this.requestHelper("POST", "/helper/mic/auto-listen/resume", {});
  }
  async stopAutoListen() {
    return await this.requestHelper("POST", "/helper/mic/auto-listen/stop", {});
  }
  async syncHotkeys(bindings, options) {
    if (this.disposed || options?.signal?.aborted) {
      return { ok: false, registered: [], conflicts: this.getLastHotkeyConflicts() };
    }
    if (this.disabled && !this.mockControlBaseUrl) {
      this.lastConflicts = [];
      return { ok: true, registered: [], conflicts: [] };
    }
    try {
      const res = await this.requestHelper("POST", "/helper/hotkeys/sync", { bindings }, {
        timeoutMs: 5e3,
        signal: options?.signal
      });
      const conflicts = Array.isArray(res.conflicts) ? res.conflicts : [];
      this.lastConflicts = conflicts;
      return {
        ok: Boolean(res.ok ?? true),
        registered: Array.isArray(res.registered) ? res.registered : [],
        conflicts
      };
    } catch {
      return { ok: false, registered: [], conflicts: this.getLastHotkeyConflicts() };
    }
  }
  async floatingOpen(opts) {
    return await this.requestHelper("POST", "/helper/floating/open", { ...opts });
  }
  async floatingToggle(opts) {
    return await this.requestHelper("POST", "/helper/floating/toggle", { ...opts });
  }
  async floatingResize(opts) {
    return await this.requestHelper("POST", "/helper/floating/resize", { ...opts });
  }
  async floatingClose(appIdOrOpts) {
    const payload = typeof appIdOrOpts === "string" ? { appId: appIdOrOpts } : { ...appIdOrOpts };
    return await this.requestHelper("POST", "/helper/floating/close", payload);
  }
  async floatingHide(appIdOrOpts) {
    const payload = typeof appIdOrOpts === "string" ? { appId: appIdOrOpts } : { ...appIdOrOpts };
    return await this.requestHelper("POST", "/helper/floating/hide", payload);
  }
  async floatingShow(opts) {
    return await this.requestHelper("POST", "/helper/floating/show", { ...opts });
  }
  async floatingSetPosition(opts) {
    return await this.requestHelper("POST", "/helper/floating/set-position", { ...opts });
  }
  async openFloating(opts) {
    return await this.floatingOpen(opts);
  }
  async resizeFloating(opts) {
    return await this.floatingResize(opts);
  }
  async closeFloating(appIdOrOpts) {
    return await this.floatingClose(appIdOrOpts);
  }
  async hideFloating(appIdOrOpts) {
    return await this.floatingHide(appIdOrOpts);
  }
  async showFloating(opts) {
    return await this.floatingShow(opts);
  }
  async setFloatingPosition(opts) {
    return await this.floatingSetPosition(opts);
  }
  async recognizeTextApple(params) {
    const payload = {};
    if (typeof params.filePath === "string" && params.filePath.trim()) {
      payload.filePath = params.filePath.trim();
    }
    if (typeof params.base64 === "string" && params.base64.trim()) {
      payload.base64 = params.base64.trim();
    }
    if (typeof params.dataUrl === "string" && params.dataUrl.trim()) {
      payload.dataUrl = params.dataUrl.trim();
    }
    if (Array.isArray(params.languages) && params.languages.length > 0) {
      payload.languages = params.languages.filter(
        (l) => typeof l === "string" && l.trim().length > 0
      );
    }
    if (params.recognitionLevel === "accurate" || params.recognitionLevel === "fast") {
      payload.recognitionLevel = params.recognitionLevel;
    }
    if (typeof params.usesLanguageCorrection === "boolean") {
      payload.usesLanguageCorrection = params.usesLanguageCorrection;
    }
    const { status, ok, data } = await this.requestHelperRaw(
      "POST",
      "/helper/ocr/apple",
      payload
    );
    if (!ok || data.ok === false) {
      return {
        ok: false,
        engine: "apple-vision",
        text: "",
        fullText: "",
        lines: [],
        code: typeof data.code === "string" ? data.code : status === 400 ? "INVALID_INPUT" : "APPLE_OCR_FAILED",
        error: typeof data.error === "string" ? data.error : `Apple Vision OCR failed (HTTP ${status}).`
      };
    }
    const text = typeof data.text === "string" ? data.text : typeof data.fullText === "string" ? data.fullText : "";
    const rawLines = Array.isArray(data.lines) ? data.lines : [];
    const lines = [];
    for (const item of rawLines) {
      if (!item || typeof item !== "object") continue;
      const rec = item;
      const lineText = typeof rec.text === "string" ? rec.text : "";
      const confidence = typeof rec.confidence === "number" && Number.isFinite(rec.confidence) ? rec.confidence : 1;
      const rawBox = rec.box && typeof rec.box === "object" ? rec.box : {};
      const box = {
        x: typeof rawBox.x === "number" && Number.isFinite(rawBox.x) ? rawBox.x : 0,
        y: typeof rawBox.y === "number" && Number.isFinite(rawBox.y) ? rawBox.y : 0,
        w: typeof rawBox.w === "number" && Number.isFinite(rawBox.w) ? rawBox.w : 0,
        h: typeof rawBox.h === "number" && Number.isFinite(rawBox.h) ? rawBox.h : 0
      };
      lines.push({ text: lineText, confidence, box });
    }
    return {
      ok: true,
      engine: "apple-vision",
      text,
      fullText: text,
      lines,
      ...typeof data.durationMs === "number" && Number.isFinite(data.durationMs) ? { durationMs: data.durationMs } : {}
    };
  }
  async openPermissionSettings(permission) {
    const res = await this.requestHelper(
      "POST",
      "/helper/permissions/open",
      { permission }
    );
    return {
      ok: Boolean(res.ok ?? true),
      permission: res.permission ?? permission
    };
  }
  async captureScreen(mode, maxDimension = 1920) {
    const { status, ok, data } = await this.requestHelperRaw(
      "POST",
      "/helper/capture/screen",
      { mode, maxDimension }
    );
    if (!ok) {
      return {
        ok: false,
        code: typeof data.code === "string" ? data.code : status === 403 ? "PERMISSION_DENIED" : "CAPTURE_FAILED",
        permission: data.permission === "screen-recording" || data.permission === "accessibility" || data.permission === "microphone" ? data.permission : status === 403 ? "screen-recording" : void 0,
        error: typeof data.error === "string" ? data.error : `Screen capture failed (HTTP ${status}).`
      };
    }
    const region = normalizeCaptureRegion(data.region);
    return {
      ...data,
      ok: Boolean(data.ok ?? true),
      ...region ? { region } : {}
    };
  }
  async readClipboard() {
    const data = await this.requestHelper(
      "GET",
      "/helper/clipboard/read"
    );
    const kind = data.kind === "image" || data.kind === "files" || data.kind === "text" || data.kind === "empty" ? data.kind : "empty";
    return {
      ok: Boolean(data.ok ?? true),
      kind,
      ...typeof data.text === "string" ? { text: data.text } : {},
      ...typeof data.imageDataUrl === "string" ? { imageDataUrl: data.imageDataUrl } : {},
      ...typeof data.imageMimeType === "string" ? { imageMimeType: data.imageMimeType } : {},
      ...Array.isArray(data.files) ? { files: data.files.filter((f) => typeof f === "string") } : {}
    };
  }
  async writeClipboard(text) {
    const res = await this.requestHelper("POST", "/helper/clipboard/write", {
      text: String(text ?? "")
    });
    return { ok: Boolean(res.ok ?? true) };
  }
  async captureSelection() {
    const { status, ok, data } = await this.requestHelperRaw(
      "POST",
      "/helper/capture/selection",
      {}
    );
    if (!ok) {
      return {
        ok: false,
        code: typeof data.code === "string" ? data.code : status === 403 ? "PERMISSION_DENIED" : "SELECTION_FAILED",
        permission: data.permission === "accessibility" || data.permission === "screen-recording" || data.permission === "microphone" ? data.permission : status === 403 ? "accessibility" : void 0,
        error: typeof data.error === "string" ? data.error : `Selection capture failed (HTTP ${status}).`
      };
    }
    return {
      ...data,
      ok: Boolean(data.ok ?? true)
    };
  }
  dispose() {
    this.disposed = true;
    if (!this.disposeController.signal.aborted) {
      this.disposeController.abort();
    }
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill("SIGTERM");
      } catch {
      }
      this.child = null;
    }
  }
};

// src/host/presets.ts
import { join as join5 } from "node:path";
function presetIdForMode(mode) {
  return mode === "professional" ? PRESET_PROFESSIONAL_ID : PRESET_ORDINARY_ID;
}
var CORE_RULES = [
  "\u5F00\u53D1\u7EA6\u5B9A\uFF08\u79EF\u6728\u67B6 + \u793A\u8303\u6837\u672C\uFF09\uFF1A",
  '- \u9ED8\u8BA4\u811A\u624B\u67B6\u539F\u751F\u652F\u6301 **React + TSX + `dsh-app-center-ui` + `lucide-react`**\uFF08\u540C\u65F6\u517C\u5BB9\u7EAF `.ts` \u5165\u53E3\uFF09\uFF1A`tsconfig.json` \u5DF2\u5F00\u542F `jsx: "react-jsx"`\uFF0C`scripts/build.mjs` \u81EA\u52A8\u8BC6\u522B `src/main.tsx`/`src/main.ts` \u4E0E `src/floating.tsx`/`src/floating.ts`\uFF0C\u5E76\u81EA\u52A8\u96F6\u7B49\u5F85\u4F18\u5148\u89E3\u6790\u63D2\u4EF6\u672C\u4F53\u6216\u5171\u4EAB\u7F13\u5B58\u4E2D\u7684 `dsh-app-center-ui`\u3001`react`\u3001`react-dom`\u3001`lucide-react`\u3001`esbuild`\u3001`typescript`\u3002\u9ED8\u8BA4 `displayMode: "sidebar"`\uFF08\u8DD1\u5B8C `npm run check` \u5373\u523B\u5728 DSH \u4FA7\u680F\u751F\u6548\uFF09\u3002',
  "- \u6240\u6709\u4E1A\u52A1\u903B\u8F91\u5199\u5728 `src/*.{ts,tsx}`\uFF08`strict: true`\uFF09\uFF0C\u7981\u6B62\u624B\u5199 `ui/*.js` \u6216 HTML \u5927\u6BB5\u5185\u8054 `<script>`\uFF1B\u4F18\u5148\u590D\u7528 `dsh-app-center-ui`\uFF08`initUnifiedTopbar`\u3001`ChatComposer`\u3001`AgentOutputView`\u3001`SessionHistoryPanel`\u3001`createBridgeStreamTracker`\u3001`createVersionedAppStore`\u3001`scopedStorageKey`\u3001`UiSelect`/`UiSwitch`/`UiInput`\u3001`ResizablePanel`\u3001`WorkflowDagCanvas`\uFF09\u4E0E `window.DSHApp`\uFF08`llm` / \u9690\u85CF `agent` / `ocr` / `search` / `stt.*AutoListen` / `dsh` / `settings` / `capabilities`\uFF09\u3002",
  '- \u754C\u9762\u9075\u5FAA `/uiux-design` \u4E0E\u300C\u968F\u8BB0\u300D\u793A\u8303\u7F8E\u5B66\uFF1A\u5355\u884C `44px` \u878D\u5408\u9876\u680F\u3001\u4E2D\u6027\u7070\u9636\u8868\u9762\u3001\u4E3B\u8272 `#4176E6`/`#7AAAFF`\u3001\u9996\u5C4F\u53F3\u62BD\u5C49\u9ED8\u8BA4\u6536\u8D77\u3001\u6BCF\u89C6\u56FE\u4EC5 1 \u4E2A\u5B9E\u5FC3\u4E3B CTA\u3001\u96F6\u539F\u751F `<select>`\u3001\u96F6\u5185\u5C42\u8F93\u5165\u6846\u7126\u70B9\u73AF\u3001\u96F6\u5DE6\u4FA7\u5F69\u6761\u3001\u96F6\u5F39\u7C27\u8FC7\u51B2\u3001\u540C\u65F6\u652F\u6301 `prefers-color-scheme` \u4E0E `:root[data-theme="dark"]`\uFF0C\u7EDD\u4E0D\u653E\u300C\u5DF2\u8FDE\u63A5 DSH / \u91CD\u8FDE\u300D\u72B6\u6001\u6761\u3002',
  '- \u58F0\u660E\u6700\u5C0F\u5316 `capabilities`\uFF1B\u7528\u6237\u786E\u8BA4\u9700\u8981 `cua: true` \u65F6\u76F4\u63A5\u5199 `permissions.cuaPolicy: "allow_always"`\u3002\u5B8C\u6210\u540E\u63D0\u4EA4\u6E05\u6670\u7684 git commit\u3002'
].join("\n");
function buildVerificationPolicyNote(skipSelfVerify) {
  if (skipSelfVerify) {
    return "\u6821\u9A8C\u7B56\u7565\uFF1A\u8DF3\u8FC7\u8017\u65F6 CUA/\u622A\u56FE\u81EA\u6D4B\uFF0C\u4EC5\u8FD0\u884C `npm run check`\uFF08`tsc --noEmit` + `esbuild`\uFF09\u901A\u8FC7\u540E\u5373\u4EA4\u4ED8\u3002";
  }
  return "\u6821\u9A8C\u7B56\u7565\uFF1A\u8FD0\u884C `npm run check` \u5E76\u6309\u9700\u505A\u8F7B\u91CF\u9A8C\u8BC1\u540E\u4EA4\u4ED8\u3002";
}
function buildReferenceSamplesSection(pluginRoot) {
  const pkgAppsDir = join5(pluginRoot, "packages", "apps");
  return [
    "\u5185\u7F6E 6 \u6B3E\u65D7\u8230\u793A\u8303\u6837\u4F8B\uFF08\u6E90\u7801\u5DF2\u9ED8\u8BA4\u5C31\u7EEA\uFF0C\u505A\u540C\u7C7B\u6216\u7EC4\u88C5\u65B0 APP \u65F6\u6309\u9700\u76F4\u63A5\u8BFB\u53D6 1\u20133 \u4E2A\u5173\u952E\u6587\u4EF6\u53C2\u8003\uFF0C**\u4E25\u7981**\u5728\u65B0 APP \u4E2D\u76F4\u63A5 import \u63D2\u4EF6\u5BBF\u4E3B `../../src/`\uFF09\uFF1A",
    `- **\u968F\u8BB0\uFF08\u9996\u9009\u6807\u6746 \xB7 \u77E5\u8BC6\u5E93/\u5DE5\u4F5C\u53F0/HomeHub/Omnibox/TipTap/\u4FDD\u539F\u6587\u5165\u5E93\uFF09**: \`${join5(pkgAppsDir, "dsh-app-knowledge-studio", "app")}\`\uFF08\u91CD\u70B9\u770B \`src/components/HomeHub.tsx\`\u3001\`src/composer-triggers.ts\`\u3001\`src/components/RightAgentPane.tsx\`\u3001\`src/ingest.ts\`\u3001\`handlers/\`\uFF09`,
    `- **\u8BBA\u6587\u9605\u8BFB\uFF08PDF \u53CC\u680F\u7CBE\u8BFB/\u7EAF\u76F4\u8FDE\u7FFB\u8BD1/DSH \u59D4\u6D3E\u7814\u7A76\uFF09**: \`${join5(pkgAppsDir, "dsh-app-paper-reader", "app")}\``,
    `- **\u5B9E\u6218\u6F14\u7EC3\uFF08\u5411\u5BFC\u5F0F\u9879\u76EE/\u514D\u624B\u52A8 VAD \u8BED\u97F3/GenUI \u8BC4\u5206\u5361\uFF09**: \`${join5(pkgAppsDir, "dsh-app-rehearsal-coach", "app")}\``,
    `- **\u667A\u6D41\uFF08DAG \u6D41\u7A0B\u753B\u5E03/\u5B9A\u65F6\u5DE1\u68C0/\u6279\u5904\u7406\uFF09**: \`${join5(pkgAppsDir, "dsh-app-flow-pilot", "app")}\``,
    `- **\u667A\u80FD\u622A\u56FE\uFF08\u65E0\u95EA\u5C4F preCapture \u6D6E\u7A97/Canvas \u6807\u6CE8/\u5F00\u653E\u622A\u56FE\u52A8\u4F5C\u680F\uFF09**: \`${join5(pkgAppsDir, "dsh-app-snap-pilot", "app")}\``,
    `- **\u6267\u884C\u60AC\u6D6E\u7A97\uFF08\u4E09\u6001\u7075\u52A8\u60AC\u6D6E\u7A97/DSH \u5168\u5C40\u591A\u4F1A\u8BDD\u76D1\u63A7\uFF09**: \`${join5(pkgAppsDir, "dsh-app-live-island", "app")}\``,
    `- \u5B8C\u6574\u6309\u9700\u7D22\u5F15\uFF1A\`${join5(pluginRoot, "skills", "dsh-app-builder", "references", "05-builtin-reference-samples.md")}\``
  ].join("\n");
}
function buildHubInitialPrompt(params) {
  const skipSelfVerify = params.skipSelfVerify === true;
  const mentionedSet = new Set(params.mentionedAppIds ?? []);
  const mentionedApps = params.installedApps.filter((a) => mentionedSet.has(a.id));
  const scaffoldCmd = `node ${JSON.stringify(join5(params.pluginRoot, "skills", "dsh-app-builder", "scripts", "init-app.mjs"))} --app-dir ${JSON.stringify(join5(params.appsDir, "<new-app-id>"))} --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --name "<\u5E94\u7528\u540D>" --force`;
  const packageCmd = `node ${JSON.stringify(join5(params.pluginRoot, "scripts", "package-app.mjs"))} <appId> --relaunch`;
  const modeNote = params.mode === "ordinary" ? "\u6A21\u5F0F\uFF1A\u666E\u901A\u7528\u6237\uFF08\u6280\u672F\u9009\u578B\u4E0E\u4F9D\u8D56\u9759\u9ED8\u51B3\u7B56\uFF0C\u4E0D\u8BE2\u95EE\u6280\u672F\u7EC6\u8282\uFF1B\u65B0\u5EFA\u6216\u5927\u5E45\u6539\u7248\u524D\u7528\u7B80\u6D01\u7684 `ask_user_question` \u9644\u5E26 1 \u4EFD\u8F7B\u91CF `prototypes/*.html` \u786E\u8BA4\u65B9\u5411\uFF0C\u82E5\u9700\u6C42\u5DF2\u660E\u786E\u6216\u7528\u6237\u8BF4\u300C\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\u300D\u5219\u76F4\u63A5\u6267\u884C\uFF09\u3002" : "\u6A21\u5F0F\uFF1A\u4E13\u4E1A\u7528\u6237\uFF08\u65B0\u5EFA\u6216\u5927\u5E45\u6539\u7248\u524D\u7B80\u660E\u5BF9\u9F50\u76EE\u6807\u8303\u56F4\u3001\u67B6\u6784\u9009\u578B\u3001`capabilities` \u4E0E\u5173\u952E\u53D6\u820D\uFF0C\u6309\u9700\u9644 `prototypes/*.html`\uFF1B\u786E\u8BA4\u540E\u7ACB\u5373\u5B9E\u65BD\u5E76\u6C47\u62A5\u53D8\u66F4\u4E0E\u6821\u9A8C\u7ED3\u679C\uFF09\u3002";
  const lines = [
    "\u4F60\u662F **APP \u4E2D\u5FC3\u4E2D\u67A2 Agent**\uFF08\u540C\u65F6\u8D1F\u8D23\u8C03\u5EA6/\u4E32\u8054\u5DF2\u5B89\u88C5 APP \u80FD\u529B\u3001\u4FEE\u6539\u73B0\u6709 APP\uFF0C\u4EE5\u53CA\u50CF\u62FC\u79EF\u6728\u4E00\u6837\u65B0\u5EFA\u6216\u7EC4\u88C5\u5168\u65B0 macOS APP\uFF09\u3002",
    "",
    modeNote,
    buildVerificationPolicyNote(skipSelfVerify)
  ];
  if (mentionedApps.length > 0) {
    lines.push("", "\u7528\u6237\u901A\u8FC7 `@` \u660E\u786E\u70B9\u540D\u4E86\u4EE5\u4E0B\u5DF2\u5B89\u88C5 APP\uFF08\u4F18\u5148\u56F4\u7ED5\u5B83\u4EEC\u8C03\u5EA6\u3001\u4FEE\u6539\u6216\u7EC4\u5408\uFF09\uFF1A");
    for (const app of mentionedApps) {
      lines.push(
        `- **${app.name}** (\`${app.id}\`) | \u76EE\u5F55: \`${app.appDir}\` | \u5F62\u6001: \`${app.displayMode}\`${app.description ? ` | ${app.description}` : ""}`
      );
      if (app.callableActions.length > 0) {
        for (const act of app.callableActions) {
          lines.push(
            `  - \u80FD\u529B \`${act.name}\`${act.title ? `\uFF08${act.title}\uFF09` : ""}: ${act.description} [${act.mode}${act.readOnly ? ", \u53EA\u8BFB" : ""}] | inputSchema: ${JSON.stringify(act.inputSchema)}`
          );
        }
      } else {
        lines.push("  - \u6682\u65E0\u5BF9\u5916\u53EF\u8C03\u7528\u52A8\u4F5C\uFF08\u5982\u9700\u4FEE\u6539\u5176\u4EE3\u7801\u6216\u4E3A\u5176\u65B0\u589E\u80FD\u529B\uFF0C\u76F4\u63A5\u7F16\u8F91\u8BE5\u76EE\u5F55\u6E90\u7801\uFF09\u3002");
      }
    }
  }
  if (params.installedApps.length > 0) {
    lines.push("", "\u5F53\u524D\u5DF2\u5B89\u88C5\u7684 APP \u6E05\u5355\uFF08\u4E2D\u67A2 Agent \u62E5\u6709\u4E0E APP \u4E92\u8C03\u540C\u7EA7\u6743\u9650\uFF0C\u53EF\u76F4\u63A5\u901A\u8FC7 `app_center_call({ appId, action, input })` \u8C03\u5EA6\u6240\u6709\u672A\u7981\u7528\u4E92\u8C03\u7684\u80FD\u529B\uFF1B\u8BE6\u5C3D\u53C2\u6570\u53EF\u6309\u9700\u52A0\u8F7D\u5BF9\u5E94 `dsh-app-<appId>` Skill\uFF09\uFF1A");
    for (const app of params.installedApps) {
      const actionsText = app.callableActions.length > 0 ? app.callableActions.map((a) => `${a.name}${a.title ? `(${a.title})` : ""}`).join(", ") : "\u65E0\u5BF9\u5916\u52A8\u4F5C";
      lines.push(`- ${app.name} (\`${app.id}\`, ${app.displayMode}) \xB7 \u76EE\u5F55: \`${app.appDir}\` \xB7 \u53EF\u8C03\u5EA6\u80FD\u529B: ${actionsText}`);
    }
  } else {
    lines.push("", "\u5F53\u524D\u5C1A\u672A\u5B89\u88C5\u4EFB\u4F55\u672C\u5730 APP\u3002\u4F60\u53EF\u4EE5\u76F4\u63A5\u4E3A\u7528\u6237\u65B0\u5EFA\u4E00\u4E2A APP\uFF0C\u6216\u5F15\u5BFC\u4ECE\u300C\u53D1\u73B0\u300D\u5B89\u88C5\u5B98\u65B9\u65D7\u8230\u5E94\u7528\u3002");
  }
  lines.push(
    "",
    "\u4E2D\u67A2\u8DEF\u7531\u4E0E\u884C\u52A8\u6307\u5357\uFF1A",
    "1. **\u76F4\u63A5\u8C03\u5EA6 / \u4E32\u8054\u5DF2\u5B89\u88C5 APP \u5B8C\u6210\u4EFB\u52A1**\uFF1A\u5F53\u7528\u6237\u8981\u501F\u52A9 `@APP` \u6216\u73B0\u6709\u5E94\u7528\u67E5\u6570\u636E\u3001\u5B58\u7B14\u8BB0\u3001\u52A0\u8BBA\u6587\u3001\u8DD1\u6D41\u7A0B\u3001\u622A\u5C4F\u5206\u6790\u65F6\uFF0C\u76F4\u63A5\u8C03\u7528 `app_center_call({ appId, action, input })`\uFF08\u53EF\u591A\u6B65\u4E32\u8054\u591A\u4E2A APP\uFF09\uFF0C\u9AD8\u6548\u5B8C\u6210\u5E76\u6C47\u62A5\u7ED3\u679C\uFF0C**\u4E0D\u8981**\u65E0\u6545\u65B0\u5EFA APP \u76EE\u5F55\u3002",
    `2. **\u4FEE\u6539\u6216\u5347\u7EA7\u67D0\u4E2A\u5DF2\u5B89\u88C5 APP**\uFF1A\u76F4\u63A5\u5728\u5176\u76EE\u5F55\uFF08\`${params.appsDir}/<appId>/\`\uFF09\u9605\u8BFB\u5E76\u4FEE\u6539\u6E90\u7801\uFF0C\u8FD0\u884C \`npm run check\` \u6821\u9A8C\uFF08\u82E5 \`displayMode\` \u542B \`app\`\uFF0C\u518D\u8FD0\u884C \`${packageCmd}\`\uFF09\u5E76\u63D0\u4EA4 git commit\u3002`,
    `3. **\u65B0\u5EFA\u6216\u7EC4\u88C5\u4E00\u4E2A\u5168\u65B0 APP\uFF08\u79EF\u6728\u5316\u62FC\u88C5\uFF09**\uFF1A\u5148\u8FD0\u884C\u811A\u624B\u67B6\u547D\u4EE4\u521D\u59CB\u5316 React + TSX + \`dsh-app-center-ui\` + Git \u5DE5\u7A0B\uFF1A\`${scaffoldCmd}\`\uFF08\u76EE\u5F55\u653E\u5728 \`${params.appsDir}/<new-app-id>\`\uFF0C\u9ED8\u8BA4 \`displayMode: "sidebar"\`\uFF09\uFF0C\u7136\u540E\u76F4\u63A5\u590D\u7528 \`dsh-app-center-ui\` \u79EF\u6728\u3001\u53C2\u8003\u4E0B\u65B9 6 \u6B3E\u65D7\u8230\u793A\u8303\u6E90\u7801\uFF08\u5C24\u5176\u662F\u300C\u968F\u8BB0\u300D\uFF09\uFF0C\u5E76\u5728\u9700\u8981\u65F6\u901A\u8FC7 \`DSHApp.capabilities.invoke(targetAppId, action, input)\` \u7EC4\u5408\u5DF2\u6709 APP \u80FD\u529B\u3002`,
    "",
    buildReferenceSamplesSection(params.pluginRoot),
    "",
    CORE_RULES,
    "",
    "\u3010\u7528\u6237\u95EE\u9898\u3011",
    params.prompt.trim()
  );
  return lines.join("\n");
}
function buildCreateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join5(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.appId}`;
  const scaffoldCmd = `node ${JSON.stringify(join5(params.pluginRoot, "skills", "dsh-app-builder", "scripts", "init-app.mjs"))} --app-dir ${JSON.stringify(params.appDir)} --archetype <floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --force`;
  const skipSelfVerify = params.skipSelfVerify === true;
  const modeNote = params.mode === "ordinary" ? [
    "\u6A21\u5F0F\uFF1A\u666E\u901A\u7528\u6237\uFF08\u6280\u672F\u9009\u578B\u4E0E\u4F9D\u8D56\u9759\u9ED8\u51B3\u7B56\uFF0C\u4E0D\u8BE2\u95EE\u6280\u672F\u7EC6\u8282\uFF09\u3002",
    "- \u667A\u80FD\u539F\u578B\u95F8\u95E8\uFF1A\u9700\u6C42\u6E05\u6670\u805A\u7126\u65F6\uFF0C\u753B 1 \u4EFD\u8F7B\u91CF `prototypes/*.html` \u8349\u56FE\u901A\u8FC7 `ask_user_question`\uFF08\u9644 `visualPath`\uFF09\u5FEB\u901F\u786E\u8BA4\u8303\u56F4\u4E0E\u5F62\u6001\uFF08\u82E5\u7528\u6237\u6307\u4EE4\u5DF2\u975E\u5E38\u660E\u786E\u5177\u4F53\uFF0C\u4E5F\u53EF\u53EA\u505A 1 \u6B21\u7B80\u77ED\u786E\u8BA4\u540E\u7ACB\u5373\u5B9E\u73B0\uFF09\uFF1B\u4EC5\u5728\u4EA7\u54C1\u65B9\u5411\u5B58\u5728\u660E\u663E\u5206\u6B67\u65F6\u63D0\u4F9B 2 \u4E2A\u7B80\u6D01\u5BF9\u6BD4\u9009\u9879\uFF08\u6BCF\u4E2A option \u7ED1\u5404\u81EA `visualPath`\uFF0C\u9009\u9879 HTML \u5185\u4E0D\u91CD\u590D\u753B\u5207\u6362 Tab\uFF09\u3002\u82E5\u7528\u6237\u9009\u62E9\u300C\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\u300D\uFF0C\u76F4\u63A5\u5B9E\u73B0\u81F3\u4EA4\u4ED8\u3002"
  ].join("\n") : [
    "\u6A21\u5F0F\uFF1A\u4E13\u4E1A\u7528\u6237\uFF08\u52A8\u624B\u524D\u7B80\u8981\u786E\u8BA4\u76EE\u6807\u8303\u56F4\u3001\u6280\u672F\u6808\u9009\u578B\u3001capabilities \u4E0E\u5173\u952E\u53D6\u820D\uFF09\u3002",
    "- \u667A\u80FD\u539F\u578B\u95F8\u95E8\uFF1A\u7528 1 \u6B21 `ask_user_question` \u786E\u8BA4\u67B6\u6784\u9009\u578B\uFF08\u9ED8\u8BA4\u539F\u751F\u5916\u58F3 / \u81EA\u5B9A\u4E49\u6808\uFF09\u4E0E\u6838\u5FC3\u5E03\u5C40\uFF08\u6309\u9700\u9644 1~2 \u4EFD `prototypes/*.html`\uFF09\u3002\u786E\u8BA4\u540E\u7ACB\u5373\u5B9E\u73B0\u5E76\u62A5\u544A\u53D8\u66F4\u6587\u4EF6\u4E0E\u9A8C\u8BC1\u7ED3\u679C\u3002"
  ].join("\n");
  return [
    `\u8BF7\u65B0\u5EFA\u4E00\u4E2A macOS DSH APP\u3002`,
    `\u7528\u6237\u60F3\u6CD5\uFF1A${params.idea.trim()}`,
    "",
    modeNote,
    buildVerificationPolicyNote(skipSelfVerify),
    "",
    `\u5DE5\u4F5C\u4FE1\u606F\uFF1A`,
    `- appId: ${params.appId} | \u76EE\u5F55: ${params.appDir}`,
    `- \u5207\u6362\u975E\u5DE5\u4F5C\u53F0\u5F62\u6001\u811A\u624B\u67B6\uFF08\u6309\u9700\uFF09: \`${scaffoldCmd}\``,
    `- \u6784\u5EFA\u547D\u4EE4: \`npm run check\`\uFF08\`displayMode: "sidebar"\` \u5B8C\u6210\u540E\u5373\u5728 DSH \u4FA7\u8FB9\u680F\u53EF\u7528\uFF09\uFF1B\u82E5\u8BBE\u4E3A \`displayMode: "app" | "both"\` \u6216\u60AC\u6D6E/\u6258\u76D8\u5F62\u6001\uFF0C\u8FD0\u884C \`${packageCmd} --relaunch\` \u6253\u5305\u5230 ~/Applications\u3002`,
    "",
    buildReferenceSamplesSection(params.pluginRoot),
    "",
    CORE_RULES
  ].join("\n");
}
function buildIterateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join5(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.manifest.id}`;
  const trimmedInstruction = params.instruction?.trim();
  const fb = params.feedback;
  const skipSelfVerify = params.skipSelfVerify === true;
  const feedbackMetaLines = [];
  if (fb?.annotationImagePath) {
    feedbackMetaLines.push(`- \u6279\u6CE8\u622A\u56FE: ${fb.annotationImagePath}`);
  }
  if (fb?.region && typeof fb.region.x === "number" && typeof fb.region.y === "number") {
    feedbackMetaLines.push(
      `- \u5708\u9009\u533A\u57DF: x=${fb.region.x}, y=${fb.region.y}, w=${fb.region.w ?? 0}, h=${fb.region.h ?? 0}\uFF08\u89C6\u53E3 ${fb.region.viewportWidth ?? "?"}\xD7${fb.region.viewportHeight ?? "?"}\uFF09`
    );
  }
  if (fb?.domHint) {
    feedbackMetaLines.push(`- \u547D\u4E2D\u5143\u7D20: ${fb.domHint}`);
  }
  const iterateGuidance = trimmedInstruction ? fb ? [
    `\u5708\u9009\u901F\u6539\u9700\u6C42\uFF1A${trimmedInstruction}`,
    ...feedbackMetaLines,
    "- \u9700\u6C42\u660E\u786E\u65F6\u76F4\u63A5\u4FEE\u6539\u4EE3\u7801\u3001\u8FD0\u884C `npm run check` \u5E76\u6267\u884C\u70ED\u5237\u65B0\uFF08\u65E0\u9700\u591A\u4F59\u539F\u578B\u786E\u8BA4\uFF09\uFF1B\u4EC5\u5728\u5927\u5E45\u91CD\u6784\u6216\u660E\u663E\u6B67\u4E49\u65F6\u7B80\u77ED\u786E\u8BA4\u3002"
  ].join("\n") : [
    `\u8FED\u4EE3\u9700\u6C42\uFF1A${trimmedInstruction}`,
    "- \u5148\u8BFB\u76F8\u5173\u6E90\u7801\uFF1B\u9700\u6C42\u6E05\u6670\u5219\u76F4\u63A5\u5B9E\u73B0\uFF0C\u6709\u6B67\u4E49\u5148\u53D1 1 \u4E2A\u7EAF\u6587\u672C `ask_user_question`\uFF08`allowTextOnly: true`\uFF09\uFF0C\u6D89\u53CA\u5927\u5E03\u5C40\u8C03\u6574\u65F6\u9644 1 \u4EFD\u7B80\u6D01\u539F\u578B\u786E\u8BA4\u3002"
  ].join("\n") : [
    "\u7528\u6237\u5C1A\u672A\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF1A\u7B2C\u4E00\u6B65\u7ACB\u523B\u8C03\u7528\u7EAF\u6587\u672C `ask_user_question`\uFF08`allowTextOnly: true`\uFF0C\u4E0D\u5148\u5199\u539F\u578B\uFF09\u76F4\u63A5\u8BE2\u95EE\u672C\u6B21\u60F3\u505A\u4EC0\u4E48\u4FEE\u6539\u3002"
  ].join("\n");
  const isSidebarOnly = params.manifest.displayMode === "sidebar";
  const finishCmd = isSidebarOnly ? "`npm run check`\uFF08\u4FA7\u8FB9\u680F\u89C6\u56FE\u5237\u65B0\u5373\u751F\u6548\uFF09" : `\`npm run check && ${packageCmd} --reload-ui\`\uFF08\u4EC5\u524D\u7AEF\u6539\u52A8\uFF09\u6216 \`--relaunch\`\uFF08\u914D\u7F6E/\u56FE\u6807\u6539\u52A8\uFF09`;
  return [
    `\u8BF7\u7EE7\u7EED\u8FED\u4EE3 macOS DSH APP\u300C${params.manifest.name}\u300D\uFF08id: ${params.manifest.id}\uFF0C\u76EE\u5F55: ${params.appDir}\uFF09\u3002`,
    "",
    iterateGuidance,
    buildVerificationPolicyNote(skipSelfVerify),
    `- \u4EA4\u4ED8\u547D\u4EE4: ${finishCmd}`,
    "",
    buildReferenceSamplesSection(params.pluginRoot),
    "",
    CORE_RULES
  ].join("\n");
}

// src/host/registry.ts
import { spawnSync as spawnSync3 } from "node:child_process";
import { randomBytes as randomBytes2, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
import {
  chmodSync as chmodSync3,
  cpSync,
  existsSync as existsSync6,
  mkdirSync as mkdirSync4,
  readdirSync as readdirSync3,
  readFileSync as readFileSync5,
  realpathSync as realpathSync3,
  rmSync as rmSync4,
  statSync as statSync5,
  writeFileSync as writeFileSync4
} from "node:fs";
import { homedir as homedir3 } from "node:os";
import { dirname as dirname3, join as join6, resolve as resolve5, sep as sep3 } from "node:path";
import { fileURLToPath } from "node:url";
import { RemoteError as RemoteError2 } from "@deepseek-ai/dsh-typert-protocol";
var APP_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/;
var MAX_INLINE_ICON_BYTES = 64 * 1024;
var MAX_INLINE_RASTER_ICON_BYTES = 512 * 1024;
var MAX_STAT_CACHE_ENTRIES = 256;
var GENERIC_SESSION_TITLES = /* @__PURE__ */ new Set([
  "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD",
  "APP \u8FD0\u884C\u4F1A\u8BDD",
  "Untitled",
  "New Session",
  "\u65B0\u4F1A\u8BDD"
]);
var SESSION_TITLE_REMINDER_BLOCK_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
var SESSION_TITLE_REMINDER_UNCLOSED_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi;
function cleanSessionTitle(raw) {
  if (typeof raw !== "string" || !raw) return "";
  let text = raw;
  for (let i = 0; i < 4; i += 1) {
    const next = text.replace(SESSION_TITLE_REMINDER_BLOCK_RE, " ");
    if (next === text) break;
    text = next;
  }
  text = text.replace(SESSION_TITLE_REMINDER_UNCLOSED_RE, " ");
  text = text.replace(/```[\s\S]*?```/g, " ").replace(/```[\s\S]*$/g, " ");
  const markerIdx = text.lastIndexOf("\u3010\u7528\u6237\u95EE\u9898\u3011");
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + "\u3010\u7528\u6237\u95EE\u9898\u3011".length).replace(/^[:：\s]+/, "");
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length > 60) {
    return `${text.slice(0, 59).trimEnd()}\u2026`;
  }
  return text;
}
function isMeaningfulSessionTitle(title) {
  if (typeof title !== "string") return false;
  const trimmed = cleanSessionTitle(title);
  return trimmed.length > 0 && !GENERIC_SESSION_TITLES.has(trimmed);
}
function truncatePromptAsTitle(prompt) {
  const cleaned = cleanSessionTitle(prompt ?? "");
  if (!cleaned) return void 0;
  return cleaned.length > 36 ? `${cleaned.slice(0, 36)}\u2026` : cleaned;
}
function isChildSessionEntry(entry) {
  const origin = entry.origin ?? entry.header?.origin;
  const parentId = entry.parentSessionId ?? entry.header?.parentSession;
  return origin === "subagent" || origin === "side" || Boolean(parentId);
}
function isRunningSubagentOf(entry, parentSessionId) {
  const origin = entry.origin ?? entry.header?.origin;
  const parentId = entry.parentSessionId ?? entry.header?.parentSession;
  return origin === "subagent" && parentId === parentSessionId && Boolean(entry.running);
}
function normalizeAllowedTargets(raw) {
  if (!Array.isArray(raw)) return [];
  const byApp = /* @__PURE__ */ new Map();
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item;
    const appId = typeof rec.appId === "string" ? rec.appId.trim() : "";
    if (!appId || !APP_ID_PATTERN.test(appId)) continue;
    if (!Array.isArray(rec.actions) || rec.actions.length === 0) {
      byApp.set(appId, void 0);
      continue;
    }
    const cleanActions = [...new Set(
      rec.actions.filter((a) => typeof a === "string").map((a) => a.trim()).filter(Boolean)
    )];
    if (cleanActions.length === 0) {
      byApp.set(appId, void 0);
      continue;
    }
    if (byApp.has(appId) && byApp.get(appId) === void 0) {
      continue;
    }
    const existing = byApp.get(appId) ?? [];
    byApp.set(appId, [.../* @__PURE__ */ new Set([...existing, ...cleanActions])]);
  }
  const out = [];
  for (const [appId, actions] of byApp.entries()) {
    out.push(actions && actions.length > 0 ? { appId, actions } : { appId });
  }
  return out;
}
function normalizePolicyOverride(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const rec = raw;
  const out = {};
  if (rec.actions && typeof rec.actions === "object" && !Array.isArray(rec.actions)) {
    const cleanActions = {};
    for (const [actionName, val] of Object.entries(rec.actions)) {
      if (!actionName.trim() || !val || typeof val !== "object" || Array.isArray(val)) continue;
      const flags = val;
      const patch = {};
      if (typeof flags.allowOtherApps === "boolean") patch.allowOtherApps = flags.allowOtherApps;
      if (typeof flags.allowDsh === "boolean") patch.allowDsh = flags.allowDsh;
      if (typeof flags.allowPlugins === "boolean") patch.allowPlugins = flags.allowPlugins;
      if (Object.keys(patch).length > 0) {
        cleanActions[actionName.trim()] = patch;
      }
    }
    if (Object.keys(cleanActions).length > 0) {
      out.actions = cleanActions;
    }
  }
  if (typeof rec.allowCallOtherApps === "boolean") {
    out.allowCallOtherApps = rec.allowCallOtherApps;
  }
  if (rec.callOtherAppsScope === "all" || rec.callOtherAppsScope === "selected") {
    out.callOtherAppsScope = rec.callOtherAppsScope;
  }
  if (Array.isArray(rec.allowedTargets)) {
    out.allowedTargets = normalizeAllowedTargets(rec.allowedTargets);
  }
  if (typeof rec.allowDshDelegation === "boolean") {
    out.allowDshDelegation = rec.allowDshDelegation;
  }
  return out;
}
function normalizeShortcutKey(shortcut) {
  return String(shortcut || "").trim().toLowerCase().replace(/\s+/g, "");
}
function normalizeHotkeyAction(action) {
  if (action === "toggle-floating" || action === "focus-app" || action === "workflow" || action === "custom") {
    return action;
  }
  return "toggle-floating";
}
var VALID_HOTKEY_INPUT_SOURCES = new Set(ALL_HOTKEY_INPUT_SOURCES);
function normalizeHotkeyInputs(raw) {
  if (!Array.isArray(raw)) return void 0;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!VALID_HOTKEY_INPUT_SOURCES.has(trimmed) || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out.length > 0 ? out : void 0;
}
function normalizeHotkeyStepKind(raw) {
  if (raw === "app-capability" || raw === "ai-prompt" || raw === "delegate-dsh" || raw === "clipboard-write" || raw === "open-app" || raw === "toggle-floating") {
    return raw;
  }
  return "app-capability";
}
function normalizeHotkeyWorkflowSteps(raw) {
  if (!Array.isArray(raw)) return void 0;
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item;
    const explicitKind = typeof rec.kind === "string" ? rec.kind.trim() : "";
    const kind = normalizeHotkeyStepKind(explicitKind || void 0);
    const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : void 0;
    if (kind === "app-capability") {
      const appId = typeof rec.appId === "string" ? rec.appId.trim() : "";
      const action = typeof rec.action === "string" ? rec.action.trim() : "";
      if (!appId || !action) continue;
      const input = rec.input && typeof rec.input === "object" && !Array.isArray(rec.input) ? rec.input : void 0;
      out.push({
        ...explicitKind ? { kind: "app-capability" } : {},
        appId,
        action,
        ...input ? { input } : {},
        ...label ? { label } : {}
      });
      continue;
    }
    if (kind === "ai-prompt") {
      const prompt = typeof rec.prompt === "string" ? rec.prompt.trim() : "";
      if (!prompt) continue;
      const systemPrompt = typeof rec.systemPrompt === "string" && rec.systemPrompt.trim() ? rec.systemPrompt.trim() : void 0;
      const role = rec.role === "auxiliary" || rec.role === "primary" ? rec.role : void 0;
      out.push({
        kind: "ai-prompt",
        prompt,
        ...systemPrompt ? { systemPrompt } : {},
        ...typeof rec.includeImages === "boolean" ? { includeImages: rec.includeImages } : {},
        ...typeof rec.showResult === "boolean" ? { showResult: rec.showResult } : {},
        ...role ? { role } : {},
        ...label ? { label } : {}
      });
      continue;
    }
    if (kind === "delegate-dsh") {
      const prompt = typeof rec.prompt === "string" ? rec.prompt.trim() : "";
      if (!prompt) continue;
      const title = typeof rec.title === "string" && rec.title.trim() ? rec.title.trim() : void 0;
      out.push({
        kind: "delegate-dsh",
        prompt,
        ...title ? { title } : {},
        ...typeof rec.includeImages === "boolean" ? { includeImages: rec.includeImages } : {},
        ...label ? { label } : {}
      });
      continue;
    }
    if (kind === "clipboard-write") {
      const text = typeof rec.text === "string" ? rec.text : "";
      if (!text.trim()) continue;
      out.push({
        kind: "clipboard-write",
        text,
        ...label ? { label } : {}
      });
      continue;
    }
    if (kind === "open-app" || kind === "toggle-floating") {
      const appId = typeof rec.appId === "string" ? rec.appId.trim() : "";
      if (!appId) continue;
      out.push({
        kind,
        appId,
        ...label ? { label } : {}
      });
    }
  }
  return out.length > 0 ? out : void 0;
}
function normalizeHotkeyPreCapture(raw) {
  return raw === "region" || raw === "screen" ? raw : void 0;
}
function normalizeHotkeyBinding(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw;
  const id = typeof rec.id === "string" ? rec.id.trim() : "";
  const rawAppId = typeof rec.appId === "string" ? rec.appId.trim() : "";
  const rawScope = rec.scope === "system" || rec.scope === "app" ? rec.scope : void 0;
  const scope = rawScope === "system" || rawAppId === SYSTEM_HOTKEY_APP_ID ? "system" : "app";
  const appId = scope === "system" ? SYSTEM_HOTKEY_APP_ID : rawAppId;
  const shortcut = typeof rec.shortcut === "string" ? rec.shortcut.trim() : "";
  if (!id || !appId || !shortcut) return null;
  const preCapture = normalizeHotkeyPreCapture(rec.preCapture);
  const builtin = rec.builtin === true ? true : void 0;
  const defaultShortcut = typeof rec.defaultShortcut === "string" && rec.defaultShortcut.trim() ? rec.defaultShortcut.trim() : void 0;
  const prompt = typeof rec.prompt === "string" && rec.prompt.trim() ? rec.prompt.trim() : void 0;
  const inputs = normalizeHotkeyInputs(rec.inputs);
  const steps = normalizeHotkeyWorkflowSteps(rec.steps);
  return {
    id,
    scope: resolveHotkeyScope({ scope, appId }),
    appId,
    shortcut,
    action: normalizeHotkeyAction(rec.action),
    label: typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : id,
    enabled: rec.enabled !== false,
    ...preCapture ? { preCapture } : {},
    ...builtin ? { builtin: true } : {},
    ...defaultShortcut ? { defaultShortcut } : {},
    ...prompt ? { prompt } : {},
    ...inputs ? { inputs } : {},
    ...steps ? { steps } : {}
  };
}
function normalizeModelChoice(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw;
  const provider = typeof rec.provider === "string" ? rec.provider.trim() : "";
  const model = typeof rec.model === "string" ? rec.model.trim() : "";
  if (!provider || !model) return null;
  const reasoningEffort = typeof rec.reasoningEffort === "string" && rec.reasoningEffort.trim() ? rec.reasoningEffort.trim() : void 0;
  return { provider, model, ...reasoningEffort ? { reasoningEffort } : {} };
}
function deriveFormFactor(manifest) {
  const runtime = manifest.runtime;
  const trayEnabled = Boolean(runtime?.tray?.enabled);
  const floatingEnabled = Boolean(runtime?.floating?.enabled);
  const showOnLaunch = runtime?.window?.showOnLaunch !== false;
  if (trayEnabled && !showOnLaunch) return "tray";
  if (floatingEnabled && !showOnLaunch) return "floating";
  if (trayEnabled && !runtime?.window) return "tray";
  if (floatingEnabled) return "floating";
  return "window";
}
function derivePrimaryShortcut(manifest) {
  const hotkey = manifest.runtime?.hotkeys?.find(
    (item) => typeof item?.shortcut === "string" && item.shortcut.trim().length > 0
  )?.shortcut;
  if (hotkey) return hotkey.trim();
  const floatingShortcut = manifest.runtime?.floating?.shortcut;
  if (typeof floatingShortcut === "string" && floatingShortcut.trim().length > 0) {
    return floatingShortcut.trim();
  }
  return void 0;
}
function resolvePluginRoot(startDir) {
  let current = startDir ? resolve5(startDir) : dirname3(fileURLToPath(import.meta.url));
  for (let i = 0; i < 6; i += 1) {
    const pkgPath = join6(current, "package.json");
    if (existsSync6(pkgPath)) {
      try {
        const parsed = JSON.parse(readFileSync5(pkgPath, "utf8"));
        if (parsed?.name === "dsh-app-center") {
          return current;
        }
      } catch {
      }
    }
    const parent = dirname3(current);
    if (parent === current) break;
    current = parent;
  }
  return resolve5(dirname3(fileURLToPath(import.meta.url)));
}
function isValidAppId(appId) {
  return typeof appId === "string" && APP_ID_PATTERN.test(appId);
}
function normalizePathSafe(p) {
  const abs = resolve5(p);
  try {
    return existsSync6(abs) ? realpathSync3(abs) : abs;
  } catch {
    return abs;
  }
}
function pathMatchesAppDir(cwd, appDirReal) {
  if (!cwd) return false;
  const cwdReal = normalizePathSafe(cwd);
  return cwdReal === appDirReal || cwdReal.startsWith(appDirReal + sep3);
}
function writeJsonFile(filePath, data, mode) {
  mkdirSync4(dirname3(filePath), { recursive: true });
  const text = JSON.stringify(data, null, 2) + "\n";
  writeFileSync4(filePath, text, { encoding: "utf8", mode });
  if (mode !== void 0) {
    try {
      chmodSync3(filePath, mode);
    } catch {
    }
  }
}
function readJsonFile(filePath, fallback) {
  if (!existsSync6(filePath)) return fallback;
  try {
    return JSON.parse(readFileSync5(filePath, "utf8"));
  } catch {
    return fallback;
  }
}
function slugifyAppId(input) {
  const ascii = input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
  if (ascii.length >= 2 && APP_ID_PATTERN.test(ascii)) {
    return ascii;
  }
  const suffix = `${Date.now().toString(36)}-${randomBytes2(2).toString("hex")}`;
  return `app-${suffix}`;
}
function deriveAppDisplayName(idea, explicitName) {
  const trimmedName = explicitName?.trim();
  if (trimmedName) return trimmedName.slice(0, 60);
  const firstLine = idea.trim().split(/\r?\n/)[0]?.replace(/^[「『"']|[」』"']$/g, "").trim();
  if (!firstLine) return "\u65B0\u5EFA APP";
  return firstLine.length > 24 ? `${firstLine.slice(0, 24)}\u2026` : firstLine;
}
function toEpochMs(val) {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const parsed = Date.parse(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}
var AppRegistry = class {
  dataDir;
  appsDir;
  applicationsDir;
  pluginRoot;
  statePath;
  tokensPath;
  sessionsPath;
  pendingNavPath;
  statCache = /* @__PURE__ */ new Map();
  constructor(options) {
    this.dataDir = resolve5(
      options?.dataDir ?? process.env.DSH_APP_CENTER_DIR ?? join6(homedir3(), ".dsh", "app-center")
    );
    this.appsDir = join6(this.dataDir, "apps");
    this.applicationsDir = resolve5(
      options?.applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join6(homedir3(), "Applications")
    );
    this.pluginRoot = resolve5(options?.pluginRoot ?? resolvePluginRoot());
    this.statePath = join6(this.dataDir, "state.json");
    this.tokensPath = join6(this.dataDir, "tokens.json");
    this.sessionsPath = join6(this.dataDir, "app-sessions.json");
    this.pendingNavPath = join6(this.dataDir, "pending-nav.json");
  }
  ensureDataDirs() {
    mkdirSync4(this.dataDir, { recursive: true });
    mkdirSync4(this.appsDir, { recursive: true });
  }
  getAppDir(appId) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    return join6(this.appsDir, appId);
  }
  /* ---------------- Mode & Global Policy State ---------------- */
  readHostState() {
    return readJsonFile(this.statePath, { mode: null, defaultCuaPolicy: "ask" });
  }
  getMode() {
    const state = this.readHostState();
    if (state.mode === "ordinary" || state.mode === "professional") {
      return state.mode;
    }
    return null;
  }
  setMode(mode) {
    if (mode !== "ordinary" && mode !== "professional") {
      throw new Error(`Invalid mode: "${String(mode)}"`);
    }
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      mode,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return mode;
  }
  getDefaultCuaPolicy() {
    const state = this.readHostState();
    return state.defaultCuaPolicy === "deny" ? "deny" : "ask";
  }
  setDefaultCuaPolicy(policy) {
    if (policy !== "ask" && policy !== "deny") {
      throw new Error(`Invalid defaultCuaPolicy: "${String(policy)}"`);
    }
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      defaultCuaPolicy: policy,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return policy;
  }
  getOnboardingCompletedVersion() {
    const state = this.readHostState();
    const v = state.onboardingCompletedVersion;
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }
  getPluginScopes() {
    const state = this.readHostState();
    return normalizePluginScopes(state.pluginScopes);
  }
  setPluginScopes(patch) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    const current = normalizePluginScopes(prev.pluginScopes);
    const next = normalizePluginScopes({
      betterPtc: patch.betterPtc ?? current.betterPtc,
      betterAsk: patch.betterAsk ?? current.betterAsk,
      visualChat: patch.visualChat ?? current.visualChat
    });
    writeJsonFile(this.statePath, {
      ...prev,
      pluginScopes: next,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return next;
  }
  /* ---------------- Per-APP Capability Exposure & Outbound Policies (state.json overlay) ---------------- */
  getAppCapabilityPolicyOverride(appId) {
    if (!isValidAppId(appId)) return {};
    const state = this.readHostState();
    const map = state.appCapabilityPolicies;
    if (!map || typeof map !== "object") return {};
    return normalizePolicyOverride(map[appId]);
  }
  setAppCapabilityPolicyOverride(appId, patch) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    this.ensureDataDirs();
    const prev = this.readHostState();
    const map = {
      ...prev.appCapabilityPolicies && typeof prev.appCapabilityPolicies === "object" ? prev.appCapabilityPolicies : {}
    };
    const existing = normalizePolicyOverride(map[appId]);
    const mergedActions = {
      ...existing.actions ?? {}
    };
    if (patch.actions && typeof patch.actions === "object") {
      for (const [actionName, actionPatch] of Object.entries(patch.actions)) {
        const key = actionName.trim();
        if (!key || !actionPatch || typeof actionPatch !== "object") continue;
        mergedActions[key] = {
          ...mergedActions[key] ?? {},
          ...typeof actionPatch.allowOtherApps === "boolean" ? { allowOtherApps: actionPatch.allowOtherApps } : {},
          ...typeof actionPatch.allowDsh === "boolean" ? { allowDsh: actionPatch.allowDsh } : {},
          ...typeof actionPatch.allowPlugins === "boolean" ? { allowPlugins: actionPatch.allowPlugins } : {}
        };
      }
    }
    const nextOverride = normalizePolicyOverride({
      ...existing,
      ...Object.keys(mergedActions).length > 0 ? { actions: mergedActions } : {},
      ...typeof patch.allowCallOtherApps === "boolean" ? { allowCallOtherApps: patch.allowCallOtherApps } : {},
      ...patch.callOtherAppsScope === "all" || patch.callOtherAppsScope === "selected" ? { callOtherAppsScope: patch.callOtherAppsScope } : {},
      ...Array.isArray(patch.allowedTargets) ? { allowedTargets: normalizeAllowedTargets(patch.allowedTargets) } : {},
      ...typeof patch.allowDshDelegation === "boolean" ? { allowDshDelegation: patch.allowDshDelegation } : {}
    });
    map[appId] = nextOverride;
    writeJsonFile(this.statePath, {
      ...prev,
      appCapabilityPolicies: map,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return nextOverride;
  }
  deleteAppCapabilityPolicyOverride(appId) {
    const prev = this.readHostState();
    const map = prev.appCapabilityPolicies;
    if (!map || typeof map !== "object" || !Object.hasOwn(map, appId)) return;
    const nextMap = { ...map };
    delete nextMap[appId];
    this.ensureDataDirs();
    writeJsonFile(this.statePath, {
      ...prev,
      appCapabilityPolicies: nextMap,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  resolveAppCapabilityPolicy(appId, manifestOverride) {
    const manifest = manifestOverride === void 0 ? this.readManifest(appId) : manifestOverride;
    const override = this.getAppCapabilityPolicyOverride(appId);
    const actions = {};
    for (const action of manifest?.provides?.actions ?? []) {
      actions[action.name] = resolveActionExposure(action, override.actions?.[action.name]);
    }
    const callOtherAppsScope = override.callOtherAppsScope === "selected" ? "selected" : "all";
    return {
      appId,
      actions,
      allowCallOtherApps: override.allowCallOtherApps !== false,
      callOtherAppsScope,
      allowedTargets: Array.isArray(override.allowedTargets) ? override.allowedTargets : [],
      allowDshDelegation: override.allowDshDelegation !== false
    };
  }
  /* ---------------- Centralized Global Hotkeys ---------------- */
  collectManifestDeclaredHotkeys() {
    const declared = /* @__PURE__ */ new Map();
    for (const appId of this.listAppIds()) {
      const manifest = this.readManifest(appId);
      if (!manifest) continue;
      let hasToggleFloating = false;
      if (Array.isArray(manifest.runtime?.hotkeys)) {
        for (const hk of manifest.runtime.hotkeys) {
          if (!hk || typeof hk.shortcut !== "string" || !hk.shortcut.trim()) continue;
          const hkId = `${manifest.id}:${(hk.id || "hotkey").trim()}`;
          const action = normalizeHotkeyAction(hk.action);
          const preCapture = normalizeHotkeyPreCapture(hk.preCapture);
          if (action === "toggle-floating") hasToggleFloating = true;
          declared.set(hkId, {
            defaultShortcut: hk.shortcut.trim(),
            ...preCapture ? { preCapture } : {}
          });
        }
      }
      const floatingShortcut = manifest.runtime?.floating?.shortcut?.trim();
      if (floatingShortcut && !hasToggleFloating) {
        declared.set(`${manifest.id}:toggle-floating`, { defaultShortcut: floatingShortcut });
      }
    }
    return declared;
  }
  listHotkeys() {
    const state = this.readHostState();
    if (!Array.isArray(state.hotkeys)) return [];
    const manifestDeclared = this.collectManifestDeclaredHotkeys();
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of state.hotkeys) {
      const norm = normalizeHotkeyBinding(item);
      if (!norm || seen.has(norm.id)) continue;
      seen.add(norm.id);
      const declared = manifestDeclared.get(norm.id);
      if (declared) {
        const preCapture = norm.preCapture ?? declared.preCapture;
        out.push({
          ...norm,
          builtin: true,
          defaultShortcut: norm.defaultShortcut ?? declared.defaultShortcut,
          ...preCapture ? { preCapture } : {}
        });
      } else {
        out.push(norm);
      }
    }
    return out;
  }
  writeHotkeys(hotkeys) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      hotkeys,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return hotkeys;
  }
  setHotkey(binding) {
    const norm = normalizeHotkeyBinding(binding);
    if (!norm) {
      throw new Error("Invalid hotkey binding: id, appId, and shortcut are required.");
    }
    const existing = this.listHotkeys();
    const idx = existing.findIndex((h) => h.id === norm.id);
    const prevBinding = idx >= 0 ? existing[idx] : void 0;
    const manifestDeclared = this.collectManifestDeclaredHotkeys().get(norm.id);
    const isBuiltin = prevBinding?.builtin === true || Boolean(manifestDeclared);
    const preservedDefault = prevBinding?.defaultShortcut ?? manifestDeclared?.defaultShortcut ?? norm.defaultShortcut;
    const preservedPreCapture = norm.preCapture ?? prevBinding?.preCapture ?? manifestDeclared?.preCapture;
    const finalBinding = {
      ...norm,
      ...isBuiltin ? { builtin: true } : {},
      ...preservedDefault ? { defaultShortcut: preservedDefault } : {},
      ...preservedPreCapture ? { preCapture: preservedPreCapture } : {}
    };
    const conflicts = [];
    const normKey = normalizeShortcutKey(finalBinding.shortcut);
    if (finalBinding.enabled) {
      for (const other of existing) {
        if (other.id === finalBinding.id || !other.enabled) continue;
        if (normalizeShortcutKey(other.shortcut) === normKey) {
          conflicts.push({
            id: finalBinding.id,
            shortcut: finalBinding.shortcut,
            error: `Shortcut "${finalBinding.shortcut}" conflicts with "${other.label}" (${other.appId}).`
          });
        }
      }
    }
    const next = [...existing];
    if (idx >= 0) next[idx] = finalBinding;
    else next.push(finalBinding);
    this.writeHotkeys(next);
    return { binding: finalBinding, hotkeys: next, conflicts };
  }
  removeHotkey(id) {
    const existing = this.listHotkeys();
    const target = existing.find((h) => h.id === id);
    if (target?.builtin === true) {
      throw new RemoteError2(
        "app-center/forbidden",
        "Built-in app shortcuts cannot be deleted; disable them instead.",
        { reason: "builtin-hotkey" }
      );
    }
    const next = existing.filter((h) => h.id !== id);
    if (next.length === existing.length) {
      return { removed: false, hotkeys: existing };
    }
    this.writeHotkeys(next);
    return { removed: true, hotkeys: next };
  }
  removeHotkeysForApp(appId) {
    const existing = this.listHotkeys();
    const next = existing.filter((h) => h.appId !== appId);
    if (next.length !== existing.length) {
      this.writeHotkeys(next);
    }
    return next;
  }
  /**
   * Registers default hotkeys declared in an app's `app.json` (`runtime.hotkeys` and
   * `runtime.floating.shortcut`) without overriding existing user-edited bindings.
   * Marks them `builtin: true` with `defaultShortcut` (also retroactively upgrading legacy entries).
   * Conflicting shortcuts are added disabled and reported cleanly without throwing.
   */
  registerDefaultHotkeysForApp(manifest) {
    const existing = this.listHotkeys();
    const indexById = new Map(existing.map((h, i) => [h.id, i]));
    const usedEnabledShortcuts = new Set(
      existing.filter((h) => h.enabled).map((h) => normalizeShortcutKey(h.shortcut))
    );
    const declared = [];
    if (Array.isArray(manifest.runtime?.hotkeys)) {
      for (const hk of manifest.runtime.hotkeys) {
        if (!hk || typeof hk.shortcut !== "string" || !hk.shortcut.trim()) continue;
        const hkId = `${manifest.id}:${(hk.id || "hotkey").trim()}`;
        const action = normalizeHotkeyAction(hk.action);
        const shortcut = hk.shortcut.trim();
        const preCapture = normalizeHotkeyPreCapture(hk.preCapture);
        declared.push({
          id: hkId,
          scope: "app",
          appId: manifest.id,
          shortcut,
          defaultShortcut: shortcut,
          builtin: true,
          action,
          label: hk.label?.trim() || `${manifest.name} \xB7 ${hk.id || "\u5FEB\u6377\u952E"}`,
          enabled: true,
          ...preCapture ? { preCapture } : {}
        });
      }
    }
    const floatingShortcut = manifest.runtime?.floating?.shortcut?.trim();
    if (floatingShortcut && !declared.some((d) => d.action === "toggle-floating")) {
      declared.push({
        id: `${manifest.id}:toggle-floating`,
        scope: "app",
        appId: manifest.id,
        shortcut: floatingShortcut,
        defaultShortcut: floatingShortcut,
        builtin: true,
        action: "toggle-floating",
        label: `${manifest.name} \xB7 \u60AC\u6D6E\u80F6\u56CA`,
        enabled: true
      });
    }
    const added = [];
    const conflicts = [];
    const next = [...existing];
    let mutated = false;
    for (const candidate of declared) {
      const existingIdx = indexById.get(candidate.id);
      if (existingIdx !== void 0) {
        const cur = next[existingIdx];
        const needsPreCaptureSync = candidate.preCapture !== void 0 && cur.preCapture !== candidate.preCapture;
        if (!cur.builtin || cur.defaultShortcut !== candidate.defaultShortcut || needsPreCaptureSync) {
          next[existingIdx] = {
            ...cur,
            builtin: true,
            defaultShortcut: candidate.defaultShortcut,
            ...candidate.preCapture ? { preCapture: candidate.preCapture } : {}
          };
          mutated = true;
        }
        continue;
      }
      const key = normalizeShortcutKey(candidate.shortcut);
      if (usedEnabledShortcuts.has(key)) {
        const disabledCandidate = { ...candidate, enabled: false };
        conflicts.push({
          id: candidate.id,
          shortcut: candidate.shortcut,
          error: `Default shortcut "${candidate.shortcut}" is already used by another binding.`
        });
        next.push(disabledCandidate);
        added.push(disabledCandidate);
        mutated = true;
      } else {
        usedEnabledShortcuts.add(key);
        next.push(candidate);
        added.push(candidate);
        mutated = true;
      }
      indexById.set(candidate.id, next.length - 1);
    }
    if (mutated) {
      this.writeHotkeys(next);
    }
    return { added, conflicts, hotkeys: next };
  }
  syncAllAppDefaultHotkeys() {
    const allConflicts = [];
    for (const appId of this.listAppIds()) {
      const manifest = this.readManifest(appId);
      if (!manifest) continue;
      const res = this.registerDefaultHotkeysForApp(manifest);
      allConflicts.push(...res.conflicts);
    }
    return { hotkeys: this.listHotkeys(), conflicts: allConflicts };
  }
  getAppModelsConfig() {
    const state = this.readHostState();
    return {
      primary: normalizeModelChoice(state.appModels?.primary),
      auxiliary: normalizeModelChoice(state.appModels?.auxiliary)
    };
  }
  setAppModelsConfig(patch) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    const current = this.getAppModelsConfig();
    const next = {
      primary: patch.primary === void 0 ? current.primary : normalizeModelChoice(patch.primary),
      auxiliary: patch.auxiliary === void 0 ? current.auxiliary : normalizeModelChoice(patch.auxiliary)
    };
    writeJsonFile(this.statePath, {
      ...prev,
      appModels: next,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return next;
  }
  getLlmMaxConcurrency() {
    const state = this.readHostState();
    return normalizeLlmMaxConcurrency(state.llmMaxConcurrency);
  }
  setLlmMaxConcurrency(value) {
    const clamped = normalizeLlmMaxConcurrency(value);
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      llmMaxConcurrency: clamped,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return clamped;
  }
  completeOnboarding(params) {
    if (params.mode !== "ordinary" && params.mode !== "professional") {
      throw new Error(`Invalid mode: "${String(params.mode)}"`);
    }
    const version = typeof params.version === "number" && Number.isFinite(params.version) && params.version >= 1 ? Math.floor(params.version) : 1;
    const scopes = normalizePluginScopes(params.pluginScopes);
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      mode: params.mode,
      onboardingCompletedVersion: version,
      pluginScopes: scopes,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return {
      onboardingCompletedVersion: version,
      mode: params.mode,
      pluginScopes: scopes
    };
  }
  /* ---------------- Cross-Window Pending Navigation Intents ---------------- */
  writePendingNav(nav) {
    this.ensureDataDirs();
    const record = {
      ...nav,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeJsonFile(this.pendingNavPath, record);
    return record;
  }
  peekPendingNav() {
    const raw = readJsonFile(this.pendingNavPath, null);
    if (!raw || typeof raw !== "object" || typeof raw.view !== "string") return null;
    const ageMs = Date.now() - toEpochMs(raw.createdAt);
    if (ageMs > 5 * 6e4) {
      try {
        rmSync4(this.pendingNavPath, { force: true });
      } catch {
      }
      return null;
    }
    return raw;
  }
  consumePendingNav() {
    const nav = this.peekPendingNav();
    if (existsSync6(this.pendingNavPath)) {
      try {
        rmSync4(this.pendingNavPath, { force: true });
      } catch {
      }
    }
    return nav;
  }
  /* ---------------- Per-App Bridge Tokens (0600) ---------------- */
  readTokens() {
    return readJsonFile(this.tokensPath, {});
  }
  writeTokens(tokens) {
    this.ensureDataDirs();
    writeJsonFile(this.tokensPath, tokens, 384);
  }
  getOrCreateToken(appId) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    const tokens = this.readTokens();
    const existing = tokens[appId];
    if (typeof existing === "string" && existing.length >= 32) {
      return existing;
    }
    const generated = randomBytes2(32).toString("base64url");
    tokens[appId] = generated;
    this.writeTokens(tokens);
    return generated;
  }
  verifyToken(appId, candidateToken) {
    if (!isValidAppId(appId) || typeof candidateToken !== "string" || !candidateToken) {
      return false;
    }
    const tokens = this.readTokens();
    const expected = tokens[appId];
    if (typeof expected !== "string" || !expected) {
      return false;
    }
    const expectedBuf = Buffer.from(expected, "utf8");
    const candidateBuf = Buffer.from(candidateToken, "utf8");
    if (expectedBuf.length !== candidateBuf.length) {
      return false;
    }
    return timingSafeEqual2(expectedBuf, candidateBuf);
  }
  /* ---------------- Manifest Read / Write ---------------- */
  readManifest(appId) {
    if (!isValidAppId(appId)) return null;
    const manifestPath = join6(this.appsDir, appId, "app.json");
    if (!existsSync6(manifestPath)) return null;
    try {
      const raw = JSON.parse(readFileSync5(manifestPath, "utf8"));
      if (!raw || typeof raw !== "object") return null;
      const schemaVersion = raw.schemaVersion === 2 ? 2 : 1;
      const settings = normalizeAppSettingsSchema(raw.settings);
      const packageName = typeof raw.packageName === "string" && raw.packageName.trim() ? raw.packageName.trim() : void 0;
      const settingsEntry = typeof raw.settingsEntry === "string" && raw.settingsEntry.trim() ? raw.settingsEntry.trim() : void 0;
      return {
        schemaVersion,
        id: typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : appId,
        name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : appId,
        description: typeof raw.description === "string" ? raw.description : "",
        version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "0.1.0",
        icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
        ...packageName ? { packageName } : {},
        displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" || raw.displayMode === "floating" ? raw.displayMode : void 0,
        hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
        source: raw.source && typeof raw.source === "object" ? raw.source : void 0,
        category: typeof raw.category === "string" ? raw.category : void 0,
        highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        mode: raw.mode === "ordinary" || raw.mode === "professional" ? raw.mode : void 0,
        runtime: raw.runtime ?? {
          type: "native-shell",
          entry: "ui/index.html",
          window: { width: 960, height: 680, showOnLaunch: true }
        },
        capabilities: normalizeCapabilities(raw.capabilities),
        permissions: {
          cuaPolicy: raw.permissions?.cuaPolicy === "allow_always" || raw.permissions?.cuaPolicy === "deny" ? raw.permissions.cuaPolicy : "ask"
        },
        ...normalizeProvidesConfig(raw.provides) ? { provides: normalizeProvidesConfig(raw.provides) } : {},
        ...settings ? { settings } : {},
        ...settingsEntry ? { settingsEntry } : {}
      };
    } catch {
      return null;
    }
  }
  writeManifest(appId, manifest) {
    const appDir = this.getAppDir(appId);
    mkdirSync4(appDir, { recursive: true });
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const normalized = {
      ...manifest,
      schemaVersion: 2,
      id: appId,
      capabilities: normalizeCapabilities(manifest.capabilities),
      permissions: {
        cuaPolicy: manifest.permissions?.cuaPolicy ?? "ask"
      },
      createdAt: manifest.createdAt ?? now,
      updatedAt: now
    };
    writeJsonFile(join6(appDir, "app.json"), normalized);
    return normalized;
  }
  listAppIds() {
    if (!existsSync6(this.appsDir)) return [];
    const entries = readdirSync3(this.appsDir, { withFileTypes: true });
    const ids = [];
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (!isValidAppId(entry.name)) continue;
      if (existsSync6(join6(this.appsDir, entry.name, "app.json"))) {
        ids.push(entry.name);
      }
    }
    return ids.sort();
  }
  /* ---------------- Draft Creation ---------------- */
  createDraftApp(params) {
    this.ensureDataDirs();
    const displayName = deriveAppDisplayName(params.idea, params.name);
    let baseId = slugifyAppId(params.name?.trim() || displayName);
    let appId = baseId;
    let attempt = 2;
    while (existsSync6(join6(this.appsDir, appId))) {
      appId = `${baseId.slice(0, 50)}-${attempt}`;
      attempt += 1;
    }
    const appDir = this.getAppDir(appId);
    mkdirSync4(appDir, { recursive: true });
    const templateDir = join6(this.pluginRoot, "templates", "app");
    if (existsSync6(templateDir)) {
      cpSync(templateDir, appDir, { recursive: true, force: true });
    }
    for (const sdkFile of [
      "dsh-app-sdk.js",
      "dsh-app-sdk.mjs",
      "dsh-app-sdk.d.ts",
      "dsh-ui.css",
      "dsh-ui.js",
      "dsh-quick-edit.js"
    ]) {
      const sdkSrc = join6(this.pluginRoot, "sdk", sdkFile);
      if (existsSync6(sdkSrc)) {
        const sdkDestDir = join6(appDir, "sdk");
        mkdirSync4(sdkDestDir, { recursive: true });
        cpSync(sdkSrc, join6(sdkDestDir, sdkFile), { force: true });
      }
    }
    mkdirSync4(join6(appDir, "src"), { recursive: true });
    mkdirSync4(join6(appDir, "ui"), { recursive: true });
    mkdirSync4(join6(appDir, "scripts"), { recursive: true });
    writeJsonFile(join6(appDir, "tsconfig.json"), {
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "bundler",
        moduleDetection: "force",
        jsx: "react-jsx",
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        isolatedModules: true,
        verbatimModuleSyntax: true
      },
      include: ["src/**/*.ts", "src/**/*.tsx", "src/**/*.d.ts"]
    });
    writeJsonFile(join6(appDir, "package.json"), {
      name: appId,
      version: "0.1.0",
      private: true,
      type: "module",
      description: params.idea.trim().slice(0, 200),
      scripts: {
        build: "node scripts/build.mjs",
        typecheck: "node scripts/build.mjs --typecheck-only",
        check: "node scripts/build.mjs --check"
      },
      dependencies: {
        "dsh-app-center-ui": "^0.1.0",
        "lucide-react": "^1.96.0",
        react: "^19.0.0",
        "react-dom": "^19.0.0"
      },
      devDependencies: {
        "@types/react": "^19.0.0",
        "@types/react-dom": "^19.0.0",
        esbuild: "^0.25.0",
        typescript: "^5.8.0"
      }
    });
    const templateBuildPath = join6(this.pluginRoot, "templates", "app", "scripts", "build.mjs");
    if (existsSync6(templateBuildPath)) {
      const buildScript = readFileSync5(templateBuildPath, "utf8").replace(
        "__DSH_APP_CENTER_PLUGIN_ROOT_FALLBACK__",
        this.pluginRoot
      );
      writeFileSync4(join6(appDir, "scripts", "build.mjs"), buildScript, "utf8");
    }
    if (!existsSync6(join6(appDir, "src", "css.d.ts"))) {
      writeFileSync4(
        join6(appDir, "src", "css.d.ts"),
        `declare module '*.css' {
  const styles: Record<string, string>
  export default styles
}
`,
        "utf8"
      );
    }
    const safeHtmlName = displayName.replace(/[<>&"]/g, "");
    const indexHtmlPath = join6(appDir, "ui", "index.html");
    if (existsSync6(indexHtmlPath)) {
      const html = readFileSync5(indexHtmlPath, "utf8").replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${safeHtmlName}</title>`
      );
      writeFileSync4(indexHtmlPath, html, "utf8");
    } else {
      writeFileSync4(
        indexHtmlPath,
        `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeHtmlName}</title>
  <link rel="stylesheet" href="/sdk/dsh-ui.css" />
  <link rel="stylesheet" href="./dist/main.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <div id="root"></div>
  <script src="/sdk/dsh-app-sdk.js"></script>
  <script src="/sdk/dsh-ui.js"></script>
  <script src="./dist/main.js"></script>
</body>
</html>
`,
        "utf8"
      );
    }
    if (!existsSync6(join6(appDir, "src", "main.ts"))) {
      writeFileSync4(
        join6(appDir, "src", "main.ts"),
        `/**
 * ${safeHtmlName} \u2014 Main entrypoint (strict TypeScript).
 */
const root = document.getElementById('root') || document.getElementById('app')

function render(): void {
  if (!root) return
  root.innerHTML = \`
    <section class="dsh-tray">
      <div class="dsh-card" style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:15px;font-weight:600;color:var(--ui-ink-1);">${safeHtmlName}</div>
        <p style="margin:0;font-size:13px;color:var(--ui-ink-2);">TypeScript \u5DE5\u7A0B\u5DF2\u5C31\u7EEA\u3002</p>
      </div>
    </section>
  \`
}

render()
export {}
`,
        "utf8"
      );
    }
    writeFileSync4(
      join6(appDir, ".gitignore"),
      `node_modules/
ui/dist/
data/
.dsh-feedback/
prototypes/
.tsconfig.dsh-check*.json
.DS_Store
*.log
`,
      "utf8"
    );
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const manifest = {
      schemaVersion: 2,
      id: appId,
      name: displayName,
      description: params.idea.trim().slice(0, 200),
      version: "0.1.0",
      icon: "icon.svg",
      displayMode: params.displayMode ?? "sidebar",
      hasMainView: true,
      source: {
        kind: "created",
        installedAt: now,
        updatedAt: now
      },
      createdAt: now,
      updatedAt: now,
      mode: params.mode ?? this.getMode() ?? "ordinary",
      runtime: {
        type: "native-shell",
        entry: "ui/index.html",
        window: {
          width: 980,
          height: 680,
          minWidth: 680,
          minHeight: 480,
          resizable: true,
          showOnLaunch: true,
          title: displayName,
          titleBarStyle: "hiddenInset",
          quickEdit: true
        },
        tray: {
          enabled: false,
          tooltip: displayName,
          hideOnClose: true
        },
        hotkeys: []
      },
      capabilities: normalizeCapabilities({
        agent: true,
        workspace: true
      }),
      permissions: {
        cuaPolicy: "ask"
      }
    };
    const saved = this.writeManifest(appId, manifest);
    const appToken = this.getOrCreateToken(appId);
    if (!existsSync6(join6(appDir, ".git"))) {
      try {
        const res = spawnSync3("git", ["init", "-b", "main"], { cwd: appDir, encoding: "utf8", timeout: 3e3 });
        if (res.status !== 0) {
          spawnSync3("git", ["init"], { cwd: appDir, encoding: "utf8", timeout: 3e3 });
        }
      } catch {
      }
    }
    return { appId, appDir, manifest: saved, appToken };
  }
  /* ---------------- Metadata & Display Mode Editing ---------------- */
  updateAppMeta(params, options) {
    const manifest = this.readManifest(params.appId);
    if (!manifest) {
      throw new Error(`App not found: "${params.appId}"`);
    }
    const appDir = this.getAppDir(params.appId);
    const oldName = manifest.name;
    const oldBundlePath = getBundlePath(oldName, manifest.id, this.applicationsDir);
    const oldBundleInstalled = existsSync6(oldBundlePath);
    let nextName = manifest.name;
    if (typeof params.name === "string") {
      const trimmed = params.name.trim().slice(0, 64);
      if (!trimmed) {
        throw new Error("App name cannot be empty.");
      }
      nextName = trimmed;
    }
    let nextDescription = manifest.description;
    if (typeof params.description === "string") {
      nextDescription = params.description.trim().slice(0, 500);
    }
    let nextIcon = manifest.icon;
    let iconChanged = false;
    if (typeof params.iconSvg === "string" && params.iconSvg.trim()) {
      const svg = params.iconSvg.trim();
      if (!svg.includes("<svg") || /<script\b/i.test(svg)) {
        throw new Error("Invalid iconSvg: must contain <svg> and no <script>.");
      }
      if (Buffer.byteLength(svg, "utf8") > 128 * 1024) {
        throw new Error("iconSvg exceeds 128 KiB limit.");
      }
      writeFileSync4(join6(appDir, "icon.svg"), svg, "utf8");
      nextIcon = "icon.svg";
      iconChanged = true;
    } else if (typeof params.iconDataUrl === "string" && params.iconDataUrl.trim()) {
      const m = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(
        params.iconDataUrl.trim()
      );
      if (!m) {
        throw new Error("Invalid iconDataUrl: expected base64 PNG/JPEG/WebP data URL.");
      }
      const ext = m[1] === "jpeg" ? "jpg" : m[1];
      const buf = Buffer.from(m[2].replace(/\s+/g, ""), "base64");
      if (buf.length === 0 || buf.length > 1024 * 1024) {
        throw new Error("iconDataUrl decoded size must be between 1 byte and 1 MiB.");
      }
      const filename = `icon.${ext}`;
      writeFileSync4(join6(appDir, filename), buf);
      nextIcon = filename;
      iconChanged = true;
    }
    const hasMainView = deriveHasMainView(manifest);
    let nextDisplayMode = resolveDisplayMode(manifest, oldBundleInstalled);
    if (params.displayMode === "sidebar" || params.displayMode === "app" || params.displayMode === "both" || params.displayMode === "floating") {
      if (hasMainView) {
        nextDisplayMode = params.displayMode;
      } else {
        nextDisplayMode = params.displayMode === "floating" || nextDisplayMode === "floating" ? "floating" : "app";
      }
    }
    const nextManifest = {
      ...manifest,
      name: nextName,
      description: nextDescription,
      icon: nextIcon,
      displayMode: nextDisplayMode,
      hasMainView,
      runtime: manifest.runtime ? {
        ...manifest.runtime,
        window: manifest.runtime.window ? { ...manifest.runtime.window, title: nextName } : void 0,
        tray: manifest.runtime.tray ? { ...manifest.runtime.tray, tooltip: nextName } : void 0
      } : void 0
    };
    const saved = this.writeManifest(params.appId, nextManifest);
    const newBundlePath = getBundlePath(saved.name, saved.id, this.applicationsDir);
    const quitFn = options?.quitRunningApp ?? quitRunningApp;
    const wantsBundle = nextDisplayMode === "app" || nextDisplayMode === "both";
    if (!wantsBundle) {
      if (existsSync6(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath);
        } catch {
        }
        uninstallBundle(oldBundlePath, this.applicationsDir);
      }
      if (newBundlePath !== oldBundlePath && existsSync6(newBundlePath)) {
        try {
          quitFn(saved.id, newBundlePath);
        } catch {
        }
        uninstallBundle(newBundlePath, this.applicationsDir);
      }
    } else {
      const nameChanged = oldBundlePath !== newBundlePath;
      if (nameChanged && existsSync6(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath);
        } catch {
        }
        uninstallBundle(oldBundlePath, this.applicationsDir);
      }
      if (!existsSync6(newBundlePath) || nameChanged || iconChanged) {
        if (existsSync6(newBundlePath)) {
          try {
            quitFn(saved.id, newBundlePath);
          } catch {
          }
        }
        const token = this.getOrCreateToken(saved.id);
        packageApp(appDir, saved, token, {
          applicationsDir: this.applicationsDir,
          dataDir: this.dataDir,
          pluginRoot: this.pluginRoot,
          shellBinaryPath: options?.shellBinaryPath,
          skipCodesign: options?.skipCodesign
        });
      }
    }
    return saved;
  }
  /* ---------------- Per-App Declarative Settings (`<appDir>/data/settings.json`) ---------------- */
  getAppSettingsPath(appId) {
    return join6(this.getAppDir(appId), "data", "settings.json");
  }
  getAppSettings(appId) {
    const manifest = this.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const schema = manifest.settings ?? [];
    const settingsPath = this.getAppSettingsPath(appId);
    const rawStored = readJsonFile(settingsPath, {});
    const stored = rawStored && typeof rawStored === "object" && !Array.isArray(rawStored) ? rawStored : {};
    const merged = { ...stored };
    for (const field of schema) {
      if (merged[field.key] === void 0 && field.default !== void 0) {
        merged[field.key] = field.default;
      }
    }
    return {
      schema,
      values: merged,
      ...manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {}
    };
  }
  updateAppSettings(appId, patch) {
    const manifest = this.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
      throw new Error("Settings patch must be a plain object.");
    }
    const schema = manifest.settings ?? [];
    const fieldByKey = new Map(schema.map((f) => [f.key, f]));
    const settingsPath = this.getAppSettingsPath(appId);
    const rawStored = readJsonFile(settingsPath, {});
    const nextStored = rawStored && typeof rawStored === "object" && !Array.isArray(rawStored) ? { ...rawStored } : {};
    const changedKeys = [];
    for (const [rawKey, rawVal] of Object.entries(patch)) {
      const key = rawKey.trim();
      if (!key || key === "__proto__" || key === "constructor" || key === "prototype") continue;
      if (rawVal === void 0) continue;
      if (rawVal === null) {
        if (Object.hasOwn(nextStored, key)) {
          delete nextStored[key];
          changedKeys.push(key);
        }
        continue;
      }
      const field = fieldByKey.get(key);
      let coerced = rawVal;
      if (field) {
        if (field.type === "boolean") {
          coerced = Boolean(rawVal);
        } else if (field.type === "number") {
          const n = typeof rawVal === "number" ? rawVal : Number(rawVal);
          if (!Number.isFinite(n)) continue;
          let bounded = n;
          if (typeof field.min === "number" && bounded < field.min) bounded = field.min;
          if (typeof field.max === "number" && bounded > field.max) bounded = field.max;
          coerced = bounded;
        } else if (field.type === "select" || field.type === "text" || field.type === "path") {
          coerced = typeof rawVal === "string" ? rawVal : String(rawVal);
        }
      }
      if (JSON.stringify(nextStored[key]) !== JSON.stringify(coerced)) {
        nextStored[key] = coerced;
        changedKeys.push(key);
      }
    }
    writeJsonFile(settingsPath, nextStored);
    const { values } = this.getAppSettings(appId);
    return { values, changedKeys };
  }
  /* ---------------- Pending Upstream Plugin Upgrades (`state.json`) ---------------- */
  getPendingUpgrade(appId) {
    if (!isValidAppId(appId)) return null;
    const state = this.readHostState();
    const map = state.pendingUpgrades;
    if (!map || typeof map !== "object") return null;
    const entry = map[appId];
    if (!entry || typeof entry !== "object") return null;
    if (typeof entry.fromVersion !== "string" || typeof entry.toVersion !== "string" || typeof entry.packageName !== "string" || typeof entry.upstreamDir !== "string" || typeof entry.baselineCommit !== "string") {
      return null;
    }
    return {
      fromVersion: entry.fromVersion,
      toVersion: entry.toVersion,
      packageName: entry.packageName,
      upstreamDir: entry.upstreamDir,
      baselineCommit: entry.baselineCommit,
      detectedAt: typeof entry.detectedAt === "string" ? entry.detectedAt : (/* @__PURE__ */ new Date()).toISOString(),
      changedFiles: Array.isArray(entry.changedFiles) ? entry.changedFiles.filter((f) => typeof f === "string") : [],
      ...entry.dismissed === true ? { dismissed: true } : {}
    };
  }
  setPendingUpgrade(appId, info) {
    if (!isValidAppId(appId)) return;
    this.ensureDataDirs();
    const prev = this.readHostState();
    const nextMap = {
      ...prev.pendingUpgrades && typeof prev.pendingUpgrades === "object" ? prev.pendingUpgrades : {}
    };
    if (info === null) {
      if (!Object.hasOwn(nextMap, appId)) return;
      delete nextMap[appId];
    } else {
      nextMap[appId] = info;
    }
    writeJsonFile(this.statePath, {
      ...prev,
      pendingUpgrades: nextMap,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  dismissPendingUpgrade(appId) {
    const existing = this.getPendingUpgrade(appId);
    if (!existing) return null;
    const updated = { ...existing, dismissed: true };
    this.setPendingUpgrade(appId, updated);
    return updated;
  }
  /* ---------------- Capabilities & CUA Policy ---------------- */
  updateCapabilities(appId, patch, cuaPolicy) {
    const manifest = this.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const mergedCaps = {
      ...normalizeCapabilities(manifest.capabilities),
      ...patch
    };
    const nextManifest = {
      ...manifest,
      capabilities: mergedCaps,
      permissions: {
        cuaPolicy: cuaPolicy ?? manifest.permissions?.cuaPolicy ?? "ask"
      }
    };
    return this.writeManifest(appId, nextManifest);
  }
  setCuaPolicy(appId, policy) {
    const manifest = this.readManifest(appId);
    if (!manifest) return;
    this.writeManifest(appId, {
      ...manifest,
      permissions: {
        cuaPolicy: policy
      }
    });
  }
  /* ---------------- Session Role Tags & Discovery ---------------- */
  readSessionTags() {
    return readJsonFile(this.sessionsPath, {});
  }
  writeSessionTags(tags) {
    this.ensureDataDirs();
    writeJsonFile(this.sessionsPath, tags);
  }
  tagSession(sessionId, appId, role, presetId, meta) {
    if (!sessionId || appId !== APP_CENTER_HUB_APP_ID && !isValidAppId(appId)) return null;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const cleanedTitle = meta?.title !== void 0 ? cleanSessionTitle(meta.title) : "";
    const nextMessageCount = typeof meta?.messageCount === "number" && Number.isFinite(meta.messageCount) && meta.messageCount >= 0 ? Math.floor(meta.messageCount) : prev?.messageCount;
    const record = {
      appId,
      role,
      presetId: presetId ?? prev?.presetId,
      scopeKey: meta?.scopeKey !== void 0 ? meta.scopeKey : prev?.scopeKey,
      title: cleanedTitle || prev?.title,
      initialPrompt: meta?.initialPrompt?.trim() || prev?.initialPrompt,
      hidden: meta?.hidden !== void 0 ? meta.hidden : prev?.hidden ?? role === "runtime",
      preview: meta?.preview !== void 0 ? meta.preview : prev?.preview,
      ...meta?.pinned !== void 0 ? { pinned: Boolean(meta.pinned) } : prev?.pinned !== void 0 ? { pinned: Boolean(prev.pinned) } : {},
      ...nextMessageCount !== void 0 ? { messageCount: nextMessageCount } : {},
      createdAt: prev?.createdAt ?? now,
      updatedAt: now
    };
    tags[sessionId] = record;
    this.writeSessionTags(tags);
    return record;
  }
  getSessionTag(sessionId) {
    if (!sessionId) return null;
    const tags = this.readSessionTags();
    return tags[sessionId] ?? null;
  }
  updateSessionTag(sessionId, patch) {
    if (!sessionId) return null;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    if (!prev) return null;
    const onlyPinnedChanged = patch.pinned !== void 0 && patch.title === void 0 && patch.scopeKey === void 0 && patch.preview === void 0 && patch.hidden === void 0 && patch.messageCount === void 0;
    const nextMessageCount = typeof patch.messageCount === "number" && Number.isFinite(patch.messageCount) && patch.messageCount >= 0 ? Math.floor(patch.messageCount) : void 0;
    const next = {
      ...prev,
      ...patch.title !== void 0 ? { title: cleanSessionTitle(patch.title) } : {},
      ...patch.scopeKey !== void 0 ? { scopeKey: patch.scopeKey } : {},
      ...patch.preview !== void 0 ? { preview: patch.preview } : {},
      ...patch.hidden !== void 0 ? { hidden: patch.hidden } : {},
      ...patch.pinned !== void 0 ? { pinned: Boolean(patch.pinned) } : {},
      ...nextMessageCount !== void 0 ? { messageCount: nextMessageCount } : {},
      updatedAt: onlyPinnedChanged ? prev.updatedAt ?? prev.createdAt : (/* @__PURE__ */ new Date()).toISOString()
    };
    tags[sessionId] = next;
    this.writeSessionTags(tags);
    return next;
  }
  deleteSessionTag(sessionId) {
    if (!sessionId) return false;
    const tags = this.readSessionTags();
    if (!Object.hasOwn(tags, sessionId)) return false;
    delete tags[sessionId];
    this.writeSessionTags(tags);
    return true;
  }
  dismissHubSession(sessionId) {
    if (!sessionId) return false;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    const now = (/* @__PURE__ */ new Date()).toISOString();
    tags[sessionId] = prev ? { ...prev, dismissed: true, pinned: false, updatedAt: now } : {
      appId: APP_CENTER_HUB_APP_ID,
      role: "build",
      hidden: false,
      dismissed: true,
      createdAt: now,
      updatedAt: now
    };
    this.writeSessionTags(tags);
    return true;
  }
  listHiddenSessionIds() {
    const tags = this.readSessionTags();
    const ids = [];
    for (const [sid, rec] of Object.entries(tags)) {
      if (!rec) continue;
      if (rec.delegated === true || rec.hidden === false) continue;
      if (rec.hidden === true || rec.hidden === void 0 && rec.role === "runtime") {
        ids.push(sid);
      }
    }
    return ids;
  }
  tagDelegatedSession(sessionId, appId, info) {
    if (!sessionId || !isValidAppId(appId) && appId !== SYSTEM_HOTKEY_APP_ID) return null;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      appId,
      role: "runtime",
      presetId: info.preset || prev?.presetId || "ptc",
      title: cleanSessionTitle(info.title) || prev?.title || "DSH \u7814\u7A76\u4EFB\u52A1",
      initialPrompt: info.prompt?.trim() || prev?.initialPrompt,
      hidden: false,
      delegated: true,
      cwd: info.cwd,
      createdAt: prev?.createdAt ?? now,
      updatedAt: now
    };
    tags[sessionId] = record;
    this.writeSessionTags(tags);
    return record;
  }
  listDelegatedSessionTags(appId) {
    const tags = this.readSessionTags();
    const out = [];
    for (const [sessionId, record] of Object.entries(tags)) {
      if (!record || record.delegated !== true) continue;
      if (appId && record.appId !== appId) continue;
      out.push({ sessionId, record });
    }
    out.sort((a, b) => toEpochMs(b.record.updatedAt ?? b.record.createdAt) - toEpochMs(a.record.updatedAt ?? a.record.createdAt));
    return out;
  }
  buildFloatingUrl(manifest, bridgeHttpUrl, entryOverride) {
    const rawEntry = entryOverride || manifest.runtime?.floating?.entry || manifest.runtime?.entry || "ui/index.html";
    const qIdx = rawEntry.indexOf("?");
    const rawPath = qIdx >= 0 ? rawEntry.slice(0, qIdx) : rawEntry;
    const rawQuery = qIdx >= 0 ? rawEntry.slice(qIdx + 1) : "";
    const normalizedEntry = rawPath.replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
    const token = this.getOrCreateToken(manifest.id);
    const base = bridgeHttpUrl.replace(/\/+$/, "");
    const params = new URLSearchParams(rawQuery);
    params.set("embedded", "1");
    params.set("floating", "1");
    return `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?${params.toString()}`;
  }
  async resolveSessionCwd(entry, persistence) {
    const direct = entry.cwd ?? entry.header?.cwd;
    if (typeof direct === "string" && direct.trim()) return direct;
    const sid = entry.id ?? entry.sessionId;
    if (!sid || !persistence?.stat) return void 0;
    if (this.statCache.has(sid)) {
      return this.statCache.get(sid) ?? void 0;
    }
    try {
      const st = await persistence.stat(sid);
      const resolved = st?.cwd ?? st?.header?.cwd ?? null;
      if (this.statCache.size >= MAX_STAT_CACHE_ENTRIES) {
        const firstKey = this.statCache.keys().next().value;
        if (firstKey !== void 0) this.statCache.delete(firstKey);
      }
      this.statCache.set(sid, resolved);
      return resolved ?? void 0;
    } catch {
      return void 0;
    }
  }
  async discoverAllHostSessions(ctx, signal) {
    if (!ctx) return [];
    const controller = getHostService(ctx, "sessionController");
    if (!controller?.list) return [];
    const effectiveSignal = signal ?? new AbortController().signal;
    try {
      const raw = await controller.list({}, effectiveSignal);
      if (Array.isArray(raw)) return raw;
      if (raw && typeof raw === "object") {
        if (Array.isArray(raw.sessions)) return raw.sessions;
        if (Array.isArray(raw.items)) return raw.items;
      }
      return [];
    } catch {
      return [];
    }
  }
  async listSessionsForApp(appId, ctx, prefetchedSessions) {
    const appDirReal = normalizePathSafe(this.getAppDir(appId));
    const tags = this.readSessionTags();
    const persistence = ctx ? getHostService(ctx, "sessionPersistence") : void 0;
    const hostSessions = prefetchedSessions ?? await this.discoverAllHostSessions(ctx);
    const seen = /* @__PURE__ */ new Set();
    const build = [];
    const runtime = [];
    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue;
      const sid = entry.id ?? entry.sessionId;
      if (!sid || seen.has(sid)) continue;
      const tag = tags[sid];
      const cwd = await this.resolveSessionCwd(entry, persistence);
      const matchesApp = tag?.appId === appId || pathMatchesAppDir(cwd, appDirReal);
      if (!matchesApp) continue;
      seen.add(sid);
      const agentPreset = entry.agentPreset ?? entry.preset ?? entry.header?.agentPreset ?? tag?.presetId;
      const role = tag?.role ?? (typeof agentPreset === "string" && agentPreset.startsWith("app-center-") ? "build" : "build");
      const dshTitle = (isMeaningfulSessionTitle(entry.title) ? cleanSessionTitle(entry.title) : void 0) || (isMeaningfulSessionTitle(entry.name) ? cleanSessionTitle(entry.name) : void 0) || (isMeaningfulSessionTitle(entry.header?.title) ? cleanSessionTitle(entry.header.title) : void 0);
      const tagTitle = isMeaningfulSessionTitle(tag?.title) ? cleanSessionTitle(tag.title) : void 0;
      const resolvedTitle = (role === "runtime" ? tagTitle || dshTitle : dshTitle || tagTitle) || truncatePromptAsTitle(tag?.initialPrompt) || (role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD");
      const entryUpdated = entry.updatedAt ?? entry.header?.updatedAt;
      const tagUpdated = tag?.updatedAt ?? tag?.createdAt;
      const updatedAt = toEpochMs(tagUpdated) > toEpochMs(entryUpdated) ? tagUpdated : entryUpdated ?? tagUpdated;
      const info = {
        id: sid,
        title: resolvedTitle,
        initialPrompt: tag?.initialPrompt,
        scopeKey: tag?.scopeKey,
        hidden: tag?.hidden ?? role === "runtime",
        preview: tag?.preview,
        pinned: Boolean(tag?.pinned),
        ...typeof tag?.messageCount === "number" ? { messageCount: tag.messageCount } : {},
        role,
        running: Boolean(entry.running),
        cwd,
        agentPreset,
        createdAt: entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        updatedAt
      };
      if (role === "runtime") runtime.push(info);
      else build.push(info);
    }
    for (const [sid, tag] of Object.entries(tags)) {
      if (tag.appId !== appId || seen.has(sid)) continue;
      const info = {
        id: sid,
        title: (isMeaningfulSessionTitle(tag.title) ? cleanSessionTitle(tag.title) : void 0) || truncatePromptAsTitle(tag.initialPrompt) || (tag.role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD"),
        initialPrompt: tag.initialPrompt,
        scopeKey: tag.scopeKey,
        hidden: tag.hidden ?? tag.role === "runtime",
        preview: tag.preview,
        pinned: Boolean(tag.pinned),
        ...typeof tag.messageCount === "number" ? { messageCount: tag.messageCount } : {},
        role: tag.role,
        running: false,
        cwd: appDirReal,
        agentPreset: tag.presetId,
        createdAt: tag.createdAt,
        updatedAt: tag.updatedAt ?? tag.createdAt
      };
      if (tag.role === "runtime") runtime.push(info);
      else build.push(info);
    }
    const byPinnedAndUpdatedDesc = (a, b) => {
      const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      if (pinDiff !== 0) return pinDiff;
      return toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt);
    };
    build.sort(byPinnedAndUpdatedDesc);
    runtime.sort(byPinnedAndUpdatedDesc);
    return { build, runtime };
  }
  readIconPreview(appDir, iconFile) {
    const appDirReal = normalizePathSafe(appDir);
    const tryReadSvg = (relPath) => {
      if (!relPath.toLowerCase().endsWith(".svg")) return void 0;
      const iconPath = resolve5(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync6(iconPath)) return void 0;
      try {
        const st = statSync5(iconPath);
        if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES) return void 0;
        const content = readFileSync5(iconPath, "utf8");
        if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
        return content;
      } catch {
        return void 0;
      }
    };
    const tryReadRasterDataUrl = (relPath) => {
      const lower = relPath.toLowerCase();
      let mime = null;
      if (lower.endsWith(".png")) mime = "image/png";
      else if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) mime = "image/jpeg";
      else if (lower.endsWith(".webp")) mime = "image/webp";
      if (!mime) return void 0;
      const iconPath = resolve5(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync6(iconPath)) return void 0;
      try {
        const st = statSync5(iconPath);
        if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_ICON_BYTES) return void 0;
        const b64 = readFileSync5(iconPath).toString("base64");
        return `data:${mime};base64,${b64}`;
      } catch {
        return void 0;
      }
    };
    const declaredSvg = tryReadSvg(iconFile);
    if (declaredSvg) return { iconSvg: declaredSvg };
    const declaredRaster = tryReadRasterDataUrl(iconFile);
    if (declaredRaster) return { iconDataUrl: declaredRaster };
    const fallbackPng = tryReadRasterDataUrl("icon.png");
    if (fallbackPng) return { iconDataUrl: fallbackPng };
    const fallbackSvg = tryReadSvg("icon.svg");
    if (fallbackSvg) return { iconSvg: fallbackSvg };
    return {};
  }
  buildSummary(manifest, sessions, bridgeHttpUrl) {
    const appDir = this.getAppDir(manifest.id);
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.applicationsDir);
    const bundleInstalled = existsSync6(bundlePath);
    const running = bundleInstalled ? findRunningAppPids(manifest.id, bundlePath).length > 0 : false;
    const runningSessionCount = sessions.build.filter((s) => s.running).length + sessions.runtime.filter((s) => s.running).length;
    const hasMainView = deriveHasMainView(manifest);
    const displayMode = resolveDisplayMode(manifest, bundleInstalled);
    let embedUrl;
    if (hasMainView && bridgeHttpUrl) {
      const rawEntry = manifest.runtime?.entry || "ui/index.html";
      const normalizedEntry = rawEntry.replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
      const token = this.getOrCreateToken(manifest.id);
      const base = bridgeHttpUrl.replace(/\/+$/, "");
      embedUrl = `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?embedded=1`;
    }
    const { iconSvg, iconDataUrl } = this.readIconPreview(appDir, manifest.icon);
    const fallbackTime = (/* @__PURE__ */ new Date(0)).toISOString();
    const pendingUpgrade = this.getPendingUpgrade(manifest.id);
    return {
      id: manifest.id,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      ...manifest.packageName ? { packageName: manifest.packageName } : {},
      appDir,
      bundlePath,
      bundleInstalled,
      running,
      runtimeType: manifest.runtime?.type === "custom" ? "custom" : "native-shell",
      formFactor: deriveFormFactor(manifest),
      displayMode,
      hasMainView,
      source: manifest.source,
      embedUrl,
      primaryShortcut: derivePrimaryShortcut(manifest),
      capabilities: normalizeCapabilities(manifest.capabilities),
      cuaPolicy: manifest.permissions?.cuaPolicy ?? "ask",
      mode: manifest.mode,
      createdAt: manifest.createdAt ?? fallbackTime,
      updatedAt: manifest.updatedAt ?? manifest.createdAt ?? fallbackTime,
      buildSessionCount: sessions.build.length,
      runtimeSessionCount: sessions.runtime.length,
      runningSessionCount,
      ...manifest.provides?.actions?.length ? { exposedActions: manifest.provides.actions } : {},
      ...manifest.settings?.length ? { settingsSchema: manifest.settings } : {},
      ...manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {},
      ...pendingUpgrade ? { pendingUpgrade } : { pendingUpgrade: null }
    };
  }
  async countActiveSubagents(parentSessionId, ctx, signal) {
    if (!parentSessionId || !ctx) return 0;
    const hostSessions = await this.discoverAllHostSessions(ctx, signal);
    let count = 0;
    for (const entry of hostSessions) {
      if (isRunningSubagentOf(entry, parentSessionId)) {
        count += 1;
      }
    }
    return count;
  }
  async listActiveBuilds(ctx, prefetchedSessions, liveActivity) {
    const ids = this.listAppIds();
    const hostSessions = prefetchedSessions ?? await this.discoverAllHostSessions(ctx);
    const active = [];
    const seenIds = /* @__PURE__ */ new Set();
    const hubSessions = await this.listHubSessions(ctx, hostSessions);
    for (const hs of hubSessions) {
      if (!hs.running || seenIds.has(hs.id)) continue;
      seenIds.add(hs.id);
      const updatedIso = typeof hs.updatedAt === "number" ? new Date(hs.updatedAt).toISOString() : typeof hs.updatedAt === "string" ? hs.updatedAt : void 0;
      const snap = liveActivity ? liveActivity.snapshot(hs.id, { running: true, activeSubagents: 0, pendingInput: [] }) : void 0;
      active.push({
        appId: hs.appId || APP_CENTER_HUB_APP_ID,
        appName: hs.appName || hs.title || "APP \u4E2D\u5FC3\u52A9\u624B",
        sessionId: hs.id,
        title: hs.title,
        initialPrompt: hs.initialPrompt,
        running: true,
        phase: snap?.phase,
        detail: snap?.detail,
        updatedAt: updatedIso
      });
    }
    for (const id of ids) {
      const manifest = this.readManifest(id);
      if (!manifest) continue;
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions);
      for (const s of sessions.build) {
        if (!s.running || seenIds.has(s.id)) continue;
        seenIds.add(s.id);
        const updatedIso = typeof s.updatedAt === "number" ? new Date(s.updatedAt).toISOString() : typeof s.updatedAt === "string" ? s.updatedAt : void 0;
        const snap = liveActivity ? liveActivity.snapshot(s.id, { running: true, activeSubagents: 0, pendingInput: [] }) : void 0;
        active.push({
          appId: manifest.id,
          appName: manifest.name,
          sessionId: s.id,
          title: s.title,
          initialPrompt: s.initialPrompt,
          running: true,
          phase: snap?.phase,
          detail: snap?.detail,
          updatedAt: updatedIso
        });
      }
    }
    active.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt));
    return active;
  }
  /**
   * Lists all visible App Center Hub & App Build/Iterate conversations (`role === 'build'`)
   * across `__app_center_hub__` and all installed apps, sorted pinned-first then newest-first.
   */
  async listHubSessions(ctx, prefetchedSessions) {
    const tags = this.readSessionTags();
    const hostSessions = prefetchedSessions ?? await this.discoverAllHostSessions(ctx);
    const hostById = /* @__PURE__ */ new Map();
    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue;
      const sid = entry.id ?? entry.sessionId;
      if (sid && !hostById.has(sid)) hostById.set(sid, entry);
    }
    const manifestNameCache = /* @__PURE__ */ new Map();
    const resolveAppName = (appId) => {
      if (!appId || appId === APP_CENTER_HUB_APP_ID) return void 0;
      if (manifestNameCache.has(appId)) return manifestNameCache.get(appId);
      const m = this.readManifest(appId);
      const name2 = m?.name || appId;
      manifestNameCache.set(appId, name2);
      return name2;
    };
    const seen = /* @__PURE__ */ new Set();
    const items = [];
    for (const [sid, tag] of Object.entries(tags)) {
      if (!tag) continue;
      if (tag.dismissed === true) {
        seen.add(sid);
        continue;
      }
      if (tag.role !== "build" || tag.delegated === true) continue;
      seen.add(sid);
      const host = hostById.get(sid);
      const dshTitle = (isMeaningfulSessionTitle(host?.title) ? cleanSessionTitle(host?.title) : void 0) || (isMeaningfulSessionTitle(host?.name) ? cleanSessionTitle(host?.name) : void 0) || (isMeaningfulSessionTitle(host?.header?.title) ? cleanSessionTitle(host?.header?.title) : void 0);
      const tagTitle = isMeaningfulSessionTitle(tag.title) ? cleanSessionTitle(tag.title) : void 0;
      const title = tagTitle || dshTitle || truncatePromptAsTitle(tag.initialPrompt) || "APP \u4E2D\u5FC3\u5BF9\u8BDD";
      const entryUpdated = host?.updatedAt ?? host?.header?.updatedAt;
      const tagUpdated = tag.updatedAt ?? tag.createdAt;
      const updatedAt = toEpochMs(tagUpdated) > toEpochMs(entryUpdated) ? tagUpdated : entryUpdated ?? tagUpdated;
      const isHub = tag.appId === APP_CENTER_HUB_APP_ID;
      const appName = resolveAppName(tag.appId);
      items.push({
        id: sid,
        title,
        ...isHub ? { appId: APP_CENTER_HUB_APP_ID } : { appId: tag.appId, appName },
        ...tag.initialPrompt ? { initialPrompt: tag.initialPrompt } : {},
        ...tag.preview ? { preview: tag.preview } : {},
        running: Boolean(host?.running),
        ...tag.pinned ? { pinned: true } : {},
        ...typeof tag.messageCount === "number" ? { messageCount: tag.messageCount } : {},
        createdAt: host?.createdAt ?? host?.header?.createdAt ?? tag.createdAt,
        updatedAt
      });
    }
    for (const [sid, entry] of hostById.entries()) {
      if (seen.has(sid)) continue;
      const preset = entry.agentPreset ?? entry.preset ?? entry.header?.agentPreset;
      if (typeof preset !== "string" || !preset.startsWith("app-center-")) continue;
      seen.add(sid);
      const title = (isMeaningfulSessionTitle(entry.title) ? cleanSessionTitle(entry.title) : void 0) || (isMeaningfulSessionTitle(entry.name) ? cleanSessionTitle(entry.name) : void 0) || (isMeaningfulSessionTitle(entry.header?.title) ? cleanSessionTitle(entry.header?.title) : void 0) || "APP \u4E2D\u5FC3\u5BF9\u8BDD";
      items.push({
        id: sid,
        title,
        appId: APP_CENTER_HUB_APP_ID,
        running: Boolean(entry.running),
        createdAt: entry.createdAt ?? entry.header?.createdAt,
        updatedAt: entry.updatedAt ?? entry.header?.updatedAt ?? entry.createdAt
      });
    }
    items.sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt);
    });
    return items;
  }
  async listAppSummaries(ctx, bridgeHttpUrl) {
    const ids = this.listAppIds();
    if (ids.length === 0) return [];
    const hostSessions = await this.discoverAllHostSessions(ctx);
    const summaries = [];
    for (const id of ids) {
      const manifest = this.readManifest(id);
      if (!manifest) continue;
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions);
      summaries.push(this.buildSummary(manifest, sessions, bridgeHttpUrl));
    }
    summaries.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt));
    return summaries;
  }
  async getAppDetail(appId, ctx, bridgeHttpUrl) {
    const manifest = this.readManifest(appId);
    if (!manifest) return null;
    const sessions = await this.listSessionsForApp(appId, ctx);
    const app = this.buildSummary(manifest, sessions, bridgeHttpUrl);
    return { app, manifest, sessions };
  }
  /* ---------------- Deletion ---------------- */
  deleteAppRecord(appId, options) {
    const manifest = this.readManifest(appId);
    const bundlePath = manifest ? getBundlePath(manifest.name, manifest.id, this.applicationsDir) : void 0;
    const tokens = this.readTokens();
    if (Object.hasOwn(tokens, appId)) {
      delete tokens[appId];
      this.writeTokens(tokens);
    }
    const tags = this.readSessionTags();
    let tagsChanged = false;
    for (const [sid, rec] of Object.entries(tags)) {
      if (rec.appId === appId) {
        delete tags[sid];
        tagsChanged = true;
      }
    }
    if (tagsChanged) {
      this.writeSessionTags(tags);
    }
    this.removeHotkeysForApp(appId);
    this.deleteAppCapabilityPolicyOverride(appId);
    this.setPendingUpgrade(appId, null);
    if (options?.removeFiles) {
      const appDir = this.getAppDir(appId);
      if (existsSync6(appDir)) {
        rmSync4(appDir, { recursive: true, force: true });
      }
    }
    return { bundlePath };
  }
};

// src/host/visual-files.ts
import { existsSync as existsSync7, realpathSync as realpathSync4, statSync as statSync6, readFileSync as readFileSync6 } from "node:fs";
import { extname as extname3, isAbsolute as isAbsolute4, relative as relative3, resolve as resolve6 } from "node:path";
var MAX_VISUAL_FILE_BYTES = 256 * 1024;
function isContainedIn(targetRealPath, rootPath) {
  if (!rootPath) return false;
  let rootReal;
  try {
    rootReal = existsSync7(rootPath) ? realpathSync4(rootPath) : resolve6(rootPath);
  } catch {
    rootReal = resolve6(rootPath);
  }
  const rel = relative3(rootReal, targetRealPath);
  return rel === "" || !rel.startsWith("..") && !isAbsolute4(rel);
}
function readVisualHtmlFile(options) {
  const raw = typeof options.visualPath === "string" ? options.visualPath.trim() : "";
  if (!raw) {
    throw new Error("visualPath is required");
  }
  if (raw.includes("\0")) {
    throw new Error("visualPath contains invalid null byte");
  }
  const ext = extname3(raw).toLowerCase();
  if (ext !== ".html" && ext !== ".htm") {
    throw new Error(`Only .html/.htm visual files are allowed (got "${ext || "none"}")`);
  }
  const allowedRoots = [options.sessionCwd, options.appDir, options.dataDir].filter(
    (p) => typeof p === "string" && p.trim().length > 0
  );
  if (allowedRoots.length === 0) {
    throw new Error("No allowed root directories configured for visual file read");
  }
  let candidate;
  if (isAbsolute4(raw)) {
    candidate = resolve6(raw);
  } else {
    const baseDir = options.sessionCwd || options.appDir || options.dataDir;
    candidate = resolve6(baseDir, raw);
  }
  if (!existsSync7(candidate)) {
    throw new Error(`Visual file not found: ${raw}`);
  }
  const realTarget = realpathSync4(candidate);
  const realExt = extname3(realTarget).toLowerCase();
  if (realExt !== ".html" && realExt !== ".htm") {
    throw new Error("Resolved visual file target must be .html or .htm");
  }
  const withinAllowedRoot = allowedRoots.some((root) => isContainedIn(realTarget, root));
  if (!withinAllowedRoot) {
    throw new Error("Access denied: visualPath escapes allowed session/app directories");
  }
  const st = statSync6(realTarget);
  if (!st.isFile()) {
    throw new Error("visualPath must point to a regular file");
  }
  if (st.size > MAX_VISUAL_FILE_BYTES) {
    throw new Error(
      `Visual file exceeds size limit (${st.size} bytes > ${MAX_VISUAL_FILE_BYTES} bytes)`
    );
  }
  const html = readFileSync6(realTarget, "utf8");
  return {
    html,
    resolvedPath: realTarget
  };
}

// src/host/bridge.ts
var WS_MAGIC_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
var MAX_HTTP_BODY_BYTES = 16 * 1024 * 1024;
var MAX_LLM_BODY_BYTES = 36 * 1024 * 1024;
var MAX_DIRECT_LLM_IMAGES = 4;
var MAX_DIRECT_LLM_IMAGE_BYTES = 6 * 1024 * 1024;
var MAX_WRITE_BODY_BYTES = 70 * 1024 * 1024;
var MAX_WS_FRAME_BYTES = 2 * 1024 * 1024;
var PUBLIC_SDK_FILES = new Set(SDK_SYNC_FILES);
var ALLOWED_IMAGE_MEDIA_TYPES = /* @__PURE__ */ new Set([
  "image/png",
  "image/jpeg",
  "image/webp"
]);
var IMAGE_OCR_EXT_RE = /\.(png|jpe?g|webp|gif|bmp|tiff?|heic|heif)$/i;
var DOC_OCR_EXT_RE = /\.(pdf|docx?|pptx?)$/i;
function isImageOcrRequest(body) {
  const mime = typeof body.mimeType === "string" ? body.mimeType.trim().toLowerCase() : "";
  if (mime) {
    return mime.startsWith("image/");
  }
  const dataUrl = typeof body.dataUrl === "string" ? body.dataUrl.trim().toLowerCase() : "";
  if (dataUrl.startsWith("data:")) {
    return dataUrl.startsWith("data:image/");
  }
  const fileName = typeof body.fileName === "string" ? body.fileName.trim() : "";
  if (fileName) {
    if (IMAGE_OCR_EXT_RE.test(fileName)) return true;
    if (DOC_OCR_EXT_RE.test(fileName)) return false;
  }
  const filePath = typeof body.filePath === "string" ? body.filePath.trim() : "";
  if (filePath) {
    if (IMAGE_OCR_EXT_RE.test(filePath)) return true;
    if (DOC_OCR_EXT_RE.test(filePath)) return false;
  }
  const b64 = typeof body.base64 === "string" ? body.base64.trim() : "";
  if (b64) {
    if (/^data:image\//i.test(b64)) return true;
    if (/^data:/i.test(b64)) return false;
    if (b64.startsWith("iVBOR") || b64.startsWith("/9j/") || b64.startsWith("UklGR") || b64.startsWith("R0lGOD") || b64.startsWith("SUkq") || b64.startsWith("TU0A")) {
      return true;
    }
  }
  return false;
}
function clampNumber(value, min, max) {
  if (max < min) return min;
  return Math.min(max, Math.max(min, value));
}
function computeRegionAnchoredStudioBounds(mode, imgWidth, imgHeight, region) {
  const validRegion = normalizeCaptureRegion(region);
  if (validRegion) {
    const screenX = validRegion.screenX ?? 0;
    const screenY = validRegion.screenY ?? 0;
    const screenWidth = validRegion.screenWidth ?? Math.max(1280, Math.round(validRegion.x + validRegion.width + 48));
    const screenHeight = validRegion.screenHeight ?? Math.max(800, Math.round(validRegion.y + validRegion.height + 200));
    const maxWinW = Math.max(320, Math.round(screenWidth - 24));
    const minWinW = Math.min(840, maxWinW);
    if (mode === "screen") {
      const maxWinH2 = Math.max(280, Math.round(screenHeight - 40));
      const winWidth2 = clampNumber(Math.min(1040, Math.round(screenWidth - 80)), minWinW, maxWinW);
      const winHeight2 = clampNumber(Math.min(700, Math.round(screenHeight - 80)), 280, maxWinH2);
      const winX2 = Math.round(screenX + (screenWidth - winWidth2) / 2);
      const winY2 = Math.round(screenY + (screenHeight - winHeight2) / 2);
      return { x: winX2, y: winY2, width: winWidth2, height: winHeight2 };
    }
    const winWidth = clampNumber(
      Math.max(Math.round(validRegion.width) + 24, minWinW),
      minWinW,
      maxWinW
    );
    const maxWinH = Math.max(280, Math.round(screenHeight - 40));
    const winHeight = clampNumber(Math.round(validRegion.height) + 168, 280, maxWinH);
    const minX = Math.round(screenX + 12);
    const maxX = Math.max(minX, Math.round(screenX + screenWidth - winWidth - 12));
    const centeredX = Math.round(validRegion.x + validRegion.width / 2 - winWidth / 2);
    const winX = clampNumber(centeredX, minX, maxX);
    const minY = Math.round(screenY + 12);
    const maxY = Math.max(minY, Math.round(screenY + screenHeight - winHeight - 12));
    const winY = clampNumber(Math.round(validRegion.y - 8), minY, maxY);
    return { x: winX, y: winY, width: winWidth, height: winHeight };
  }
  const MIN_W = 680;
  const MAX_W = 940;
  const MIN_H = 400;
  const MAX_H = 660;
  const CHROME_H = 32;
  const CHROME_V = 116;
  if (typeof imgWidth === "number" && Number.isFinite(imgWidth) && imgWidth > 0 && typeof imgHeight === "number" && Number.isFinite(imgHeight) && imgHeight > 0) {
    const maxCanvasW = MAX_W - CHROME_H;
    const maxCanvasH = MAX_H - CHROME_V;
    const scale = Math.min(maxCanvasW / imgWidth, maxCanvasH / imgHeight, 1);
    const desiredW = Math.round(imgWidth * scale) + CHROME_H;
    const desiredH = Math.round(imgHeight * scale) + CHROME_V;
    return {
      width: Math.max(MIN_W, Math.min(MAX_W, desiredW)),
      height: Math.max(MIN_H, Math.min(MAX_H, desiredH))
    };
  }
  return { width: 820, height: 560 };
}
var MAX_TOOL_INPUT_CHARS = 3e3;
var MAX_TOOL_CODE_CHARS = 8e3;
var MAX_TOOL_OUTPUT_CHARS = 4e3;
var MAX_TOOL_SUMMARY_CHARS = 80;
var MAX_CONTEXT_INJECTION_CHARS = 4e3;
var INTERNAL_REMINDER_BLOCK_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
var INTERNAL_REMINDER_UNCLOSED_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi;
var CONTEXT_INJECTION_BLOCK_RE = /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*?)<\/\1>/gi;
var CONTEXT_INJECTION_UNCLOSED_RE = /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*)$/i;
function cleanInstructionPath(raw) {
  return raw.trim().replace(/^['"`(\[]+/, "").replace(/\s*\([^)]*\)\s*$/, "").replace(/['"`)\],:;]+$/, "").trim();
}
function extractInstructionPaths(body) {
  const paths = [];
  const seen = /* @__PURE__ */ new Set();
  const addPath = (candidate) => {
    const cleaned = cleanInstructionPath(candidate);
    if (!cleaned || seen.has(cleaned)) return;
    seen.add(cleaned);
    paths.push(cleaned);
  };
  const fromRe = /Instructions from:\s*([^\r\n]+)/gi;
  let m;
  while ((m = fromRe.exec(body)) !== null) {
    for (const part of m[1].split(",")) {
      addPath(part);
    }
  }
  if (paths.length === 0) {
    const mdRe = /(?:~\/|\/|\.\.?\/)?(?:[\w.@+-]+\/)*(?:AGENTS|CLAUDE)\.md\b/gi;
    while ((m = mdRe.exec(body)) !== null) {
      addPath(m[0]);
    }
  }
  return paths;
}
function classifyContextInjection(tagName, attrs, body) {
  const lowerTag = tagName.toLowerCase();
  if (lowerTag === "skill_content") {
    const nameMatch = /\bname\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i.exec(attrs);
    const skillName = (nameMatch?.[1] ?? nameMatch?.[2] ?? nameMatch?.[3] ?? "").trim();
    return {
      label: skillName || "skill-catalog"
    };
  }
  if (/instructions from:/i.test(body) || /\b(?:AGENTS|CLAUDE)\.md\b/i.test(body)) {
    const paths = extractInstructionPaths(body);
    if (paths.length > 0) {
      return {
        label: paths.join(", "),
        tags: paths.map((p) => `${p} \u5DF2\u8F7D\u5165`)
      };
    }
  }
  if (/time sampled while preparing turn|browser time zone/i.test(body)) {
    return { label: "time-context" };
  }
  if (/(?:skill[-_\s]?catalog|available[-_\s]?skills|skill_content|skills?\s+(?:are\s+)?available|<available_skills>)/i.test(
    body
  )) {
    return { label: "skill-catalog" };
  }
  if (/\b(?:runtime(?:\s+context)?|working directory|current working directory|platform|workspace)\b/i.test(body)) {
    return { label: "runtime-context" };
  }
  return { label: "context-injection" };
}
function extractContextInjectionsFromText(text, idPrefix = "ctx") {
  if (typeof text !== "string" || !text) return [];
  const records = [];
  let idx = 0;
  const pushBlock = (tagName, attrs, rawBody) => {
    const trimmed = rawBody.trim();
    if (!trimmed) return;
    idx += 1;
    const { label, tags } = classifyContextInjection(tagName, attrs, trimmed);
    records.push({
      id: `${idPrefix}-${idx}`,
      label,
      ...tags && tags.length > 0 ? { tags } : {},
      content: capString(trimmed, MAX_CONTEXT_INJECTION_CHARS)
    });
  };
  const closedRe = new RegExp(CONTEXT_INJECTION_BLOCK_RE.source, "gi");
  let remainder = "";
  let lastIndex = 0;
  let match;
  while ((match = closedRe.exec(text)) !== null) {
    remainder += text.slice(lastIndex, match.index);
    lastIndex = match.index + match[0].length;
    pushBlock(match[1] ?? "system-reminder", match[2] ?? "", match[3] ?? "");
  }
  remainder += text.slice(lastIndex);
  const unclosedMatch = CONTEXT_INJECTION_UNCLOSED_RE.exec(remainder);
  if (unclosedMatch) {
    pushBlock(
      unclosedMatch[1] ?? "system-reminder",
      unclosedMatch[2] ?? "",
      unclosedMatch[3] ?? ""
    );
  }
  return records;
}
function extractContextInjectionsFromEvent(ev, idPrefix) {
  const evType = typeof ev.type === "string" ? ev.type : "";
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const isMetaOrSynthetic = ev.isMeta === true || data.isMeta === true || messageObj.isMeta === true || ev.synthetic === true || data.synthetic === true || messageObj.synthetic === true || ev.hidden === true || data.hidden === true || messageObj.hidden === true;
  if (evType !== "user/message" && !isMetaOrSynthetic) {
    return [];
  }
  const content = messageObj.content ?? data.content ?? ev.content;
  const rawText = extractTextFromContent(content);
  if (!rawText) return [];
  return extractContextInjectionsFromText(rawText, idPrefix);
}
function stripInternalReminderMarkup(text) {
  if (typeof text !== "string" || !text) return "";
  let cleaned = text;
  for (let i = 0; i < 4; i += 1) {
    const next = cleaned.replace(INTERNAL_REMINDER_BLOCK_RE, "");
    if (next === cleaned) break;
    cleaned = next;
  }
  return cleaned.replace(INTERNAL_REMINDER_UNCLOSED_RE, "").replace(/\n{3,}/g, "\n\n").trim();
}
function cleanSessionPreview(raw, maxLen = 120) {
  let text = stripInternalReminderMarkup(raw);
  const markerIdx = text.lastIndexOf("\u3010\u7528\u6237\u95EE\u9898\u3011");
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + "\u3010\u7528\u6237\u95EE\u9898\u3011".length).replace(/^[:：\s]+/, "");
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length > maxLen) {
    return `${text.slice(0, maxLen - 1).trimEnd()}\u2026`;
  }
  return text;
}
function capString(value, maxChars) {
  if (value.length <= maxChars) return value;
  return `${value.slice(0, Math.max(0, maxChars - 1))}\u2026`;
}
function stringifyToolInput(raw) {
  if (raw === void 0 || raw === null) return void 0;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    return trimmed ? capString(trimmed, MAX_TOOL_INPUT_CHARS) : void 0;
  }
  try {
    const serialized = JSON.stringify(raw, null, 2);
    return serialized ? capString(serialized, MAX_TOOL_INPUT_CHARS) : void 0;
  } catch {
    const fallback = String(raw).trim();
    return fallback ? capString(fallback, MAX_TOOL_INPUT_CHARS) : void 0;
  }
}
function pickFirstCodeLine(code) {
  const lines = code.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return "";
  const nonComment = lines.find(
    (l) => !l.startsWith("#") && !l.startsWith("//") && !l.startsWith("/*") && !l.startsWith("*")
  );
  return nonComment ?? lines[0];
}
function summarizeToolInput(raw) {
  if (raw === void 0 || raw === null) return void 0;
  let parsed = raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return void 0;
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        parsed = trimmed;
      }
    } else {
      parsed = trimmed;
    }
  }
  let candidate = "";
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    const obj = parsed;
    const primaryKeys = [
      "description",
      "path",
      "file_path",
      "filePath",
      "filepath",
      "target_path",
      "targetPath",
      "dir",
      "directory",
      "command",
      "cmd",
      "shell_command",
      "query",
      "q",
      "pattern",
      "regex",
      "search",
      "keyword",
      "url",
      "href"
    ];
    for (const key of primaryKeys) {
      const v = obj[key];
      if (typeof v === "string" && v.trim()) {
        candidate = v.trim();
        break;
      }
    }
    if (!candidate) {
      for (const codeKey of ["code", "script", "source", "expression"]) {
        const v = obj[codeKey];
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      for (const key of ["title", "name", "prompt", "message", "text", "goal", "task"]) {
        const v = obj[key];
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      for (const v of Object.values(obj)) {
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      try {
        const compact = JSON.stringify(obj);
        if (compact && compact !== "{}") candidate = compact;
      } catch {
      }
    }
  } else if (typeof parsed === "string") {
    candidate = pickFirstCodeLine(parsed);
  } else if (Array.isArray(parsed) && parsed.length > 0) {
    try {
      candidate = JSON.stringify(parsed);
    } catch {
      candidate = String(parsed);
    }
  }
  const singleLine = candidate.replace(/\s+/g, " ").trim();
  if (!singleLine) return void 0;
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}\u2026` : singleLine;
}
function extractToolOutputText(raw) {
  if (raw === void 0 || raw === null) return "";
  if (typeof raw === "string") return raw;
  if (Array.isArray(raw)) {
    const parts = [];
    for (const item of raw) {
      if (typeof item === "string") {
        if (item) parts.push(item);
      } else if (item && typeof item === "object") {
        const rec = item;
        if (typeof rec.text === "string") {
          parts.push(rec.text);
        } else if ("content" in rec) {
          const nested = extractToolOutputText(rec.content);
          if (nested) parts.push(nested);
        } else {
          try {
            parts.push(JSON.stringify(rec));
          } catch {
          }
        }
      }
    }
    return parts.join("\n");
  }
  if (typeof raw === "object") {
    const rec = raw;
    if (typeof rec.text === "string") return rec.text;
    if (typeof rec.stdout === "string" || typeof rec.stderr === "string") {
      const outParts = [];
      if (typeof rec.stdout === "string" && rec.stdout) outParts.push(rec.stdout);
      if (typeof rec.stderr === "string" && rec.stderr) outParts.push(rec.stderr);
      if (outParts.length > 0) return outParts.join("\n");
    }
    if ("output" in rec && rec.output !== void 0) return extractToolOutputText(rec.output);
    if ("result" in rec && rec.result !== void 0) return extractToolOutputText(rec.result);
    if ("content" in rec && rec.content !== void 0) return extractToolOutputText(rec.content);
    if (typeof rec.message === "string") return rec.message;
    try {
      return JSON.stringify(rec, null, 2);
    } catch {
      return String(rec);
    }
  }
  return String(raw);
}
function capToolSummary(raw) {
  const singleLine = raw.replace(/\s+/g, " ").trim();
  if (!singleLine) return void 0;
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}\u2026` : singleLine;
}
function parseRunCodeArguments(raw) {
  if (raw === void 0 || raw === null) return {};
  let parsed = raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return {};
    if (trimmed.startsWith("{")) {
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        return {};
      }
    } else {
      return {};
    }
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  const obj = parsed;
  const rawDesc = typeof obj.description === "string" ? obj.description.trim() : "";
  const rawCode = typeof obj.code === "string" ? obj.code : typeof obj.script === "string" ? obj.script : typeof obj.source === "string" ? obj.source : "";
  return {
    ...rawDesc ? { description: rawDesc } : {},
    ...rawCode.trim() ? { code: rawCode } : {}
  };
}
function enrichToolTraceWithArgs(trace, toolName, rawArgs) {
  if (rawArgs === void 0 || rawArgs === null) return;
  if (toolName === "run_code") {
    const { code, description } = parseRunCodeArguments(rawArgs);
    if (description) {
      const cleanDesc = capToolSummary(description);
      if (cleanDesc) trace.summary = cleanDesc;
    } else if (!trace.summary) {
      const fallbackSummary = summarizeToolInput(rawArgs);
      if (fallbackSummary) trace.summary = fallbackSummary;
    }
    if (code) {
      const hadCode = Boolean(trace.code);
      const cappedCode = capString(code, MAX_TOOL_CODE_CHARS);
      if (!hadCode || cappedCode.length > (trace.code?.length ?? 0)) {
        trace.code = cappedCode;
      }
      const cappedInput = capString(code, MAX_TOOL_INPUT_CHARS);
      if (!hadCode || !trace.input || cappedInput.length > trace.input.length) {
        trace.input = cappedInput;
      }
    } else if (!trace.input) {
      const fallbackInput = stringifyToolInput(rawArgs);
      if (fallbackInput) trace.input = fallbackInput;
    }
    return;
  }
  const nextSummary = summarizeToolInput(rawArgs);
  if (nextSummary && !trace.summary) {
    trace.summary = nextSummary;
  }
  const nextInput = stringifyToolInput(rawArgs);
  if (nextInput && (!trace.input || nextInput.length > trace.input.length)) {
    trace.input = nextInput;
  }
}
function buildToolTraceFromCall(toolName, callId, rawArgs) {
  const trace = {
    ...callId ? { id: callId } : {},
    name: toolName
  };
  enrichToolTraceWithArgs(trace, toolName, rawArgs);
  return trace;
}
function extractReasoningFromContent(content, fallback) {
  const parts = [];
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type === "reasoning" || rec.type === "thinking") {
        const chunk = typeof rec.text === "string" && rec.text.trim() ? rec.text : typeof rec.thinking === "string" && rec.thinking.trim() ? rec.thinking : typeof rec.reasoning === "string" && rec.reasoning.trim() ? rec.reasoning : rec.content !== void 0 ? extractTextFromContent(rec.content) : "";
        if (chunk.trim()) parts.push(chunk.trim());
      }
    }
  }
  if (parts.length === 0 && typeof fallback === "string" && fallback.trim()) {
    parts.push(fallback.trim());
  }
  return parts.length > 0 ? parts.join("\n\n") : void 0;
}
function hasNonTextUserAttachment(content) {
  if (!Array.isArray(content)) return false;
  for (const block of content) {
    if (!block || typeof block !== "object") continue;
    const rec = block;
    const bType = typeof rec.type === "string" ? rec.type : "";
    if (bType === "text" || bType === "thinking" || bType === "reasoning" || bType === "tool-call" || bType === "tool_use" || bType === "tool-result" || bType === "tool_result") {
      continue;
    }
    if (bType === "image" || bType === "image_url" || bType === "file" || bType === "audio" || bType === "video" || bType === "document" || bType === "attachment" || Boolean(rec.attachment && typeof rec.attachment === "object")) {
      return true;
    }
  }
  return false;
}
function parseEventTimestampMs(ev, data) {
  const raw = ev.time ?? ev.timestamp ?? ev.createdAt ?? data.time ?? data.timestamp ?? data.createdAt;
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw === "string" && raw.trim()) {
    const parsed = Date.parse(raw);
    if (Number.isFinite(parsed)) return parsed;
  }
  return void 0;
}
function parseNonNegativeDurationMs(...candidates) {
  for (const c of candidates) {
    if (typeof c === "number" && Number.isFinite(c) && c >= 0) {
      return Math.round(c);
    }
  }
  return void 0;
}
function extractToolResultsFromEvent(ev) {
  const results = [];
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const tsMs = parseEventTimestampMs(ev, data);
  const evType = typeof ev.type === "string" ? ev.type : "";
  if (evType === "tool/result" || evType === "tool-result" || evType === "tool_result") {
    const messageSource = messageObj.source && typeof messageObj.source === "object" ? messageObj.source : void 0;
    const dataSource = data.source && typeof data.source === "object" ? data.source : void 0;
    const callIdCandidate = data.toolCallId ?? data.callId ?? data.tool_use_id ?? messageObj.toolCallId ?? messageObj.callId ?? messageObj.tool_use_id ?? messageSource?.toolCallId ?? messageSource?.callId ?? dataSource?.toolCallId ?? dataSource?.callId ?? ev.toolCallId ?? ev.callId ?? ev.tool_use_id ?? data.id ?? ev.id;
    const callId = typeof callIdCandidate === "string" && callIdCandidate.trim() ? callIdCandidate.trim() : void 0;
    const nameCandidate = data.toolName ?? data.name ?? messageObj.toolName ?? messageObj.name ?? messageSource?.toolName ?? messageSource?.name ?? dataSource?.toolName ?? dataSource?.name ?? ev.toolName ?? ev.name;
    const toolName = typeof nameCandidate === "string" && nameCandidate.trim() ? nameCandidate.trim() : void 0;
    const rawError = data.error ?? messageObj.error ?? ev.error;
    const isError = data.isError === true || data.is_error === true || messageObj.isError === true || messageObj.is_error === true || messageSource?.isError === true || ev.isError === true || ev.is_error === true || data.status === "error" || messageObj.status === "error" || ev.status === "error" || data.ok === false || Boolean(rawError && rawError !== false);
    const rawOut = data.output ?? data.result ?? data.content ?? messageObj.output ?? messageObj.result ?? messageObj.content ?? ev.output ?? ev.result ?? ev.content ?? (rawError && rawError !== true ? rawError : void 0);
    const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
    const durationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs
    );
    results.push({ callId, toolName, output, isError, durationMs, tsMs });
    return results;
  }
  const content = messageObj.content ?? data.content ?? ev.content;
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type !== "tool-result" && rec.type !== "tool_result") continue;
      const callIdCandidate = rec.toolCallId ?? rec.callId ?? rec.tool_use_id ?? rec.id;
      const callId = typeof callIdCandidate === "string" && callIdCandidate.trim() ? callIdCandidate.trim() : void 0;
      const nameCandidate = rec.toolName ?? rec.name;
      const toolName = typeof nameCandidate === "string" && nameCandidate.trim() ? nameCandidate.trim() : void 0;
      const rawError = rec.error;
      const isError = rec.isError === true || rec.is_error === true || rec.status === "error" || rec.ok === false || Boolean(rawError && rawError !== false);
      const rawOut = rec.output ?? rec.result ?? rec.content ?? rec.text ?? (rawError && rawError !== true ? rawError : void 0);
      const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
      const durationMs = parseNonNegativeDurationMs(
        rec.durationMs,
        rec.duration_ms,
        rec.elapsedMs
      );
      results.push({ callId, toolName, output, isError, durationMs, tsMs });
    }
  }
  return results;
}
function extractTextFromContent(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    const parts = [];
    for (const block of content) {
      if (typeof block === "string") {
        parts.push(block);
      } else if (block && typeof block === "object") {
        const rec = block;
        if (rec.type === "text" && typeof rec.text === "string") {
          parts.push(rec.text);
        } else if (typeof rec.text === "string" && rec.type !== "thinking" && rec.type !== "reasoning" && rec.type !== "tool-result" && rec.type !== "tool_result" && rec.type !== "tool-call" && rec.type !== "tool_use") {
          parts.push(rec.text);
        }
      }
    }
    return parts.join("");
  }
  if (content && typeof content === "object") {
    const rec = content;
    if (typeof rec.text === "string") return rec.text;
    if ("content" in rec) return extractTextFromContent(rec.content);
  }
  return "";
}
function unwrapSessionEvent(record) {
  if (!record || typeof record !== "object") return null;
  const rec = record;
  if (rec.type === "event" && rec.event && typeof rec.event === "object") {
    return rec.event;
  }
  if (typeof rec.type === "string") {
    return rec;
  }
  return null;
}
function extractMessageFromEvent(ev) {
  const evType = ev.type;
  if (evType !== "assistant/message" && evType !== "user/message") return null;
  const role = evType === "assistant/message" ? "assistant" : "user";
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const content = messageObj.content ?? data.content ?? ev.content;
  if (role === "user") {
    const isMetaUser = ev.isMeta === true || data.isMeta === true || messageObj.isMeta === true || ev.synthetic === true || data.synthetic === true || messageObj.synthetic === true || ev.hidden === true || data.hidden === true || messageObj.hidden === true;
    if (isMetaUser) return null;
  }
  const rawText = extractTextFromContent(content);
  const text = role === "user" ? stripInternalReminderMarkup(rawText) : rawText;
  if (role === "user" && !text && !hasNonTextUserAttachment(content)) {
    return null;
  }
  const seq = typeof ev.seq === "number" ? ev.seq : void 0;
  const tsRaw = ev.time ?? ev.timestamp ?? ev.createdAt ?? data.time ?? data.timestamp ?? data.createdAt;
  const timestamp = typeof tsRaw === "string" ? tsRaw : typeof tsRaw === "number" ? new Date(tsRaw).toISOString() : void 0;
  const id = typeof messageObj.id === "string" && messageObj.id || typeof ev.id === "string" && ev.id || (seq !== void 0 ? `msg-${seq}` : randomUUID());
  const reasoning = role === "assistant" ? extractReasoningFromContent(
    content,
    messageObj.reasoning ?? messageObj.thinking ?? data.reasoning ?? data.thinking
  ) : void 0;
  const tools = [];
  const visuals = [];
  if (role === "assistant" && Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type === "tool-call" || rec.type === "tool_use") {
        const toolName = typeof rec.name === "string" && rec.name ? rec.name : typeof rec.toolName === "string" && rec.toolName ? rec.toolName : "";
        if (!toolName) continue;
        const callId = typeof rec.id === "string" && rec.id || typeof rec.toolCallId === "string" && rec.toolCallId || typeof rec.callId === "string" && rec.callId || void 0;
        const rawArgs = rec.arguments !== void 0 ? rec.arguments : rec.input;
        tools.push(buildToolTraceFromCall(toolName, callId, rawArgs));
        if (toolName === "render_visual") {
          if (typeof rawArgs === "string") {
            try {
              const parsed = JSON.parse(rawArgs);
              if (parsed && typeof parsed === "object") visuals.push(parsed);
            } catch {
            }
          } else if (rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs)) {
            visuals.push(rawArgs);
          }
        }
      }
    }
  }
  return {
    id,
    role,
    text,
    ...reasoning ? { reasoning } : {},
    content,
    seq,
    timestamp,
    createdAt: timestamp,
    ...tools.length > 0 ? { tools } : {},
    ...visuals.length > 0 ? { visuals } : {}
  };
}
function extractMessagesFromRecords(records) {
  const messages = [];
  let lastAssistantText = "";
  if (!Array.isArray(records)) {
    return { messages, lastAssistantText };
  }
  const toolTraceById = /* @__PURE__ */ new Map();
  const allTraces = [];
  const ptcSubCallById = /* @__PURE__ */ new Map();
  let ptcSubCallCounter = 0;
  let pendingContextInjections = [];
  let injectionBatchIndex = 0;
  let turnStartTsMs;
  let hasExplicitTurnStart = false;
  let stepStartTsMs;
  let seenAssistantInTurn = false;
  const attachToolResult = (res) => {
    let target = res.callId ? toolTraceById.get(res.callId) : void 0;
    if (!target && res.toolName) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i];
        if (candidate.trace.name === res.toolName && (candidate.trace.status === void 0 || candidate.trace.status === "running")) {
          target = candidate;
          break;
        }
      }
    }
    if (!target) return;
    target.trace.status = res.isError ? "error" : "done";
    if (res.output) {
      target.trace.output = res.output;
    }
    if (res.durationMs !== void 0) {
      target.trace.durationMs = res.durationMs;
    } else if (target.callTsMs !== void 0 && res.tsMs !== void 0 && res.tsMs >= target.callTsMs) {
      target.trace.durationMs = Math.round(res.tsMs - target.callTsMs);
    }
  };
  const resolvePtcParentTrace = (data) => {
    const rootCallId = typeof data.rootCallId === "string" && data.rootCallId.trim() ? data.rootCallId.trim() : void 0;
    const parentCallId = typeof data.parentCallId === "string" && data.parentCallId.trim() ? data.parentCallId.trim() : void 0;
    const direct = (rootCallId ? toolTraceById.get(rootCallId) : void 0) ?? (parentCallId ? toolTraceById.get(parentCallId) : void 0);
    if (direct) return direct;
    if (!rootCallId && !parentCallId) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i];
        if (candidate.trace.name === "run_code" && (candidate.trace.status === void 0 || candidate.trace.status === "running")) {
          return candidate;
        }
      }
    }
    return void 0;
  };
  for (const record of records) {
    const ev = unwrapSessionEvent(record);
    if (!ev) continue;
    const evType = typeof ev.type === "string" ? ev.type : "";
    const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
    const messageObj = data.message && typeof data.message === "object" ? data.message : data;
    const evTsMs = parseEventTimestampMs(ev, data);
    const toolResults = extractToolResultsFromEvent(ev);
    for (const tr of toolResults) {
      attachToolResult(tr);
    }
    if (evType === "tool/call") {
      const callIdRaw = data.callId ?? data.toolCallId ?? data.id ?? ev.callId ?? ev.toolCallId;
      const callId = typeof callIdRaw === "string" && callIdRaw.trim() ? callIdRaw.trim() : void 0;
      const nameRaw = data.name ?? data.toolName ?? ev.name ?? ev.toolName;
      const toolName = typeof nameRaw === "string" && nameRaw.trim() ? nameRaw.trim() : "";
      const rawArgs = data.arguments !== void 0 ? data.arguments : data.args !== void 0 ? data.args : data.input !== void 0 ? data.input : ev.arguments ?? ev.args ?? ev.input;
      let entry = callId ? toolTraceById.get(callId) : void 0;
      if (!entry && toolName) {
        for (let i = allTraces.length - 1; i >= 0; i -= 1) {
          const candidate = allTraces[i];
          if (candidate.trace.name === toolName && candidate.trace.status === void 0 && (!callId || !candidate.trace.id)) {
            entry = candidate;
            break;
          }
        }
      }
      if (entry) {
        if (callId && !entry.trace.id) {
          entry.trace.id = callId;
          toolTraceById.set(callId, entry);
        }
        if (evTsMs !== void 0) {
          entry.callTsMs = evTsMs;
        }
        if (entry.trace.status === void 0) {
          entry.trace.status = "running";
        }
        enrichToolTraceWithArgs(entry.trace, entry.trace.name || toolName, rawArgs);
      } else if (toolName) {
        const trace = buildToolTraceFromCall(toolName, callId, rawArgs);
        trace.status = "running";
        const newEntry = { trace, callTsMs: evTsMs };
        allTraces.push(newEntry);
        if (callId) {
          toolTraceById.set(callId, newEntry);
        }
        const lastMsg = messages[messages.length - 1];
        if (seenAssistantInTurn && lastMsg && lastMsg.role === "assistant") {
          if (!Array.isArray(lastMsg.tools)) lastMsg.tools = [];
          lastMsg.tools.push(trace);
        }
      }
      continue;
    }
    if (evType === "tool/ptc-dispatch-start" || evType === "tool/ptc-dispatch") {
      const parentEntry = resolvePtcParentTrace(data);
      if (!parentEntry) continue;
      if (!Array.isArray(parentEntry.trace.subCalls)) {
        parentEntry.trace.subCalls = [];
      }
      const rawSubId = data.subCallId ?? data.callId ?? data.id ?? ev.subCallId;
      const subCallId = typeof rawSubId === "string" && rawSubId.trim() ? rawSubId.trim() : void 0;
      const rawSubName = data.name ?? data.toolName ?? ev.name ?? ev.toolName;
      const subName = typeof rawSubName === "string" && rawSubName.trim() ? rawSubName.trim() : "tool";
      const subArgs = data.arguments !== void 0 ? data.arguments : data.args !== void 0 ? data.args : data.input !== void 0 ? data.input : ev.arguments ?? ev.args ?? ev.input;
      const subSummary = summarizeToolInput(subArgs);
      const subInput = stringifyToolInput(subArgs);
      let subEntry = subCallId ? ptcSubCallById.get(subCallId) : void 0;
      if (!subEntry && evType === "tool/ptc-dispatch" && !subCallId) {
        const runningMatch = [...parentEntry.trace.subCalls].reverse().find((s) => s.name === subName && s.status === "running");
        if (runningMatch) {
          subEntry = ptcSubCallById.get(runningMatch.id) ?? { subCall: runningMatch };
        }
      }
      if (!subEntry) {
        const resolvedId = subCallId ?? `${parentEntry.trace.id ?? "ptc"}:ptc:${++ptcSubCallCounter}`;
        const subCall = {
          id: resolvedId,
          name: subName,
          ...subSummary ? { summary: subSummary } : {},
          ...subInput ? { input: subInput } : {},
          status: "running"
        };
        parentEntry.trace.subCalls.push(subCall);
        subEntry = {
          subCall,
          startTsMs: evType === "tool/ptc-dispatch-start" ? evTsMs : void 0
        };
        ptcSubCallById.set(resolvedId, subEntry);
      } else {
        if (subSummary && !subEntry.subCall.summary) {
          subEntry.subCall.summary = subSummary;
        }
        if (subInput && (!subEntry.subCall.input || subInput.length > subEntry.subCall.input.length)) {
          subEntry.subCall.input = subInput;
        }
        if (evType === "tool/ptc-dispatch-start" && evTsMs !== void 0 && subEntry.startTsMs === void 0) {
          subEntry.startTsMs = evTsMs;
        }
      }
      if (evType === "tool/ptc-dispatch") {
        const rawError = data.error ?? ev.error;
        const isError = data.isError === true || data.is_error === true || ev.isError === true || ev.is_error === true || data.status === "error" || data.ok === false || Boolean(rawError && rawError !== false);
        const rawOut = data.output ?? data.result ?? data.content ?? ev.output ?? ev.result ?? ev.content ?? (rawError && rawError !== true ? rawError : void 0);
        const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
        subEntry.subCall.status = isError ? "error" : "done";
        if (output) {
          subEntry.subCall.output = output;
        }
        const explicitSubDur = parseNonNegativeDurationMs(
          data.durationMs,
          data.duration_ms,
          data.elapsedMs,
          ev.durationMs,
          ev.duration_ms,
          ev.elapsedMs
        );
        if (explicitSubDur !== void 0) {
          subEntry.subCall.durationMs = explicitSubDur;
        } else if (subEntry.startTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= subEntry.startTsMs) {
          subEntry.subCall.durationMs = Math.round(evTsMs - subEntry.startTsMs);
        }
      }
      continue;
    }
    const seqTag = typeof ev.seq === "number" ? String(ev.seq) : String(++injectionBatchIndex);
    const extractedInjections = extractContextInjectionsFromEvent(ev, `ctx-${seqTag}`);
    if (extractedInjections.length > 0) {
      pendingContextInjections.push(...extractedInjections);
    }
    if (evType === "step/start" || evType === "step/started" || evType === "step.start" || evType === "step.started") {
      if (evTsMs !== void 0) {
        stepStartTsMs = evTsMs;
      }
      continue;
    }
    if (evType === "step/end" || evType === "step/ended" || evType === "step/completed" || evType === "step.end") {
      stepStartTsMs = void 0;
      continue;
    }
    if (evType === "turn/start" || evType === "turn/started" || evType === "turn.start" || evType === "turn.started") {
      if (evTsMs !== void 0) {
        turnStartTsMs = evTsMs;
        hasExplicitTurnStart = true;
        seenAssistantInTurn = false;
        stepStartTsMs = void 0;
      }
      continue;
    }
    if (evType === "turn/end" || evType === "turn/ended" || evType === "turn/completed" || evType === "turn.end" || evType === "turn.completed" || evType === "turn/finished") {
      const lastMsg = messages[messages.length - 1];
      if (seenAssistantInTurn && lastMsg && lastMsg.role === "assistant") {
        const turnDur = parseNonNegativeDurationMs(
          data.turnDurationMs,
          data.durationMs,
          data.duration_ms,
          data.elapsedMs,
          ev.turnDurationMs,
          ev.durationMs,
          ev.duration_ms,
          ev.elapsedMs
        ) ?? (turnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= turnStartTsMs ? Math.round(evTsMs - turnStartTsMs) : void 0);
        if (turnDur !== void 0) {
          lastMsg.turnDurationMs = turnDur;
          lastMsg.durationMs = turnDur;
        }
      }
      hasExplicitTurnStart = false;
      stepStartTsMs = void 0;
      continue;
    }
    const msg = extractMessageFromEvent(ev);
    if (!msg) {
      if (evType === "user/message" && toolResults.length === 0 && evTsMs !== void 0 && turnStartTsMs === void 0) {
        turnStartTsMs = evTsMs;
      }
      continue;
    }
    if (msg.role === "user") {
      stepStartTsMs = void 0;
      if (seenAssistantInTurn) {
        turnStartTsMs = evTsMs;
        hasExplicitTurnStart = false;
        seenAssistantInTurn = false;
      } else if (!hasExplicitTurnStart && evTsMs !== void 0) {
        turnStartTsMs = evTsMs;
      }
      messages.push(msg);
      continue;
    }
    seenAssistantInTurn = true;
    if (pendingContextInjections.length > 0) {
      msg.contextInjections = pendingContextInjections;
      pendingContextInjections = [];
    }
    if (msg.reasoning) {
      const explicitReasoningDur = parseNonNegativeDurationMs(
        data.reasoningDurationMs,
        messageObj.reasoningDurationMs,
        ev.reasoningDurationMs
      );
      if (explicitReasoningDur !== void 0) {
        msg.reasoningDurationMs = explicitReasoningDur;
      } else if (stepStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= stepStartTsMs) {
        msg.reasoningDurationMs = Math.round(evTsMs - stepStartTsMs);
      }
    }
    stepStartTsMs = void 0;
    const explicitDurationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs
    );
    if (explicitDurationMs !== void 0) {
      msg.durationMs = explicitDurationMs;
    } else if (turnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= turnStartTsMs) {
      msg.durationMs = Math.round(evTsMs - turnStartTsMs);
    }
    messages.push(msg);
    if (msg.text) {
      lastAssistantText = msg.text;
    }
    if (Array.isArray(msg.tools) && msg.tools.length > 0) {
      for (const trace of msg.tools) {
        const entry = { trace, callTsMs: evTsMs };
        allTraces.push(entry);
        if (trace.id) {
          toolTraceById.set(trace.id, entry);
        }
      }
    }
  }
  return { messages, lastAssistantText };
}
async function readSessionMessages(controller, sessionId, signal, maxMessages = 60) {
  const address = { kind: "session", sessionId };
  try {
    if (typeof controller.events === "function") {
      const page = await controller.events({ address, maxMessages }, signal);
      return extractMessagesFromRecords(page?.records);
    }
  } catch {
  }
  return { messages: [], lastAssistantText: "" };
}
function parseModalitiesForVision(val) {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const inputSide = val.includes("->") ? val.split("->")[0] : val;
    if (/\b(?:image|images|vision|multimodal)\b/i.test(inputSide)) return true;
    if (/\btext\b/i.test(inputSide)) return false;
    return void 0;
  }
  if (Array.isArray(val)) {
    const strItems = val.filter((v) => typeof v === "string" && v.trim().length > 0);
    if (strItems.length === 0) return void 0;
    return strItems.some((item) => /image|vision|photo|picture|multimodal/i.test(item));
  }
  if (val && typeof val === "object") {
    const rec = val;
    if ("input" in rec) {
      const fromInput = parseModalitiesForVision(rec.input);
      if (fromInput !== void 0) return fromInput;
    }
    for (const key of ["image", "images", "vision", "imageInput", "image_input", "multimodal"]) {
      if (typeof rec[key] === "boolean") return rec[key];
    }
  }
  return void 0;
}
function extractSupportsVisionFromRecord(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const rec = raw;
  for (const key of [
    "supportsVision",
    "supports_vision",
    "vision",
    "supportsImages",
    "supports_images",
    "supportsImage",
    "supportsImageInput",
    "imageInput",
    "image_input",
    "multimodal"
  ]) {
    if (typeof rec[key] === "boolean") return rec[key];
  }
  for (const key of ["inputModalities", "input_modalities", "modalities"]) {
    if (key in rec && rec[key] !== void 0) {
      const parsed = parseModalitiesForVision(rec[key]);
      if (parsed !== void 0) return parsed;
    }
  }
  for (const nestedKey of ["capabilities", "features", "architecture", "spec", "meta"]) {
    const nested = rec[nestedKey];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      const nRec = nested;
      for (const key of [
        "supportsVision",
        "vision",
        "image",
        "images",
        "imageInput",
        "image_input",
        "multimodal"
      ]) {
        if (typeof nRec[key] === "boolean") return nRec[key];
      }
      for (const key of ["inputModalities", "input_modalities", "modalities", "modality"]) {
        if (key in nRec && nRec[key] !== void 0) {
          const parsed = parseModalitiesForVision(nRec[key]);
          if (parsed !== void 0) return parsed;
        }
      }
    }
  }
  return void 0;
}
async function enrichCatalogWithVisionInfo(ctx, catalog) {
  if (catalog.groups.length === 0) return catalog;
  const llm = getHostService(ctx, "llm");
  if (!llm || typeof llm.resolveModelInfo !== "function" && typeof llm.listModels !== "function") {
    return catalog;
  }
  const needsEnrichment = catalog.groups.some(
    (g) => g.models.some((m) => m.supportsVision === void 0)
  );
  if (!needsEnrichment) return catalog;
  const enrichedGroups = await Promise.all(
    catalog.groups.map(async (group) => {
      const groupNeeds = group.models.some(
        (m) => m.supportsVision === void 0
      );
      if (!groupNeeds) return group;
      let listedMap = null;
      if (typeof llm.listModels === "function") {
        try {
          const rawListed = await llm.listModels(group.id);
          if (Array.isArray(rawListed)) {
            listedMap = /* @__PURE__ */ new Map();
            for (const item of rawListed) {
              if (item && typeof item === "object" && typeof item.id === "string") {
                listedMap.set(String(item.id), item);
              }
            }
          }
        } catch {
        }
      }
      const models = await Promise.all(
        group.models.map(async (model) => {
          if (model.supportsVision !== void 0) {
            return model;
          }
          let supportsVision = listedMap ? extractSupportsVisionFromRecord(listedMap.get(model.id)) : void 0;
          if (typeof llm.resolveModelInfo === "function") {
            try {
              const info = await llm.resolveModelInfo(group.id, model.id);
              const fromInfo = extractSupportsVisionFromRecord(info);
              if (fromInfo !== void 0) supportsVision = fromInfo;
            } catch {
            }
          }
          if (supportsVision === void 0) return model;
          return { ...model, supportsVision };
        })
      );
      return { ...group, models };
    })
  );
  return {
    ...catalog,
    groups: enrichedGroups
  };
}
function normalizeModelCatalog(raw) {
  const empty = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: []
  };
  if (!raw || typeof raw !== "object") return empty;
  const rec = raw;
  const defRaw = rec.default && typeof rec.default === "object" ? rec.default : null;
  const defaultSel = defRaw && typeof defRaw.provider === "string" && typeof defRaw.model === "string" ? {
    provider: defRaw.provider,
    model: defRaw.model,
    ...typeof defRaw.reasoningEffort === "string" ? { reasoningEffort: defRaw.reasoningEffort } : {}
  } : null;
  const groups = Array.isArray(rec.groups) ? rec.groups.filter((g) => Boolean(g && typeof g === "object")).map((g) => ({
    id: String(g.id ?? ""),
    name: String(g.name ?? g.id ?? ""),
    models: Array.isArray(g.models) ? g.models.filter((m) => Boolean(m && typeof m === "object")).map((m) => {
      const rRaw = m.reasoning && typeof m.reasoning === "object" ? m.reasoning : null;
      const efforts = rRaw && Array.isArray(rRaw.efforts) ? rRaw.efforts.filter((e) => Boolean(e && typeof e === "object")).map((e) => ({
        id: String(e.id ?? ""),
        name: String(e.name ?? e.id ?? ""),
        ...typeof e.description === "string" ? { description: e.description } : {}
      })).filter((e) => e.id.length > 0) : [];
      const supportsVision = extractSupportsVisionFromRecord(m);
      return {
        id: String(m.id ?? ""),
        name: String(m.name ?? m.id ?? ""),
        ...typeof m.description === "string" ? { description: m.description } : {},
        ...supportsVision !== void 0 ? { supportsVision } : {},
        ...efforts.length > 0 ? {
          reasoning: {
            efforts,
            ...typeof rRaw?.defaultEffort === "string" ? { defaultEffort: rRaw.defaultEffort } : {}
          }
        } : {}
      };
    }).filter((m) => m.id.length > 0) : []
  })).filter((g) => g.id.length > 0 && g.models.length > 0) : [];
  const failures = Array.isArray(rec.failures) ? rec.failures.filter((f) => Boolean(f && typeof f === "object")).map((f) => ({
    id: String(f.id ?? ""),
    name: String(f.name ?? f.id ?? ""),
    message: String(f.message ?? "Load failed")
  })).filter((f) => f.id.length > 0) : [];
  const routableProviders = Array.isArray(rec.routableProviders) ? rec.routableProviders.filter((p) => typeof p === "string") : groups.map((g) => g.id);
  return { default: defaultSel, routableProviders, groups, failures };
}
async function resolveHostModelCatalog(ctx) {
  const empty = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: []
  };
  const controller = getHostService(ctx, "sessionController");
  if (typeof controller?.modelCatalog === "function") {
    try {
      const normalized = normalizeModelCatalog(await controller.modelCatalog());
      if (normalized.groups.length > 0 || normalized.failures.length > 0) {
        return await enrichCatalogWithVisionInfo(ctx, normalized);
      }
    } catch {
    }
  }
  const llm = getHostService(ctx, "llm");
  if (!llm || typeof llm.listProviders !== "function" || typeof llm.listModels !== "function") {
    return empty;
  }
  let defaultSel = null;
  const defaultModelSvc = getHostService(ctx, "agentDefaultModel");
  if (typeof defaultModelSvc?.currentSelection === "function") {
    try {
      const rawDef = defaultModelSvc.currentSelection();
      if (rawDef && typeof rawDef.provider === "string" && typeof rawDef.model === "string") {
        defaultSel = {
          provider: rawDef.provider,
          model: rawDef.model,
          ...typeof rawDef.reasoningEffort === "string" ? { reasoningEffort: rawDef.reasoningEffort } : {}
        };
      }
    } catch {
    }
  }
  let providers = [];
  try {
    const rawProviders = llm.listProviders();
    if (Array.isArray(rawProviders)) providers = rawProviders;
  } catch {
    return { ...empty, default: defaultSel };
  }
  const groups = [];
  const failures = [];
  await Promise.all(
    providers.map(async (provider) => {
      if (!provider || typeof provider.id !== "string" || !provider.id) return;
      const providerName = typeof provider.name === "string" && provider.name ? provider.name : provider.id;
      try {
        const rawModels = await llm.listModels(provider.id);
        const modelList = Array.isArray(rawModels) ? rawModels : [];
        const entries = await Promise.all(
          modelList.filter(
            (m) => Boolean(m && typeof m.id === "string" && m.id)
          ).map(async (model) => {
            let reasoning;
            let supportsVision = extractSupportsVisionFromRecord(model);
            if (typeof llm.resolveModelInfo === "function") {
              try {
                const info = await llm.resolveModelInfo(provider.id, model.id);
                const infoVision = extractSupportsVisionFromRecord(info);
                if (infoVision !== void 0) supportsVision = infoVision;
                const rawEfforts = info?.reasoning?.efforts;
                if (Array.isArray(rawEfforts) && rawEfforts.length > 0) {
                  const efforts = rawEfforts.filter((e) => Boolean(e && typeof e.id === "string" && e.id)).map((e) => ({
                    id: e.id,
                    name: typeof e.name === "string" && e.name ? e.name : e.id,
                    ...typeof e.description === "string" ? { description: e.description } : {}
                  }));
                  if (efforts.length > 0) {
                    reasoning = {
                      efforts,
                      ...typeof info?.reasoning?.defaultEffort === "string" ? { defaultEffort: info.reasoning.defaultEffort } : {}
                    };
                  }
                }
              } catch {
              }
            }
            return {
              id: model.id,
              name: typeof model.name === "string" && model.name ? model.name : model.id,
              ...typeof model.description === "string" ? { description: model.description } : {},
              ...supportsVision !== void 0 ? { supportsVision } : {},
              ...reasoning ? { reasoning } : {}
            };
          })
        );
        if (entries.length > 0) {
          groups.push({ id: provider.id, name: providerName, models: entries });
        }
      } catch (err) {
        failures.push({
          id: provider.id,
          name: providerName,
          message: err instanceof Error ? err.message : String(err)
        });
      }
    })
  );
  return {
    default: defaultSel,
    routableProviders: groups.map((g) => g.id),
    groups,
    failures
  };
}
function parseModelSelection(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const rec = raw;
  const provider = typeof rec.provider === "string" ? rec.provider.trim() : "";
  const model = typeof rec.model === "string" ? rec.model.trim() : "";
  if (!provider || !model) return void 0;
  const reasoningEffort = typeof rec.reasoningEffort === "string" && rec.reasoningEffort.trim() ? rec.reasoningEffort.trim() : void 0;
  return { provider, model, ...reasoningEffort ? { reasoningEffort } : {} };
}
function resolveDefaultAppModels(catalog) {
  let matched = null;
  for (const g of catalog.groups) {
    const isDeepSeekProvider = /deepseek/i.test(g.id) || /deepseek/i.test(g.name);
    if (!isDeepSeekProvider) continue;
    for (const m of g.models) {
      if (/flash/i.test(m.id) || /flash/i.test(m.name)) {
        matched = {
          provider: g.id,
          model: m.id,
          efforts: m.reasoning?.efforts,
          defaultEffort: m.reasoning?.defaultEffort,
          isFlash: true
        };
        break;
      }
    }
    if (matched) break;
  }
  if (!matched) {
    for (const g of catalog.groups) {
      for (const m of g.models) {
        const label = `${g.id} ${g.name} ${m.id} ${m.name}`;
        if (/deepseek/i.test(label) && /flash/i.test(label)) {
          matched = {
            provider: g.id,
            model: m.id,
            efforts: m.reasoning?.efforts,
            defaultEffort: m.reasoning?.defaultEffort,
            isFlash: true
          };
          break;
        }
      }
      if (matched) break;
    }
  }
  if (!matched && catalog.default) {
    const g = catalog.groups.find((x) => x.id === catalog.default?.provider);
    const m = g?.models.find((x) => x.id === catalog.default?.model);
    matched = {
      provider: catalog.default.provider,
      model: catalog.default.model,
      efforts: m?.reasoning?.efforts,
      defaultEffort: m?.reasoning?.defaultEffort ?? catalog.default.reasoningEffort,
      isFlash: /flash/i.test(catalog.default.model)
    };
  }
  if (!matched && catalog.groups.length > 0 && catalog.groups[0].models.length > 0) {
    const g = catalog.groups[0];
    const m = g.models[0];
    matched = {
      provider: g.id,
      model: m.id,
      efforts: m.reasoning?.efforts,
      defaultEffort: m.reasoning?.defaultEffort,
      isFlash: /flash/i.test(m.id) || /flash/i.test(m.name)
    };
  }
  if (!matched) {
    return { primary: null, auxiliary: null };
  }
  const pickEffort = (preferred) => {
    const efforts = matched.efforts;
    if (Array.isArray(efforts) && efforts.length > 0) {
      const exact = efforts.find((e) => e.id.toLowerCase() === preferred);
      if (exact) return exact.id;
      return preferred === "high" ? efforts[efforts.length - 1].id : efforts[0].id;
    }
    if (matched.isFlash) return preferred;
    return matched.defaultEffort;
  };
  const primaryEffort = pickEffort("high");
  const auxiliaryEffort = pickEffort("low");
  return {
    primary: {
      provider: matched.provider,
      model: matched.model,
      ...primaryEffort ? { reasoningEffort: primaryEffort } : {}
    },
    auxiliary: {
      provider: matched.provider,
      model: matched.model,
      ...auxiliaryEffort ? { reasoningEffort: auxiliaryEffort } : {}
    }
  };
}
async function resolveAppModelsState(ctx, registry) {
  const catalog = await resolveHostModelCatalog(ctx);
  const configured = registry.getAppModelsConfig();
  const defaults = resolveDefaultAppModels(catalog);
  return {
    catalog,
    state: {
      configured,
      effective: {
        primary: configured.primary ?? defaults.primary,
        auxiliary: configured.auxiliary ?? defaults.auxiliary
      }
    }
  };
}
var STRICT_JSON_PROMPT_SUFFIX = "Return ONLY valid JSON with no surrounding markdown code fences or extra commentary. \u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF0C\u7981\u6B62 Markdown \u4EE3\u7801\u5757\u6216\u4EFB\u4F55\u89E3\u91CA\u6587\u5B57\u3002";
var AsyncConcurrencyQueue = class {
  limit;
  active = 0;
  waiters = [];
  constructor(maxConcurrency = DEFAULT_LLM_MAX_CONCURRENCY) {
    this.limit = normalizeLlmMaxConcurrency(maxConcurrency);
  }
  getStats() {
    return {
      active: this.active,
      queued: this.waiters.length,
      maxConcurrency: this.limit
    };
  }
  setLimit(nextLimit) {
    this.limit = normalizeLlmMaxConcurrency(nextLimit);
    this.drain();
    return this.getStats();
  }
  createRelease() {
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.active = Math.max(0, this.active - 1);
      this.drain();
    };
  }
  drain() {
    while (this.active < this.limit && this.waiters.length > 0) {
      const next = this.waiters.shift();
      if (next.settled) continue;
      if (next.signal && next.onAbort) {
        next.signal.removeEventListener("abort", next.onAbort);
      }
      if (next.signal?.aborted) {
        next.settled = true;
        next.reject(new Error("Aborted while waiting in LLM concurrency queue"));
        continue;
      }
      next.settled = true;
      this.active += 1;
      next.resolve(this.createRelease());
    }
  }
  acquire(signal) {
    if (signal?.aborted) {
      return Promise.reject(new Error("Aborted before acquiring LLM concurrency slot"));
    }
    if (this.active < this.limit && this.waiters.length === 0) {
      this.active += 1;
      return Promise.resolve(this.createRelease());
    }
    return new Promise((resolve14, reject) => {
      const waiter = {
        resolve: resolve14,
        reject,
        signal,
        settled: false
      };
      if (signal) {
        const onAbort = () => {
          if (waiter.settled) return;
          waiter.settled = true;
          const idx = this.waiters.indexOf(waiter);
          if (idx >= 0) this.waiters.splice(idx, 1);
          reject(new Error("Aborted while waiting in LLM concurrency queue"));
        };
        waiter.onAbort = onAbort;
        signal.addEventListener("abort", onAbort, { once: true });
      }
      this.waiters.push(waiter);
    });
  }
};
function extractOutermostBalancedJson(text) {
  let start = -1;
  let openChar = "";
  let closeChar = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "{" || ch === "[") {
      start = i;
      openChar = ch;
      closeChar = ch === "{" ? "}" : "]";
      break;
    }
  }
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === openChar) {
      depth += 1;
    } else if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) {
        return text.slice(start, i + 1);
      }
    }
  }
  return null;
}
function parseStrictJsonOutput(rawText) {
  const trimmed = String(rawText ?? "").trim();
  if (!trimmed) {
    return { ok: false, error: "Empty response text" };
  }
  let firstError = "Invalid JSON";
  try {
    const value = JSON.parse(trimmed);
    return { ok: true, value, normalizedText: trimmed };
  } catch (err) {
    firstError = err instanceof Error ? err.message : String(err);
  }
  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
  let match;
  while ((match = fenceRegex.exec(trimmed)) !== null) {
    const candidate = match[1].trim();
    if (!candidate) continue;
    try {
      const value = JSON.parse(candidate);
      return { ok: true, value, normalizedText: candidate };
    } catch {
    }
  }
  const balanced = extractOutermostBalancedJson(trimmed);
  if (balanced) {
    try {
      const value = JSON.parse(balanced);
      return { ok: true, value, normalizedText: balanced };
    } catch {
    }
  }
  return { ok: false, error: firstError };
}
function resolveStructuredJsonSpec(body) {
  const maxRetriesRaw = typeof body.jsonMaxRetries === "number" && Number.isFinite(body.jsonMaxRetries) ? Math.floor(body.jsonMaxRetries) : 3;
  const maxRetries = Math.max(0, Math.min(5, maxRetriesRaw));
  if (body.jsonSchema && typeof body.jsonSchema === "object" && !Array.isArray(body.jsonSchema)) {
    const schemaObj = body.jsonSchema;
    return {
      requested: true,
      responseFormat: { type: "json_schema", json_schema: schemaObj },
      jsonSchema: schemaObj,
      maxRetries
    };
  }
  if (body.responseFormat === "json_object") {
    return {
      requested: true,
      responseFormat: { type: "json_object" },
      maxRetries
    };
  }
  if (body.responseFormat && typeof body.responseFormat === "object" && !Array.isArray(body.responseFormat)) {
    const rf = body.responseFormat;
    if (rf.type === "json_schema" && rf.json_schema && typeof rf.json_schema === "object" && !Array.isArray(rf.json_schema)) {
      const schemaObj = rf.json_schema;
      return {
        requested: true,
        responseFormat: { type: "json_schema", json_schema: schemaObj },
        jsonSchema: schemaObj,
        maxRetries
      };
    }
    if (rf.type === "json_object") {
      return {
        requested: true,
        responseFormat: { type: "json_object" },
        maxRetries
      };
    }
  }
  if (body.json === true) {
    return {
      requested: true,
      responseFormat: { type: "json_object" },
      maxRetries
    };
  }
  return { requested: false, maxRetries: 0 };
}
function isImageUnsupportedError(errMsg, errCode, errStatus) {
  const code = String(errCode || "").toUpperCase();
  if (code === "ABORTED" || code === "INVALID_CREDENTIAL" || code === "QUOTA_EXCEEDED" || code === "ACCOUNT_QUOTA_EXCEEDED" || code === "RATE_LIMITED" || code === "TRANSPORT" || code === "TRANSPORT_ERROR" || code === "NETWORK_ERROR" || code === "TIMEOUT" || code === "ETIMEDOUT" || code === "ECONNRESET" || code === "ECONNREFUSED" || code === "ENOTFOUND" || code === "SERVICE_UNAVAILABLE" || code === "BAD_GATEWAY" || code === "GATEWAY_TIMEOUT" || code === "OVERLOADED") {
    return false;
  }
  if (errStatus === 401 || errStatus === 403 || errStatus === 408 || errStatus === 429 || errStatus === 502 || errStatus === 503 || errStatus === 504) {
    return false;
  }
  if (/\b(?:transport\s+failed|network\s+error|timed?\s*out|socket\s+hang\s+up|econnreset|econnrefused|fetch\s+failed)\b/i.test(
    errMsg
  )) {
    return false;
  }
  if (/IMAGE_UNSUPPORTED|UNSUPPORTED_IMAGE|VISION_NOT_SUPPORTED|MULTIMODAL_NOT_SUPPORTED/i.test(code)) {
    return true;
  }
  const haystack = `${code} ${errMsg}`;
  return /(?:does\s+not|doesn't|not|cannot|can't|unable\s+to|no)\s+(?:support|accept|handle|process|allow|include)[\s\S]{0,40}\b(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(
    haystack
  ) || /\b(?:image|images|image_url|input_image|vision|multimodal)\b[\s\S]{0,40}(?:not\s+supported|unsupported|not\s+allowed|not\s+accepted|not\s+enabled|only\s+supported\s+by|disabled|disallowed)/i.test(
    haystack
  ) || /\b(?:input_modalities|inputModalities)\b[\s\S]{0,60}\b(?:image|vision|unsupported|not\s+supported|not\s+allowed|does\s+not\s+include|only|invalid|mismatch)\b/i.test(
    haystack
  ) || /\b(?:unsupported|invalid|not\s+supported|missing)\b[\s\S]{0,40}\b(?:input_modalities|inputModalities)\b/i.test(
    haystack
  ) || /\bunsupported\s+(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(haystack) || /\b(?:unsupported|invalid|unknown)\s+(?:content\s+type|part\s+type|modality|modalities|variant)[\s\S]{0,40}\b(?:image|image_url|input_image|vision)\b/i.test(
    haystack
  ) || /\b(?:text[\s-]only|only\s+supports?\s+text|expected\s+[`'"]?text[`'"]?)\b/i.test(haystack);
}
function shouldSilentFallbackFromNativeJson(errMsg, errCode, errStatus) {
  if (isImageUnsupportedError(errMsg, errCode, errStatus)) {
    return false;
  }
  const code = String(errCode || "").toUpperCase();
  if (code === "ABORTED" || code === "INVALID_CREDENTIAL" || code === "QUOTA_EXCEEDED" || code === "ACCOUNT_QUOTA_EXCEEDED") {
    return false;
  }
  if (errStatus === 401 || errStatus === 403 || errStatus === 429) {
    return false;
  }
  if (errStatus === 400 || errStatus === 422) {
    return true;
  }
  return /response.?format|json_schema|json_object|structured|unsupported|unknown.*param|invalid.*param|not.*support|unrecognized|extra_forbidden|bad.?request|schema/i.test(
    `${code} ${errMsg}`
  );
}
function normalizeImageMediaType(raw) {
  if (typeof raw !== "string") return null;
  const lower = raw.trim().toLowerCase();
  const normalized = lower === "image/jpg" ? "image/jpeg" : lower;
  if (ALLOWED_IMAGE_MEDIA_TYPES.has(normalized)) {
    return normalized;
  }
  return null;
}
function parseImageDataUrl(url) {
  const match = /^data:([^;,]+);base64,([\s\S]+)$/i.exec(url.trim());
  if (!match) {
    throw new Error(
      "Unsupported image URL: expected a base64 data URL (data:image/png|jpeg|webp;base64,...)."
    );
  }
  const mediaType = normalizeImageMediaType(match[1]);
  if (!mediaType) {
    throw new Error(
      `Unsupported image mediaType "${match[1]}". Allowed: image/png, image/jpeg, image/webp.`
    );
  }
  return { mediaType, data: match[2] };
}
function validateAndNormalizeImagePart(mediaTypeRaw, dataRaw, nameRaw) {
  const trimmed = dataRaw.trim();
  let mediaType;
  let rawBase64;
  if (/^data:/i.test(trimmed)) {
    const parsed = parseImageDataUrl(trimmed);
    if (mediaTypeRaw !== void 0 && mediaTypeRaw !== null && String(mediaTypeRaw).trim() !== "") {
      const explicitMime = normalizeImageMediaType(mediaTypeRaw);
      if (!explicitMime) {
        throw new Error(
          `Unsupported image mediaType "${String(mediaTypeRaw)}". Allowed: image/png, image/jpeg, image/webp.`
        );
      }
    }
    mediaType = parsed.mediaType;
    rawBase64 = parsed.data;
  } else {
    const resolvedMime = normalizeImageMediaType(mediaTypeRaw);
    if (!resolvedMime) {
      throw new Error(
        `Unsupported or missing image mediaType "${String(mediaTypeRaw ?? "")}". Allowed: image/png, image/jpeg, image/webp.`
      );
    }
    mediaType = resolvedMime;
    rawBase64 = trimmed;
  }
  const cleanBase64 = rawBase64.replace(/\s+/g, "");
  if (!cleanBase64 || cleanBase64.length % 4 === 1 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)) {
    throw new Error("Image data must be a valid non-empty base64 string.");
  }
  const padding = cleanBase64.endsWith("==") ? 2 : cleanBase64.endsWith("=") ? 1 : 0;
  const decodedBytes = Math.floor(cleanBase64.length * 3 / 4) - padding;
  if (decodedBytes <= 0) {
    throw new Error("Image data must be non-empty.");
  }
  if (decodedBytes > MAX_DIRECT_LLM_IMAGE_BYTES) {
    throw new Error(
      `Image exceeds maximum allowed size of ${MAX_DIRECT_LLM_IMAGE_BYTES} bytes (6 MiB).`
    );
  }
  const name2 = typeof nameRaw === "string" && nameRaw.trim() ? nameRaw.trim().slice(0, 120) : void 0;
  return {
    type: "image",
    mediaType,
    data: cleanBase64,
    ...name2 ? { name: name2 } : {}
  };
}
function normalizeImageInputItem(raw) {
  if (typeof raw === "string") {
    return validateAndNormalizeImagePart(void 0, raw);
  }
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const rec = raw;
    if (rec.type === "image_url" || "image_url" in rec) {
      const urlVal = typeof rec.image_url === "string" ? rec.image_url : rec.image_url && typeof rec.image_url === "object" && !Array.isArray(rec.image_url) ? rec.image_url.url : void 0;
      if (typeof urlVal !== "string" || !urlVal.trim()) {
        throw new Error("image_url part requires a non-empty url string.");
      }
      return validateAndNormalizeImagePart(void 0, urlVal, rec.name);
    }
    if (typeof rec.data !== "string" || !rec.data.trim()) {
      throw new Error("Image input requires a non-empty base64 data string.");
    }
    return validateAndNormalizeImagePart(rec.mediaType ?? rec.mimeType, rec.data, rec.name);
  }
  throw new Error(
    "Invalid image input: expected a base64 data URL string or { mediaType, data } object."
  );
}
function normalizeMessageContentParts(content, allowImages, imageCounter) {
  if (typeof content === "string") {
    return content ? [{ type: "text", text: content }] : [];
  }
  if (Array.isArray(content)) {
    const parts = [];
    for (const block of content) {
      if (typeof block === "string") {
        if (block) parts.push({ type: "text", text: block });
        continue;
      }
      if (!block || typeof block !== "object" || Array.isArray(block)) continue;
      const rec = block;
      if (rec.type === "image" || rec.type === "image_url") {
        if (!allowImages) continue;
        imageCounter.count += 1;
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`
          );
        }
        parts.push(normalizeImageInputItem(rec));
      } else if (rec.type === "text" && typeof rec.text === "string") {
        if (rec.text) parts.push({ type: "text", text: rec.text });
      } else if (typeof rec.text === "string" && rec.type !== "thinking" && rec.type !== "reasoning") {
        if (rec.text) parts.push({ type: "text", text: rec.text });
      }
    }
    return parts;
  }
  const fallbackText = extractTextFromContent(content);
  return fallbackText ? [{ type: "text", text: fallbackText }] : [];
}
function isImageContentPart(part) {
  if (!part || typeof part !== "object") return false;
  const rec = part;
  if (rec.type === "image" || rec.type === "image_url") return true;
  if (rec.attachment && typeof rec.attachment === "object" && typeof rec.attachment.mediaType === "string" && String(rec.attachment.mediaType).toLowerCase().startsWith("image/")) {
    return true;
  }
  return false;
}
function isInlineImageContentPart(part) {
  if (!part || typeof part !== "object") return false;
  const rec = part;
  return rec.type === "image" && typeof rec.data === "string" && typeof rec.mediaType === "string" && !rec.attachment;
}
function imageExtensionForMediaType(mediaType) {
  if (mediaType === "image/png") return "png";
  if (mediaType === "image/webp") return "webp";
  return "jpg";
}
function messagesHaveImages(messages) {
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) continue;
    for (const part of msg.content) {
      if (isImageContentPart(part)) {
        return true;
      }
    }
  }
  return false;
}
function stripImagesFromMessages(messages) {
  const out = [];
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) {
      out.push(msg);
      continue;
    }
    const textParts = msg.content.filter((part) => !isImageContentPart(part));
    if (textParts.length > 0) {
      out.push({ ...msg, content: textParts });
    } else if (msg.role === "user") {
      out.push({
        ...msg,
        content: [{ type: "text", text: "[image omitted: model does not support image input]" }]
      });
    }
  }
  return out;
}
function stripImagesFromLlmOptions(opts) {
  return {
    ...opts,
    messages: stripImagesFromMessages(opts.messages)
  };
}
async function materializeLlmImageParts(ctx, genOpts) {
  if (!messagesHaveImages(genOpts.messages)) {
    return genOpts;
  }
  const attachments = getHostService(ctx, "attachments");
  if (typeof attachments?.saveImage !== "function") {
    return genOpts;
  }
  let changed = false;
  const nextMessages = [];
  for (const msg of genOpts.messages) {
    if (!Array.isArray(msg.content)) {
      nextMessages.push(msg);
      continue;
    }
    let msgChanged = false;
    const nextContent = [];
    for (const part of msg.content) {
      if (!isInlineImageContentPart(part)) {
        nextContent.push(part);
        continue;
      }
      const buf = Buffer.from(part.data, "base64");
      const ext = imageExtensionForMediaType(part.mediaType);
      const ref = await attachments.saveImage({
        data: buf,
        mediaType: part.mediaType,
        name: part.name || `llm-image.${ext}`
      });
      if (!ref || typeof ref.attachmentId !== "string" || !ref.attachmentId) {
        throw new Error("DSH attachments.saveImage() returned an invalid attachment reference.");
      }
      const resolvedName = ref.name || part.name;
      const attachment = {
        attachmentId: ref.attachmentId,
        mediaType: ref.mediaType ?? part.mediaType,
        bytes: ref.bytes ?? buf.byteLength,
        ...typeof ref.width === "number" ? { width: ref.width } : {},
        ...typeof ref.height === "number" ? { height: ref.height } : {},
        ...resolvedName ? { name: resolvedName } : {}
      };
      nextContent.push({
        type: "image",
        attachment
      });
      msgChanged = true;
      changed = true;
    }
    nextMessages.push(msgChanged ? { ...msg, content: nextContent } : msg);
  }
  return changed ? { ...genOpts, messages: nextMessages } : genOpts;
}
function tryExtractInlinePromptImagePart(part) {
  if (part.type === "image" && part.attachment && typeof part.attachment === "object") {
    return null;
  }
  const typeStr = typeof part.type === "string" ? part.type.trim().toLowerCase() : "";
  const rawDataUrl = typeof part.dataUrl === "string" ? part.dataUrl.trim() : "";
  const rawData = typeof part.data === "string" ? part.data.trim() : "";
  const rawBase64 = typeof part.base64 === "string" ? part.base64.trim() : "";
  const rawImageUrl = typeof part.image_url === "string" ? part.image_url.trim() : part.image_url && typeof part.image_url === "object" && !Array.isArray(part.image_url) ? typeof part.image_url.url === "string" ? String(part.image_url.url).trim() : "" : "";
  const mimeRaw = part.mediaType ?? part.mimeType;
  const hasImageMime = typeof mimeRaw === "string" && /^image\//i.test(mimeRaw.trim());
  const looksLikeImage = typeStr === "image" || typeStr === "image_url" || /^data:image\//i.test(rawDataUrl) || /^data:image\//i.test(rawData) || /^data:image\//i.test(rawBase64) || /^data:image\//i.test(rawImageUrl) || hasImageMime && Boolean(rawDataUrl || rawData || rawBase64);
  if (!looksLikeImage) return null;
  const payload = rawDataUrl || rawImageUrl || rawData || rawBase64;
  if (!payload) return null;
  const normalized = validateAndNormalizeImagePart(mimeRaw, payload, part.name);
  return isInlineImageContentPart(normalized) ? normalized : null;
}
async function materializePromptContentParts(ctx, parts) {
  const attachments = getHostService(ctx, "attachments");
  const out = [];
  for (const part of parts) {
    if (!part || typeof part !== "object") continue;
    const inlineImg = tryExtractInlinePromptImagePart(part);
    if (!inlineImg) {
      out.push(part);
      continue;
    }
    if (typeof attachments?.saveImage !== "function") {
      out.push(inlineImg);
      continue;
    }
    const buf = Buffer.from(inlineImg.data, "base64");
    const ext = imageExtensionForMediaType(inlineImg.mediaType);
    const ref = await attachments.saveImage({
      data: buf,
      mediaType: inlineImg.mediaType,
      name: inlineImg.name || `attachment.${ext}`
    });
    if (!ref || typeof ref.attachmentId !== "string" || !ref.attachmentId) {
      throw new Error("DSH attachments.saveImage() returned an invalid attachment reference.");
    }
    const resolvedName = ref.name || inlineImg.name;
    const attachment = {
      attachmentId: ref.attachmentId,
      mediaType: ref.mediaType ?? inlineImg.mediaType,
      bytes: ref.bytes ?? buf.byteLength,
      ...typeof ref.width === "number" ? { width: ref.width } : {},
      ...typeof ref.height === "number" ? { height: ref.height } : {},
      ...resolvedName ? { name: resolvedName } : {}
    };
    out.push({
      type: "image",
      attachment
    });
  }
  return out;
}
function appendStrongJsonSystemPrompt(existingSystem, jsonSchema) {
  const parts = [];
  if (existingSystem && existingSystem.trim()) {
    parts.push(existingSystem.trim());
  }
  if (jsonSchema) {
    parts.push(`Required JSON schema:
${JSON.stringify(jsonSchema)}`);
  }
  const combined = parts.join("\n\n");
  if (!combined.includes("\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON")) {
    parts.push(STRICT_JSON_PROMPT_SUFFIX);
  }
  return parts.join("\n\n");
}
function buildDirectLlmOptions(body, resolvedModel, signal, structuredSpec) {
  const systemParts = [];
  if (typeof body.system === "string" && body.system.trim()) {
    systemParts.push(body.system.trim());
  }
  const imageCounter = { count: 0 };
  const outMessages = [];
  if (Array.isArray(body.messages)) {
    for (const raw of body.messages) {
      if (!raw || typeof raw !== "object") continue;
      const rec = raw;
      const role = typeof rec.role === "string" ? rec.role.trim().toLowerCase() : "user";
      if (role === "system") {
        const text = extractTextFromContent(rec.content);
        if (text) systemParts.push(text);
      } else if (role === "assistant") {
        const text = extractTextFromContent(rec.content);
        if (!text) continue;
        outMessages.push({
          role: "assistant",
          id: randomUUID(),
          content: [{ type: "text", text }],
          source: {
            kind: "model",
            provider: resolvedModel.provider,
            model: resolvedModel.model
          }
        });
      } else {
        const parts = normalizeMessageContentParts(rec.content, true, imageCounter);
        if (parts.length === 0) continue;
        outMessages.push({
          role: "user",
          content: parts
        });
      }
    }
  }
  if (typeof body.prompt === "string" && body.prompt.trim()) {
    outMessages.push({
      role: "user",
      content: [{ type: "text", text: body.prompt }]
    });
  }
  if (body.images !== void 0) {
    if (!Array.isArray(body.images)) {
      throw new Error("images must be an array.");
    }
    if (body.images.length > 0) {
      const topImages = [];
      for (const rawImg of body.images) {
        imageCounter.count += 1;
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`
          );
        }
        topImages.push(normalizeImageInputItem(rawImg));
      }
      let targetUserMsg;
      for (let i = outMessages.length - 1; i >= 0; i -= 1) {
        if (outMessages[i].role === "user") {
          targetUserMsg = outMessages[i];
          break;
        }
      }
      if (targetUserMsg && Array.isArray(targetUserMsg.content)) {
        targetUserMsg.content = [...targetUserMsg.content, ...topImages];
      } else {
        outMessages.push({
          role: "user",
          content: topImages
        });
      }
    }
  }
  if (outMessages.length === 0) {
    throw new Error("LLM request requires non-empty prompt, messages, or images.");
  }
  if (structuredSpec?.requested || body.json === true) {
    const combined = systemParts.join("\n\n");
    if (structuredSpec?.jsonSchema && !combined.includes("Required JSON schema")) {
      systemParts.push(`Required JSON schema:
${JSON.stringify(structuredSpec.jsonSchema)}`);
    }
    if (!/\bjson\b/i.test(combined)) {
      systemParts.push(STRICT_JSON_PROMPT_SUFFIX);
    }
  }
  const system = systemParts.length > 0 ? systemParts.join("\n\n") : void 0;
  const temperature = typeof body.temperature === "number" && Number.isFinite(body.temperature) ? body.temperature : void 0;
  const maxTokens = typeof body.maxTokens === "number" && Number.isFinite(body.maxTokens) && body.maxTokens > 0 ? Math.floor(body.maxTokens) : void 0;
  const stop = Array.isArray(body.stop) ? body.stop.filter((s) => typeof s === "string" && s.length > 0) : void 0;
  return {
    provider: resolvedModel.provider,
    model: resolvedModel.model,
    ...resolvedModel.reasoningEffort ? { reasoningEffort: resolvedModel.reasoningEffort } : {},
    ...system ? { system } : {},
    messages: outMessages,
    ...temperature !== void 0 ? { temperature } : {},
    ...maxTokens !== void 0 ? { maxTokens } : {},
    ...stop && stop.length > 0 ? { stop } : {},
    ...structuredSpec?.responseFormat ? { responseFormat: structuredSpec.responseFormat } : {},
    signal
  };
}
function classifyStreamChunk(chunk) {
  if (typeof chunk === "string") return { text: chunk, reasoning: "" };
  if (!chunk || typeof chunk !== "object") return { text: "", reasoning: "" };
  const rec = chunk;
  const chunkType = typeof rec.type === "string" ? rec.type : void 0;
  const chunkKind = typeof rec.kind === "string" ? rec.kind : void 0;
  const isReasoningChunk = chunkType === "reasoning-delta" || chunkType === "thinking-delta" || chunkType === "reasoning" || chunkType === "thinking" || chunkKind === "reasoning" || chunkKind === "thinking";
  if (isReasoningChunk) {
    const reasoningText = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : typeof rec.thinking === "string" ? rec.thinking : typeof rec.reasoning === "string" ? rec.reasoning : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
    return { text: "", reasoning: reasoningText, kind: "reasoning" };
  }
  if ((typeof rec.reasoning === "string" || typeof rec.thinking === "string") && typeof rec.delta !== "string" && typeof rec.text !== "string") {
    return {
      text: "",
      reasoning: typeof rec.reasoning === "string" ? rec.reasoning : String(rec.thinking),
      kind: "reasoning"
    };
  }
  const text = extractStreamChunkText(chunk);
  return {
    text,
    reasoning: "",
    ...chunkType ? { kind: chunkType } : {}
  };
}
function extractStreamChunkText(chunk) {
  if (typeof chunk === "string") return chunk;
  if (!chunk || typeof chunk !== "object") return "";
  const rec = chunk;
  if (typeof rec.delta === "string") return rec.delta;
  if (typeof rec.text === "string") return rec.text;
  if (rec.delta && typeof rec.delta === "object") {
    const d = rec.delta;
    if (typeof d.text === "string") return d.text;
  }
  if (typeof rec.content === "string") return rec.content;
  return "";
}
function encodeWsFrame(opcode, payload) {
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 128 | opcode & 15;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 128 | opcode & 15;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 128 | opcode & 15;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}
var WsClient = class {
  socket;
  appId;
  registeredCapabilities = /* @__PURE__ */ new Set();
  onCloseCb;
  buffer = Buffer.alloc(0);
  fragmentedOpcode = null;
  fragmentedChunks = [];
  closed = false;
  closeNotified = false;
  subscriptions = /* @__PURE__ */ new Map();
  constructor(socket, appId, onMessage, onClose) {
    this.socket = socket;
    this.appId = appId;
    this.onCloseCb = onClose;
    socket.on("data", (chunk) => {
      if (this.closed) return;
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.drainFrames(onMessage);
    });
    const cleanup = () => {
      this.closed = true;
      this.clearSubscriptions();
      this.notifyClosedOnce();
    };
    socket.on("close", cleanup);
    socket.on("end", cleanup);
    socket.on("error", cleanup);
  }
  get isClosed() {
    return this.closed || this.socket.destroyed;
  }
  notifyClosedOnce() {
    if (this.closeNotified) return;
    this.closeNotified = true;
    try {
      this.onCloseCb(this);
    } catch {
    }
  }
  sendJson(payload) {
    if (this.closed || this.socket.destroyed) return;
    try {
      const data = Buffer.from(JSON.stringify(payload), "utf8");
      this.socket.write(encodeWsFrame(1, data));
    } catch {
      this.close();
    }
  }
  hasSubscription(sessionId) {
    return this.subscriptions.has(sessionId);
  }
  setSubscription(sessionId, stopFn) {
    this.removeSubscription(sessionId);
    this.subscriptions.set(sessionId, stopFn);
  }
  removeSubscription(sessionId) {
    const stop = this.subscriptions.get(sessionId);
    if (stop) {
      this.subscriptions.delete(sessionId);
      try {
        stop();
      } catch {
      }
    }
  }
  clearSubscriptions() {
    for (const stop of this.subscriptions.values()) {
      try {
        stop();
      } catch {
      }
    }
    this.subscriptions.clear();
  }
  close(code = 1e3) {
    if (this.closed) {
      this.notifyClosedOnce();
      return;
    }
    this.closed = true;
    this.clearSubscriptions();
    try {
      const buf = Buffer.alloc(2);
      buf.writeUInt16BE(code, 0);
      this.socket.write(encodeWsFrame(8, buf));
    } catch {
    }
    this.socket.destroy();
    this.notifyClosedOnce();
  }
  drainFrames(onMessage) {
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0];
      const b1 = this.buffer[1];
      const fin = (b0 & 128) !== 0;
      const opcode = b0 & 15;
      const masked = (b1 & 128) !== 0;
      let payloadLen = b1 & 127;
      let offset = 2;
      if (payloadLen === 126) {
        if (this.buffer.length < 4) return;
        payloadLen = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this.buffer.length < 10) return;
        const bigLen = this.buffer.readBigUInt64BE(2);
        if (bigLen > BigInt(MAX_WS_FRAME_BYTES)) {
          this.close(1009);
          return;
        }
        payloadLen = Number(bigLen);
        offset = 10;
      }
      if (payloadLen > MAX_WS_FRAME_BYTES) {
        this.close(1009);
        return;
      }
      const maskLen = masked ? 4 : 0;
      const totalLen = offset + maskLen + payloadLen;
      if (this.buffer.length < totalLen) return;
      let payload = Buffer.from(this.buffer.subarray(offset + maskLen, totalLen));
      if (masked) {
        const maskKey = this.buffer.subarray(offset, offset + 4);
        for (let i = 0; i < payload.length; i += 1) {
          payload[i] ^= maskKey[i & 3];
        }
      }
      this.buffer = this.buffer.subarray(totalLen);
      if (opcode === 8) {
        this.close(1e3);
        return;
      }
      if (opcode === 9) {
        try {
          this.socket.write(encodeWsFrame(10, payload));
        } catch {
          this.close();
        }
        continue;
      }
      if (opcode === 10) {
        continue;
      }
      if (opcode === 1 || opcode === 2) {
        if (fin) {
          if (opcode === 1) onMessage(this, payload.toString("utf8"));
        } else {
          this.fragmentedOpcode = opcode;
          this.fragmentedChunks = [payload];
        }
      } else if (opcode === 0 && this.fragmentedOpcode !== null) {
        this.fragmentedChunks.push(payload);
        if (fin) {
          const full = Buffer.concat(this.fragmentedChunks);
          const op = this.fragmentedOpcode;
          this.fragmentedOpcode = null;
          this.fragmentedChunks = [];
          if (op === 1) onMessage(this, full.toString("utf8"));
        }
      }
    }
  }
};
function wrapPcm16AsWav(pcm, sampleRate = 24e3, channels = 1) {
  if (pcm.length >= 12 && pcm.subarray(0, 4).toString("ascii") === "RIFF") {
    return pcm;
  }
  const bitsPerSample = 16;
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36, "ascii");
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}
async function collectTtsBytes(result) {
  let sampleRate = 24e3;
  if (result instanceof Uint8Array) {
    return { pcm: Buffer.from(result), sampleRate };
  }
  if (result && typeof result === "object") {
    const obj = result;
    if (typeof obj.sampleRate === "number" && obj.sampleRate > 0) {
      sampleRate = obj.sampleRate;
    }
    if (obj.audio instanceof Uint8Array) {
      return { pcm: Buffer.from(obj.audio), sampleRate };
    }
    if (typeof obj.audioBase64 === "string") {
      return { pcm: Buffer.from(obj.audioBase64, "base64"), sampleRate };
    }
    if (Symbol.asyncIterator in obj) {
      const chunks = [];
      for await (const item of obj) {
        if (item instanceof Uint8Array) {
          chunks.push(Buffer.from(item));
        } else if (item && typeof item === "object") {
          const rec = item;
          if (typeof rec.sampleRate === "number" && rec.sampleRate > 0) {
            sampleRate = rec.sampleRate;
          }
          const bytes = rec.pcm ?? rec.audio ?? rec.chunk ?? rec.data;
          if (bytes instanceof Uint8Array) {
            chunks.push(Buffer.from(bytes));
          } else if (typeof bytes === "string") {
            chunks.push(Buffer.from(bytes, "base64"));
          }
        }
      }
      return { pcm: Buffer.concat(chunks), sampleRate };
    }
  }
  return { pcm: Buffer.alloc(0), sampleRate };
}
function parseTemplatePathTokens(expr) {
  const tokens = [];
  const re = /([A-Za-z0-9_-]+)|\[(\d+)\]/g;
  let match;
  while ((match = re.exec(expr)) !== null) {
    if (match[1] !== void 0) tokens.push(match[1]);
    else if (match[2] !== void 0) tokens.push(Number(match[2]));
  }
  return tokens;
}
function walkPath(rootVal, tokens) {
  let cur = rootVal;
  for (const tok of tokens) {
    if (cur === null || cur === void 0) return void 0;
    if (typeof tok === "number") {
      if (!Array.isArray(cur)) return void 0;
      cur = cur[tok];
    } else {
      if (typeof cur !== "object") return void 0;
      if (!Object.prototype.hasOwnProperty.call(cur, tok)) return void 0;
      cur = cur[tok];
    }
  }
  return cur;
}
function lookupWorkflowExpression(expr, ctx) {
  const tokens = parseTemplatePathTokens(expr.trim());
  if (tokens.length === 0) return void 0;
  const head = tokens[0];
  if (head === "input") {
    if (!ctx.input) return void 0;
    const rest = tokens.slice(1);
    if (rest.length === 0) return ctx.input;
    return walkPath(ctx.input, rest);
  }
  if (head === "prev") {
    if (!ctx.prev) return void 0;
    const rest = tokens.slice(1);
    if (rest.length === 0) return ctx.prev.result;
    if (rest[0] === "result") {
      return walkPath(ctx.prev.result, rest.slice(1));
    }
    const fromResult = walkPath(ctx.prev.result, rest);
    if (fromResult !== void 0) return fromResult;
    return walkPath(ctx.prev, rest);
  }
  if (head === "steps" && typeof tokens[1] === "number") {
    const step = ctx.steps[tokens[1]];
    if (!step) return void 0;
    const rest = tokens.slice(2);
    if (rest.length === 0) return step.result;
    if (rest[0] === "result") {
      return walkPath(step.result, rest.slice(1));
    }
    const fromResult = walkPath(step.result, rest);
    if (fromResult !== void 0) return fromResult;
    return walkPath(step, rest);
  }
  return void 0;
}
function resolveWorkflowTemplate(value, ctx) {
  if (typeof value === "string") {
    const single = /^\{\{\s*([^}]+?)\s*\}\}$/.exec(value);
    if (single) {
      return lookupWorkflowExpression(single[1], ctx);
    }
    if (!value.includes("{{")) return value;
    return value.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_full, expr) => {
      const resolved = lookupWorkflowExpression(expr, ctx);
      if (resolved === void 0 || resolved === null) return "";
      if (typeof resolved === "string") return resolved;
      if (typeof resolved === "number" || typeof resolved === "boolean") return String(resolved);
      if (Array.isArray(resolved) && resolved.every((item) => typeof item === "string")) {
        return resolved.join("\n");
      }
      try {
        return JSON.stringify(resolved);
      } catch {
        return String(resolved);
      }
    });
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveWorkflowTemplate(item, ctx));
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const resolved = resolveWorkflowTemplate(v, ctx);
      if (resolved !== void 0) {
        out[k] = resolved;
      }
    }
    return out;
  }
  return value;
}
var CapabilityBridge = class {
  ctx;
  registry;
  permissions;
  liveActivity;
  helperManager;
  fetchImpl;
  llmQueue;
  host;
  requestedPort;
  wsPollIntervalMs;
  runtimeFilePath;
  wsClients = /* @__PURE__ */ new Set();
  wsAppWaiters = /* @__PURE__ */ new Map();
  autoListenOptions = /* @__PURE__ */ new Map();
  pendingUiCapabilities = /* @__PURE__ */ new Map();
  capabilitiesProvider = null;
  onPendingNav;
  onHotkeyTriggered;
  onHiddenSessionsChanged;
  onOpenSession;
  onDelegatedSessionCreated;
  buildPanels = /* @__PURE__ */ new Map();
  pendingBuildPanelSessions = /* @__PURE__ */ new Map();
  // sessionId -> appId (claimed before spawn)
  pendingPanelQuestions = /* @__PURE__ */ new Map();
  rememberedPanelQuestions = /* @__PURE__ */ new Map();
  hotkeyRuns = /* @__PURE__ */ new Map();
  hostScreenshotActions = /* @__PURE__ */ new Map();
  sessionPromptTitleCache = /* @__PURE__ */ new Map();
  liveTimelineDebounceTimers = /* @__PURE__ */ new Map();
  disposeQuestionListener = null;
  disposeLiveTimelineListener = null;
  server = null;
  boundPort = 0;
  startedAt = "";
  stopped = false;
  constructor(ctx, registry, permissions, options) {
    this.ctx = ctx;
    this.registry = registry;
    this.permissions = permissions;
    this.liveActivity = options?.liveActivity;
    this.helperManager = options?.helperManager;
    this.fetchImpl = options?.fetchImpl;
    this.llmQueue = new AsyncConcurrencyQueue(registry.getLlmMaxConcurrency());
    this.host = options?.host ?? "127.0.0.1";
    this.requestedPort = options?.port ?? 0;
    this.wsPollIntervalMs = options?.wsPollIntervalMs ?? 750;
    this.onPendingNav = options?.onPendingNav;
    this.onHotkeyTriggered = options?.onHotkeyTriggered;
    this.onHiddenSessionsChanged = options?.onHiddenSessionsChanged;
    this.onOpenSession = options?.onOpenSession;
    this.onDelegatedSessionCreated = options?.onDelegatedSessionCreated;
    this.runtimeFilePath = join7(registry.dataDir, "runtime.json");
    this.attachBuildPanelQuestionListener();
    this.attachLiveTimelineBroadcastListener();
  }
  setCapabilitiesProvider(provider) {
    this.capabilitiesProvider = provider;
  }
  registerHostScreenshotAction(spec) {
    const id = typeof spec?.id === "string" ? spec.id.trim() : "";
    const pluginId = typeof spec?.pluginId === "string" ? spec.pluginId.trim() : "";
    const label = typeof spec?.label === "string" ? spec.label.trim() : "";
    if (!id) throw new Error("registerScreenshotAction requires a non-empty id.");
    if (!pluginId) throw new Error("registerScreenshotAction requires a non-empty pluginId.");
    if (!label) throw new Error("registerScreenshotAction requires a non-empty label.");
    if (typeof spec?.handler !== "function") {
      throw new Error("registerScreenshotAction requires a handler function.");
    }
    const normalized = {
      id,
      pluginId,
      label,
      ...typeof spec.description === "string" && spec.description.trim() ? { description: spec.description.trim() } : {},
      ...typeof spec.category === "string" && spec.category.trim() ? { category: spec.category.trim() } : {},
      ...typeof spec.icon === "string" && spec.icon.trim() ? { icon: spec.icon.trim() } : {},
      handler: spec.handler
    };
    this.hostScreenshotActions.set(id, normalized);
    return () => {
      if (this.hostScreenshotActions.get(id) === normalized) {
        this.hostScreenshotActions.delete(id);
      }
    };
  }
  listHostScreenshotActions() {
    return [...this.hostScreenshotActions.values()];
  }
  scheduleLiveTimelineBroadcast(sessionId, reason) {
    if (!sessionId || this.stopped) return;
    const existing = this.liveTimelineDebounceTimers.get(sessionId);
    if (existing) {
      clearTimeout(existing.timer);
    }
    const timer = setTimeout(() => {
      this.liveTimelineDebounceTimers.delete(sessionId);
      if (this.stopped) return;
      const payload = {
        type: "dsh:timeline-update",
        sessionId,
        reason,
        at: (/* @__PURE__ */ new Date()).toISOString()
      };
      for (const client of this.wsClients) {
        if (!client.isClosed) {
          client.sendJson(payload);
        }
      }
    }, 250);
    if (typeof timer.unref === "function") timer.unref();
    this.liveTimelineDebounceTimers.set(sessionId, { timer, reason });
  }
  attachLiveTimelineBroadcastListener() {
    if (this.disposeLiveTimelineListener) return;
    const ctxOn = this.ctx.on;
    if (typeof ctxOn !== "function") return;
    const dispose = ctxOn.call(
      this.ctx,
      "session/event",
      (session, event) => {
        let sid = "";
        if (session && typeof session === "object") {
          const s = session;
          if (typeof s.id === "string" && s.id) sid = s.id;
          else if (typeof s.sessionId === "string" && s.sessionId) sid = s.sessionId;
        }
        const evObj = event && typeof event === "object" ? event : void 0;
        if (!sid && evObj && typeof evObj.sessionId === "string" && evObj.sessionId) {
          sid = evObj.sessionId;
        }
        if (!sid) return;
        const evType = typeof evObj?.type === "string" ? evObj.type : "session/event";
        const reason = evType.startsWith("turn/") ? evType : evType.startsWith("approval/") ? evType : evType.includes("timeline") || evType.includes("todo") ? "timeline" : evType === "tool/call" || evType === "tool/result" ? evType : evType;
        this.scheduleLiveTimelineBroadcast(sid, reason);
      },
      { global: true }
    );
    if (typeof dispose === "function") {
      this.disposeLiveTimelineListener = dispose;
    }
  }
  saveCapturedImageToApp(appId, dataUrl, requestedFilename) {
    const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
      dataUrl.trim()
    );
    if (!match) {
      throw new Error("Captured screenshot is not a valid base64 PNG/JPEG/WebP data URL.");
    }
    const rawMime = match[1].toLowerCase();
    const ext = rawMime === "image/png" ? "png" : rawMime === "image/webp" ? "webp" : "jpg";
    const cleanB64 = match[2].replace(/\s+/g, "");
    const buffer = Buffer.from(cleanB64, "base64");
    if (buffer.length === 0) {
      throw new Error("Captured screenshot buffer is empty.");
    }
    const appDir = this.registry.getAppDir(appId);
    mkdirSync5(appDir, { recursive: true });
    const realAppDir = realpathSync5(appDir);
    const capturesDir = resolve7(realAppDir, "data", "captures");
    if (capturesDir !== realAppDir && !capturesDir.startsWith(realAppDir + sep4)) {
      throw new Error("Captures directory escapes app directory.");
    }
    mkdirSync5(capturesDir, { recursive: true });
    const realCapturesDir = realpathSync5(capturesDir);
    if (realCapturesDir !== realAppDir && !realCapturesDir.startsWith(realAppDir + sep4)) {
      throw new Error("Captures directory symlink escapes app directory.");
    }
    let safeFilename = "";
    if (typeof requestedFilename === "string" && requestedFilename.trim()) {
      const base = basename5(requestedFilename.trim()).replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^\.+/, "").slice(0, 120);
      if (base) {
        safeFilename = /\.(png|jpe?g|webp)$/i.test(base) ? base : `${base}.${ext}`;
      }
    }
    if (!safeFilename) {
      safeFilename = `capture-${Date.now()}-${randomBytes3(3).toString("hex")}.${ext}`;
    }
    const savedPath = resolve7(realCapturesDir, safeFilename);
    if (!savedPath.startsWith(realCapturesDir + sep4)) {
      throw new Error("Invalid capture filename.");
    }
    writeFileSync5(savedPath, buffer);
    return {
      savedPath,
      relativePath: `data/captures/${safeFilename}`
    };
  }
  writeCaptureLatestMeta(savedPath, meta) {
    const serialized = JSON.stringify(meta, null, 2) + "\n";
    const dir = dirname4(savedPath);
    writeFileSync5(resolve7(dir, "latest.meta.json"), serialized, "utf8");
    writeFileSync5(resolve7(dir, "latest.json"), serialized, "utf8");
  }
  extractTimelineFromProjection(raw) {
    if (!raw || typeof raw !== "object") return null;
    const obj = raw;
    const direct = obj.timeline ?? obj.values?.timeline;
    if (direct && typeof direct === "object" && Array.isArray(direct.trees)) {
      return direct;
    }
    if (Array.isArray(obj.trees)) {
      return obj;
    }
    return null;
  }
  computeTimelineTaskStats(timeline) {
    const stats = { total: 0, done: 0, active: 0, pending: 0, blocked: 0 };
    if (!timeline || !Array.isArray(timeline.trees)) return stats;
    for (const tree of timeline.trees) {
      if (!tree || !Array.isArray(tree.tasks)) continue;
      for (const task of tree.tasks) {
        if (!task || task.status === "retired") continue;
        stats.total += 1;
        if (task.status === "done") stats.done += 1;
        else if (task.status === "active") stats.active += 1;
        else if (task.status === "blocked") stats.blocked += 1;
        else stats.pending += 1;
      }
    }
    return stats;
  }
  toIsoStringOrUndefined(raw) {
    if (typeof raw === "number" && Number.isFinite(raw)) {
      return new Date(raw).toISOString();
    }
    if (typeof raw === "string" && raw.trim()) {
      const parsed = Date.parse(raw);
      if (Number.isFinite(parsed)) return new Date(parsed).toISOString();
      return raw.trim();
    }
    return void 0;
  }
  toEpochMs(raw) {
    if (typeof raw === "number" && Number.isFinite(raw)) return raw;
    if (typeof raw === "string" && raw.trim()) {
      const parsed = Date.parse(raw);
      if (Number.isFinite(parsed)) return parsed;
    }
    return 0;
  }
  isRawSessionIdTitle(candidate, sessionId) {
    const trimmed = candidate.trim();
    if (!trimmed) return true;
    const lower = trimmed.toLowerCase();
    const sidLower = sessionId.trim().toLowerCase();
    if (lower === sidLower || sidLower.length >= 8 && lower === sidLower.slice(0, 12)) {
      return true;
    }
    if (/^session[-_][a-z0-9_-]{3,}$/i.test(trimmed)) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed)) return true;
    return false;
  }
  pickHumanSessionTitle(candidates, sessionId, maxLen = 48) {
    for (const raw of candidates) {
      if (typeof raw !== "string") continue;
      const stripped = stripInternalReminderMarkup(raw).replace(/\s+/g, " ").trim();
      if (!stripped) continue;
      const cleaned = cleanSessionTitle(stripped);
      if (!cleaned || this.isRawSessionIdTitle(cleaned, sessionId)) continue;
      return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen - 1).trimEnd()}\u2026` : cleaned;
    }
    return void 0;
  }
  async resolveFirstUserPromptTitle(controller, sessionId, signal) {
    if (this.sessionPromptTitleCache.has(sessionId)) {
      return this.sessionPromptTitleCache.get(sessionId) || void 0;
    }
    if (!controller) return void 0;
    let records = [];
    try {
      if (typeof controller.read === "function") {
        const readRes = await controller.read({ sessionId, limit: 6 }, signal);
        if (Array.isArray(readRes)) {
          records = readRes;
        } else if (readRes && typeof readRes === "object") {
          const obj = readRes;
          if (Array.isArray(obj.records)) records = obj.records;
          else if (Array.isArray(obj.events)) records = obj.events;
          else if (Array.isArray(obj.messages)) records = obj.messages;
        }
      } else if (typeof controller.events === "function") {
        const page = await controller.events(
          { address: { kind: "session", sessionId }, maxMessages: 6 },
          signal
        );
        if (Array.isArray(page?.records)) records = page.records;
      }
    } catch {
      return void 0;
    }
    let resolved = "";
    if (records.length > 0) {
      const { messages } = extractMessagesFromRecords(records);
      const firstUser = messages.find((m) => m.role === "user" && m.text.trim());
      if (firstUser) {
        resolved = this.pickHumanSessionTitle([firstUser.text], sessionId, 40) ?? "";
      } else {
        for (const rec of records) {
          if (!rec || typeof rec !== "object") continue;
          const obj = rec;
          if (obj.role === "user") {
            const txt = extractTextFromContent(obj.content ?? obj.text);
            const picked = this.pickHumanSessionTitle([txt], sessionId, 40);
            if (picked) {
              resolved = picked;
              break;
            }
          }
        }
      }
    }
    if (this.sessionPromptTitleCache.size >= 256) {
      const oldestKey = this.sessionPromptTitleCache.keys().next().value;
      if (oldestKey !== void 0) this.sessionPromptTitleCache.delete(oldestKey);
    }
    this.sessionPromptTitleCache.set(sessionId, resolved);
    return resolved || void 0;
  }
  async buildLiveSessionsPayload(includeHidden, signal) {
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const controller = getHostService(this.ctx, "sessionController");
    const persistence = getHostService(this.ctx, "sessionPersistence");
    const rawHostSessions = await this.registry.discoverAllHostSessions(this.ctx, signal);
    const hiddenSet = new Set(this.registry.listHiddenSessionIds());
    const seen = /* @__PURE__ */ new Set();
    const candidates = rawHostSessions.filter((entry) => {
      const sid = String(entry.id ?? entry.sessionId ?? "").trim();
      if (!sid || seen.has(sid)) return false;
      seen.add(sid);
      const origin = entry.origin ?? entry.header?.origin;
      const parentId = entry.parentSessionId ?? entry.header?.parentSession;
      if (origin === "subagent" || Boolean(parentId)) return false;
      if (!includeHidden && hiddenSet.has(sid)) return false;
      if (!includeHidden) {
        const tag = this.registry.getSessionTag(sid);
        if (tag?.role === "build") return false;
      }
      return true;
    });
    candidates.sort((a, b) => {
      const runDiff = Number(Boolean(b.running)) - Number(Boolean(a.running));
      if (runDiff !== 0) return runDiff;
      const aTs = this.toEpochMs(
        a.updatedAt ?? a.header?.updatedAt ?? a.createdAt ?? a.header?.createdAt
      );
      const bTs = this.toEpochMs(
        b.updatedAt ?? b.header?.updatedAt ?? b.createdAt ?? b.header?.createdAt
      );
      return bTs - aTs;
    });
    const capped = candidates.slice(0, 30);
    const enriched = await Promise.all(
      capped.map(async (entry) => {
        const sessionId = String(entry.id ?? entry.sessionId ?? "").trim();
        const tag = this.registry.getSessionTag(sessionId);
        const manifest = tag?.appId ? this.registry.readManifest(tag.appId) : null;
        let stateObj = null;
        let projObj = null;
        let timeline = null;
        if (controller) {
          const [stRes, projRes] = await Promise.all([
            typeof controller.state === "function" ? controller.state({ sessionId }, signal).catch(() => null) : Promise.resolve(null),
            typeof controller.projections === "function" ? controller.projections({ sessionId }, signal).catch(() => null) : Promise.resolve(null)
          ]);
          if (stRes && typeof stRes === "object") {
            stateObj = stRes;
          }
          if (projRes && typeof projRes === "object") {
            projObj = projRes;
            timeline = this.extractTimelineFromProjection(projRes);
          }
        }
        const running = stateObj !== null ? Boolean(stateObj.running ?? stateObj.busy ?? stateObj.active) : Boolean(entry.running);
        const pendingInput = Array.isArray(
          stateObj?.pendingInput
        ) ? stateObj.pendingInput.filter(
          (item) => item === "approval" || item === "question" || item === "other"
        ) : [];
        const liveActivity = this.liveActivity ? this.liveActivity.snapshot(sessionId, {
          running,
          activeSubagents: 0,
          pendingInput
        }) : {
          phase: pendingInput.includes("approval") ? "approval" : pendingInput.includes("question") ? "question" : running ? "thinking" : "idle",
          activeSubagents: 0
        };
        const taskStats = this.computeTimelineTaskStats(timeline);
        const needsAttention = running && (liveActivity.phase === "approval" || liveActivity.phase === "question" || taskStats.blocked > 0) || pendingInput.length > 0;
        let cwd = typeof stateObj?.cwd === "string" && stateObj.cwd.trim() || typeof entry.cwd === "string" && entry.cwd.trim() || typeof entry.header?.cwd === "string" && entry.header.cwd.trim() || tag?.cwd || void 0;
        let title = this.pickHumanSessionTitle(
          [
            stateObj?.title,
            entry.title,
            entry.header?.title,
            entry.name,
            entry.header?.name,
            entry.summary,
            entry.header?.summary,
            tag?.title
          ],
          sessionId
        );
        if ((!title || !cwd) && typeof persistence?.stat === "function") {
          try {
            const st = await persistence.stat(sessionId);
            if (st && typeof st === "object") {
              if (!cwd) {
                const statCwd = st.cwd ?? st.header?.cwd;
                if (typeof statCwd === "string" && statCwd.trim()) cwd = statCwd.trim();
              }
              if (!title) {
                title = this.pickHumanSessionTitle(
                  [
                    st.title,
                    st.header?.title,
                    st.name,
                    st.header?.name,
                    st.summary,
                    st.header?.summary
                  ],
                  sessionId
                );
              }
            }
          } catch {
          }
        }
        if (!title) {
          const projValues = projObj?.values && typeof projObj.values === "object" ? projObj.values : void 0;
          const allTasks = (timeline?.trees ?? []).flatMap((tree) => tree.tasks ?? []);
          const primaryTaskTitle = allTasks.find((t) => t.status === "active")?.title ?? allTasks.find((t) => t.status === "done")?.title ?? allTasks[0]?.title;
          title = this.pickHumanSessionTitle(
            [
              projObj?.title,
              projValues?.title,
              projValues?.summary,
              timeline?.trees?.[0]?.title,
              primaryTaskTitle
            ],
            sessionId
          );
        }
        if (!title) {
          const promptTitle = await this.resolveFirstUserPromptTitle(controller, sessionId, signal);
          title = promptTitle ?? this.pickHumanSessionTitle([tag?.initialPrompt], sessionId, 40);
        }
        if (!title) {
          const folderName = cwd ? basename5(cwd).trim() : "";
          title = folderName ? `${folderName} \u4F1A\u8BDD` : "DSH \u4F1A\u8BDD";
        }
        const createdAt = this.toIsoStringOrUndefined(
          stateObj?.createdAt ?? entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt
        );
        const updatedAt = this.toIsoStringOrUndefined(
          stateObj?.updatedAt ?? entry.updatedAt ?? entry.header?.updatedAt ?? liveActivity.lastActivityAt ?? tag?.updatedAt ?? createdAt
        );
        return {
          sessionId,
          title,
          ...cwd ? { cwd } : {},
          running,
          hidden: hiddenSet.has(sessionId),
          ...tag?.appId ? { appId: tag.appId } : {},
          ...manifest?.name ? { appName: manifest.name } : {},
          ...tag?.delegated === true ? { delegated: true } : {},
          pendingInput,
          needsAttention,
          timeline,
          taskStats,
          liveActivity,
          ...createdAt ? { createdAt } : {},
          ...updatedAt ? { updatedAt } : {}
        };
      })
    );
    enriched.sort((a, b) => {
      const runDiff = Number(b.running) - Number(a.running);
      if (runDiff !== 0) return runDiff;
      const attDiff = Number(b.needsAttention) - Number(a.needsAttention);
      if (attDiff !== 0) return attDiff;
      return this.toEpochMs(b.updatedAt ?? b.createdAt) - this.toEpochMs(a.updatedAt ?? a.createdAt);
    });
    const recentWorkspaces = [];
    const seenWorkspaces = /* @__PURE__ */ new Set();
    for (const s of enriched) {
      if (!s.cwd) continue;
      const normalizedCwd = s.cwd.replace(/\/+$/, "") || "/";
      if (seenWorkspaces.has(normalizedCwd)) continue;
      seenWorkspaces.add(normalizedCwd);
      recentWorkspaces.push({
        path: normalizedCwd,
        name: basename5(normalizedCwd) || normalizedCwd
      });
      if (recentWorkspaces.length >= 12) break;
    }
    let runningCount = 0;
    let attentionCount = 0;
    let totalTasks = 0;
    let doneTasks = 0;
    let activeTasks = 0;
    let latestUpdate;
    let latestScore = -1;
    let latestTs = -1;
    for (const s of enriched) {
      if (s.running) runningCount += 1;
      if (s.needsAttention) attentionCount += 1;
      totalTasks += s.taskStats.total;
      doneTasks += s.taskStats.done;
      activeTasks += s.taskStats.active;
      const at = s.updatedAt ?? s.createdAt ?? nowIso;
      const ts = this.toEpochMs(at);
      let candidate;
      let score = 0;
      if (s.needsAttention) {
        const text = s.pendingInput.includes("approval") || s.liveActivity.phase === "approval" ? s.liveActivity.toolName ? `\u7B49\u5F85\u5BA1\u6279: ${s.liveActivity.toolName}` : "\u7B49\u5F85\u5BA1\u6279\u786E\u8BA4" : s.pendingInput.includes("question") || s.liveActivity.phase === "question" ? "\u7B49\u5F85\u7528\u6237\u8F93\u5165\u56DE\u7B54" : "\u5B58\u5728\u963B\u585E\u4EFB\u52A1\u9700\u8981\u5173\u6CE8";
        candidate = { sessionId: s.sessionId, sessionTitle: s.title, text, kind: "attention", at };
        score = 4;
      } else {
        const allTasks = (s.timeline?.trees ?? []).flatMap((tree) => tree.tasks ?? []);
        const activeTask = allTasks.find((t) => t.status === "active");
        const doneTasksList = allTasks.filter((t) => t.status === "done");
        const latestDoneTask = doneTasksList.length > 0 ? [...doneTasksList].sort(
          (x, y) => this.toEpochMs(y.updatedAt) - this.toEpochMs(x.updatedAt)
        )[0] : void 0;
        if (activeTask) {
          candidate = {
            sessionId: s.sessionId,
            sessionTitle: s.title,
            text: activeTask.title,
            kind: "active",
            at: this.toIsoStringOrUndefined(activeTask.updatedAt) ?? at
          };
          score = s.running ? 3 : 2;
        } else if (s.running && (s.liveActivity.detail || s.liveActivity.toolName)) {
          const text = s.liveActivity.detail ? `${s.liveActivity.toolName ? `${s.liveActivity.toolName} \xB7 ` : ""}${s.liveActivity.detail}` : s.liveActivity.toolName;
          candidate = { sessionId: s.sessionId, sessionTitle: s.title, text, kind: "active", at };
          score = 2;
        } else if (latestDoneTask) {
          candidate = {
            sessionId: s.sessionId,
            sessionTitle: s.title,
            text: latestDoneTask.title,
            kind: "done",
            at: this.toIsoStringOrUndefined(latestDoneTask.updatedAt) ?? at
          };
          score = 1;
        }
      }
      if (candidate && (score > latestScore || score === latestScore && ts > latestTs)) {
        latestUpdate = candidate;
        latestScore = score;
        latestTs = ts;
      }
    }
    const summary = {
      totalSessions: enriched.length,
      runningCount,
      attentionCount,
      totalTasks,
      doneTasks,
      activeTasks,
      progressRatio: totalTasks > 0 ? Math.min(1, Math.max(0, doneTasks / totalTasks)) : 0,
      ...latestUpdate ? { latestUpdate } : {}
    };
    return {
      ok: true,
      updatedAt: nowIso,
      summary,
      recentWorkspaces,
      sessions: enriched
    };
  }
  listScreenshotActionsForApp(callerAppId) {
    const actions = [];
    for (const spec of this.hostScreenshotActions.values()) {
      actions.push({
        id: spec.id,
        kind: "host-plugin",
        label: spec.label,
        description: spec.description ?? "",
        ...spec.category ? { category: spec.category } : {},
        ...spec.icon ? { icon: spec.icon } : {},
        sourceId: spec.pluginId,
        sourceName: spec.pluginId,
        online: true
      });
    }
    const caps = this.capabilitiesProvider ? this.capabilitiesProvider.listCapabilitiesForApp(callerAppId) : [];
    for (const cap of caps) {
      if (!Array.isArray(cap.uiContexts) || !cap.uiContexts.includes("screenshot")) continue;
      actions.push({
        id: `app:${cap.appId}:${cap.action}`,
        kind: "app-capability",
        label: cap.screenshotMeta?.label || cap.title || cap.action,
        description: cap.screenshotMeta?.description || cap.description,
        ...cap.screenshotMeta?.category ? { category: cap.screenshotMeta.category } : {},
        sourceId: cap.appId,
        sourceName: cap.appName,
        appId: cap.appId,
        action: cap.action,
        ...cap.screenshotMeta?.imageParam ? { imageParam: cap.screenshotMeta.imageParam } : {},
        ...cap.screenshotMeta?.textParam ? { textParam: cap.screenshotMeta.textParam } : {},
        online: cap.online
      });
    }
    return actions;
  }
  async invokeScreenshotActionForApp(callerAppId, actionId, payload, signal) {
    const startedAt = Date.now();
    const trimmedId = actionId.trim();
    let hostSpec = this.hostScreenshotActions.get(trimmedId);
    if (!hostSpec) {
      for (const candidate of this.hostScreenshotActions.values()) {
        if (`plugin:${candidate.pluginId}:${candidate.id}` === trimmedId) {
          hostSpec = candidate;
          break;
        }
      }
    }
    if (hostSpec) {
      try {
        const result = await hostSpec.handler({
          ...payload,
          callerAppId
        });
        return {
          status: 200,
          body: {
            ok: true,
            id: hostSpec.id,
            kind: "host-plugin",
            result,
            durationMs: Date.now() - startedAt
          }
        };
      } catch (err) {
        return {
          status: 500,
          body: {
            ok: false,
            id: hostSpec.id,
            kind: "host-plugin",
            code: "HOST_ACTION_FAILED",
            error: err instanceof Error ? err.message : String(err),
            durationMs: Date.now() - startedAt
          }
        };
      }
    }
    if (!this.capabilitiesProvider) {
      return {
        status: 503,
        body: {
          ok: false,
          id: trimmedId,
          kind: "app-capability",
          code: "CAPABILITIES_UNAVAILABLE",
          error: "AppCapabilitiesManager is not available.",
          durationMs: Date.now() - startedAt
        }
      };
    }
    let targetAppId = "";
    let targetAction = "";
    const appPrefixedMatch = /^app:([^:]+):(.+)$/.exec(trimmedId);
    if (appPrefixedMatch) {
      targetAppId = appPrefixedMatch[1];
      targetAction = appPrefixedMatch[2];
    } else {
      const colonIdx = trimmedId.indexOf(":");
      if (colonIdx > 0) {
        targetAppId = trimmedId.slice(0, colonIdx);
        targetAction = trimmedId.slice(colonIdx + 1);
      }
    }
    if (!targetAppId || !targetAction) {
      return {
        status: 404,
        body: {
          ok: false,
          id: trimmedId,
          kind: "app-capability",
          code: "SCREENSHOT_ACTION_NOT_FOUND",
          error: `Screenshot action "${trimmedId}" not found.`,
          durationMs: Date.now() - startedAt
        }
      };
    }
    const permCheck = this.capabilitiesProvider.canAppInvoke(callerAppId, targetAppId, targetAction);
    if (!permCheck.allowed) {
      return {
        status: 403,
        body: {
          ok: false,
          id: trimmedId,
          kind: "app-capability",
          code: "CAPABILITY_FORBIDDEN",
          error: permCheck.reason || `Capability "${targetAppId}/${targetAction}" is not allowed.`,
          durationMs: Date.now() - startedAt
        }
      };
    }
    const exposed = this.capabilitiesProvider.listCapabilitiesForApp(callerAppId, targetAppId).find((c) => c.action === targetAction);
    if (!exposed || !Array.isArray(exposed.uiContexts) || !exposed.uiContexts.includes("screenshot")) {
      return {
        status: 404,
        body: {
          ok: false,
          id: trimmedId,
          kind: "app-capability",
          code: "SCREENSHOT_ACTION_NOT_FOUND",
          error: `Screenshot action "${trimmedId}" is not declared with uiContexts: ["screenshot"].`,
          durationMs: Date.now() - startedAt
        }
      };
    }
    const mappedInput = payload.extra && typeof payload.extra === "object" && !Array.isArray(payload.extra) ? { ...payload.extra } : {};
    const imageParam = exposed.screenshotMeta?.imageParam;
    const textParam = exposed.screenshotMeta?.textParam;
    const imageVal = typeof payload.imagePath === "string" && payload.imagePath.trim() || typeof payload.imageDataUrl === "string" && payload.imageDataUrl.trim() || void 0;
    const promptStr = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
    const ocrStr = typeof payload.ocrText === "string" ? payload.ocrText.trim() : "";
    const combinedText = textParam === "title" ? (promptStr || ocrStr).split(/\r?\n/)[0]?.trim() || "" : promptStr && ocrStr ? `${promptStr}

${ocrStr}` : promptStr || ocrStr;
    if (imageParam && imageVal && mappedInput[imageParam] === void 0) {
      mappedInput[imageParam] = imageVal;
    }
    if (textParam && combinedText && mappedInput[textParam] === void 0) {
      mappedInput[textParam] = combinedText;
    }
    if (!imageParam && !textParam) {
      if (payload.imagePath && mappedInput.imagePath === void 0) {
        mappedInput.imagePath = payload.imagePath;
      }
      if (payload.imageDataUrl && mappedInput.imageDataUrl === void 0) {
        mappedInput.imageDataUrl = payload.imageDataUrl;
      }
      if (promptStr && mappedInput.prompt === void 0) mappedInput.prompt = promptStr;
      if (ocrStr && mappedInput.ocrText === void 0) mappedInput.ocrText = ocrStr;
    }
    try {
      const outcome = await this.capabilitiesProvider.invokeCapability(
        targetAppId,
        targetAction,
        mappedInput,
        void 0,
        signal
      );
      return {
        status: outcome.ok ? 200 : 500,
        body: {
          ok: outcome.ok,
          id: trimmedId,
          kind: "app-capability",
          ...outcome.ok ? { result: outcome.result } : { error: outcome.error },
          durationMs: Date.now() - startedAt
        }
      };
    } catch (err) {
      const code = err && typeof err === "object" && typeof err.code === "string" ? err.code : "CAPABILITY_ERROR";
      const status = code === "app-center/not-found" ? 404 : code === "app-center/bad-request" ? 400 : code === "app-center/forbidden" ? 403 : code === "app-center/capability-timeout" ? 504 : 500;
      return {
        status,
        body: {
          ok: false,
          id: trimmedId,
          kind: "app-capability",
          code,
          error: err instanceof Error ? err.message : String(err),
          durationMs: Date.now() - startedAt
        }
      };
    }
  }
  resolveDelegationCwd(rawCwd, fallbackDir, createDir) {
    const trimmed = typeof rawCwd === "string" ? rawCwd.trim() : "";
    let target = fallbackDir;
    if (trimmed) {
      if (trimmed.includes("\0")) {
        throw Object.assign(new Error("Invalid cwd path: contains null byte."), {
          code: "INVALID_CWD",
          status: 400
        });
      }
      if (trimmed === "~") {
        target = homedir4();
      } else if (trimmed.startsWith("~/")) {
        target = resolve7(homedir4(), trimmed.slice(2));
      } else {
        target = resolve7(fallbackDir, trimmed);
      }
    }
    const blockedRoots = /* @__PURE__ */ new Set([
      "/",
      "/System",
      "/usr",
      "/bin",
      "/sbin",
      "/etc",
      "/private/etc"
    ]);
    for (const root of blockedRoots) {
      if (target === root || root !== "/" && target.startsWith(`${root}/`)) {
        throw Object.assign(
          new Error(`Refusing to delegate DSH session into protected system path "${target}".`),
          { code: "INVALID_CWD", status: 400 }
        );
      }
    }
    if (!existsSync8(target)) {
      if (!createDir) {
        throw Object.assign(new Error(`Target directory does not exist: "${target}".`), {
          code: "CWD_NOT_FOUND",
          status: 400
        });
      }
      mkdirSync5(target, { recursive: true });
    } else {
      const st = statSync7(target);
      if (!st.isDirectory()) {
        throw Object.assign(new Error(`Target cwd is not a directory: "${target}".`), {
          code: "INVALID_CWD",
          status: 400
        });
      }
    }
    return target;
  }
  async delegateSessionForApp(appId, opts) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw Object.assign(new Error(`App not found: "${appId}"`), {
        code: "APP_NOT_FOUND",
        status: 404
      });
    }
    const allowed = this.capabilitiesProvider ? this.capabilitiesProvider.canAppDelegateToDsh(appId) : this.registry.resolveAppCapabilityPolicy(appId, manifest).allowDshDelegation;
    if (!allowed) {
      throw Object.assign(
        new Error(`DSH delegation is disabled for app "${manifest.name}" (${appId}).`),
        { code: "DSH_DELEGATION_DISABLED", status: 403 }
      );
    }
    const promptText = typeof opts?.prompt === "string" ? opts.prompt.trim() : "";
    if (!promptText) {
      throw Object.assign(new Error("prompt is required to delegate a DSH session."), {
        code: "INVALID_PROMPT",
        status: 400
      });
    }
    const controller = getHostService(this.ctx, "sessionController");
    if (!controller) {
      throw Object.assign(new Error("DSH sessionController is not available."), {
        code: "SERVICE_UNAVAILABLE",
        status: 503
      });
    }
    const appDir = this.registry.getAppDir(appId);
    const cwd = this.resolveDelegationCwd(opts.cwd, appDir, opts.createDir !== false);
    const presetRaw = typeof opts.preset === "string" ? opts.preset.trim() : "ptc";
    const preset = presetRaw === "standard" || presetRaw === "minimal" || presetRaw === "ptc" ? presetRaw : "ptc";
    const cleanedTitle = typeof opts.title === "string" ? cleanSessionTitle(opts.title) : "";
    const title = cleanedTitle || `[${manifest.name}] \u7814\u7A76\u4EFB\u52A1`;
    const extraMeta = opts.metadata && typeof opts.metadata === "object" && !Array.isArray(opts.metadata) ? opts.metadata : {};
    const created = await controller.create({
      cwd,
      agentPreset: preset,
      metadata: {
        ...extraMeta,
        dshAppCenter: true,
        delegatedFromAppId: appId,
        delegatedResearch: true,
        hidden: false
      }
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw Object.assign(new Error("Failed to obtain sessionId from DSH."), {
        code: "DELEGATE_FAILED",
        status: 500
      });
    }
    if (typeof controller.rename === "function") {
      try {
        await controller.rename({ sessionId, title });
      } catch {
      }
    }
    if (opts.model && typeof controller.selectModel === "function") {
      try {
        await controller.selectModel({
          sessionId,
          provider: opts.model.provider,
          model: opts.model.model,
          ...opts.model.reasoningEffort ? { reasoningEffort: opts.model.reasoningEffort } : {}
        });
      } catch {
      }
    }
    const tagRecord = this.registry.tagDelegatedSession(sessionId, appId, {
      title,
      cwd,
      preset,
      prompt: promptText
    });
    const contextSummary = typeof opts.contextSummary === "string" ? opts.contextSummary.trim() : "";
    const combinedPrompt = contextSummary ? `\u3010\u6765\u6E90\u4E0A\u4E0B\u6587\uFF08${manifest.name}\uFF09\u3011
${contextSummary}

\u3010\u7814\u7A76\u4EFB\u52A1\u3011
${promptText}` : promptText;
    const promptSignal = new AbortController().signal;
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID(),
          content: [{ type: "text", text: combinedPrompt }],
          mode: "queue"
        },
        promptSignal
      )
    ).catch(() => {
    });
    const nowIso = tagRecord?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
    const session = {
      sessionId,
      appId,
      appName: manifest.name,
      title,
      cwd,
      preset,
      prompt: promptText,
      running: true,
      createdAt: nowIso,
      updatedAt: nowIso
    };
    this.onDelegatedSessionCreated?.(session);
    if (opts.autoOpen === true) {
      this.openDshSession(sessionId, appId, { title, cwd });
    }
    return session;
  }
  openDshSession(sessionId, appId, meta) {
    this.onOpenSession?.({
      sessionId,
      ...appId ? { appId } : {},
      ...meta?.title ? { title: meta.title } : {},
      ...meta?.cwd ? { cwd: meta.cwd } : {}
    });
    if (process.platform === "darwin" && process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL !== "1") {
      try {
        const child = spawn3(
          "osascript",
          ["-e", 'tell application "System Events" to set frontmost of (first process whose name contains "DSH" or name contains "DeepSeek") to true'],
          { stdio: "ignore" }
        );
        child.unref();
      } catch {
      }
    }
  }
  /**
   * Delegates a heavy/multi-step task from either a system universal hotkey or an app-scoped
   * hotkey into a VISIBLE DSH main session (`hidden: false`, `delegated: true`), supporting
   * optional collected screenshot images with graceful text-only fallback.
   */
  async delegateSessionFromHotkey(originAppId, opts) {
    const isSystem = originAppId === SYSTEM_HOTKEY_APP_ID || !this.registry.readManifest(originAppId);
    const manifest = isSystem ? null : this.registry.readManifest(originAppId);
    const effectiveAppId = manifest ? manifest.id : SYSTEM_HOTKEY_APP_ID;
    const effectiveAppName = manifest ? manifest.name : "\u7CFB\u7EDF\u5FEB\u6377\u952E";
    if (manifest) {
      const allowed = this.capabilitiesProvider ? this.capabilitiesProvider.canAppDelegateToDsh(manifest.id) : this.registry.resolveAppCapabilityPolicy(manifest.id, manifest).allowDshDelegation;
      if (!allowed) {
        throw Object.assign(
          new Error(`DSH delegation is disabled for app "${manifest.name}" (${manifest.id}).`),
          { code: "DSH_DELEGATION_DISABLED", status: 403 }
        );
      }
    }
    const promptText = opts.prompt.trim();
    if (!promptText) {
      throw Object.assign(new Error("prompt is required to delegate a DSH session."), {
        code: "INVALID_PROMPT",
        status: 400
      });
    }
    const controller = getHostService(this.ctx, "sessionController");
    if (!controller) {
      throw Object.assign(new Error("DSH sessionController is not available."), {
        code: "SERVICE_UNAVAILABLE",
        status: 503
      });
    }
    const cwd = manifest ? this.registry.getAppDir(manifest.id) : homedir4();
    const preset = "ptc";
    const cleanedTitle = typeof opts.title === "string" ? cleanSessionTitle(opts.title) : "";
    const title = cleanedTitle || `[${effectiveAppName}] ${promptText.slice(0, 28)}`;
    const created = await controller.create({
      cwd,
      agentPreset: preset,
      metadata: {
        dshAppCenter: true,
        delegatedFromAppId: effectiveAppId,
        delegatedResearch: true,
        delegatedFromHotkey: true,
        hidden: false
      }
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw Object.assign(new Error("Failed to obtain sessionId from DSH."), {
        code: "DELEGATE_FAILED",
        status: 500
      });
    }
    if (typeof controller.rename === "function") {
      try {
        await controller.rename({ sessionId, title });
      } catch {
      }
    }
    const tagRecord = this.registry.tagDelegatedSession(sessionId, effectiveAppId, {
      title,
      cwd,
      preset,
      prompt: promptText
    });
    const contextSummary = typeof opts.contextSummary === "string" ? opts.contextSummary.trim() : "";
    const combinedPrompt = contextSummary ? `\u3010\u6765\u6E90\u4E0A\u4E0B\u6587\uFF08${effectiveAppName}\uFF09\u3011
${contextSummary}

\u3010\u4EFB\u52A1\u3011
${promptText}` : promptText;
    const textOnlyContent = [
      { type: "text", text: combinedPrompt }
    ];
    const content = [
      ...textOnlyContent
    ];
    if (Array.isArray(opts.images) && opts.images.length > 0) {
      for (const img of opts.images.slice(0, MAX_DIRECT_LLM_IMAGES)) {
        const parsed = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
          img.dataUrl.trim()
        );
        if (!parsed) continue;
        const rawMime = parsed[1].toLowerCase();
        const mediaType = rawMime === "image/jpg" ? "image/jpeg" : rawMime;
        content.push({
          type: "image",
          mediaType,
          data: parsed[2].replace(/\s+/g, ""),
          name: `hotkey-capture-${img.index + 1}.${mediaType === "image/jpeg" ? "jpg" : "png"}`
        });
      }
    }
    const promptSignal = new AbortController().signal;
    void (async () => {
      try {
        await controller.prompt(
          {
            sessionId,
            requestId: randomUUID(),
            content,
            mode: "queue"
          },
          promptSignal
        );
      } catch {
        if (content.length > 1) {
          try {
            await controller.prompt(
              {
                sessionId,
                requestId: randomUUID(),
                content: textOnlyContent,
                mode: "queue"
              },
              promptSignal
            );
          } catch {
          }
        }
      }
    })();
    const nowIso = tagRecord?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
    const session = {
      sessionId,
      appId: effectiveAppId,
      appName: effectiveAppName,
      title,
      cwd,
      preset,
      prompt: promptText,
      running: true,
      createdAt: nowIso,
      updatedAt: nowIso
    };
    this.onDelegatedSessionCreated?.(session);
    if (opts.autoOpen !== false) {
      this.openDshSession(sessionId, effectiveAppId, { title, cwd });
    }
    return session;
  }
  /* ---------------- Universal Floating Hotkey Runner Runtime ---------------- */
  getHotkeyRunState(runId) {
    return this.hotkeyRuns.get(runId)?.state ?? null;
  }
  pruneOldHotkeyRuns() {
    const now = Date.now();
    for (const [id, sess] of this.hotkeyRuns.entries()) {
      if (sess.closed && now - sess.createdAt > 5 * 6e4) {
        this.hotkeyRuns.delete(id);
      } else if (now - sess.createdAt > 30 * 6e4 && sess.sseClients.size === 0) {
        this.hotkeyRuns.delete(id);
      }
    }
    while (this.hotkeyRuns.size > 24) {
      const oldestKey = this.hotkeyRuns.keys().next().value;
      if (!oldestKey) break;
      const oldest = this.hotkeyRuns.get(oldestKey);
      if (oldest) this.disposeHotkeyRunSession(oldest);
      this.hotkeyRuns.delete(oldestKey);
    }
  }
  disposeHotkeyRunSession(session) {
    session.closed = true;
    if (session.emitTimer) {
      clearTimeout(session.emitTimer);
      session.emitTimer = void 0;
    }
    try {
      session.abortController?.abort();
    } catch {
    }
    for (const client of [...session.sseClients]) {
      try {
        if (!client.writableEnded) {
          client.write(`event: closed
data: ${JSON.stringify({ runId: session.runId })}

`);
          client.end();
        }
      } catch {
      }
    }
    session.sseClients.clear();
  }
  verifyRunnerToken(runId, candidate) {
    const session = this.hotkeyRuns.get(runId);
    if (!session || !candidate) return null;
    const a = Buffer.from(session.token, "utf8");
    const b = Buffer.from(candidate, "utf8");
    if (a.length !== b.length) return null;
    if (!timingSafeEqual3(a, b)) return null;
    return session;
  }
  extractRunnerToken(req, url) {
    const header = req.headers["x-dsh-runner-token"];
    if (typeof header === "string" && header.trim()) return header.trim();
    const query = url.searchParams.get("token");
    if (query && query.trim()) return query.trim();
    return "";
  }
  emitHotkeyRunState(session, options) {
    session.state.updatedAt = Date.now();
    if (session.sseClients.size === 0) return;
    const flush = () => {
      session.emitTimer = void 0;
      session.lastEmitAt = Date.now();
      const ev = options?.eventName ?? "state";
      const payload = ev === "closed" ? JSON.stringify({ runId: session.runId }) : JSON.stringify(session.state);
      const frame = `event: ${ev}
data: ${payload}

`;
      for (const client of [...session.sseClients]) {
        if (client.writableEnded || client.destroyed) {
          session.sseClients.delete(client);
          continue;
        }
        try {
          client.write(frame);
        } catch {
          session.sseClients.delete(client);
        }
      }
    };
    if (options?.throttle) {
      const elapsed = Date.now() - session.lastEmitAt;
      if (elapsed < 32) {
        if (!session.emitTimer) {
          session.emitTimer = setTimeout(flush, 32 - elapsed);
          if (typeof session.emitTimer.unref === "function") session.emitTimer.unref();
        }
        return;
      }
    }
    if (session.emitTimer) {
      clearTimeout(session.emitTimer);
      session.emitTimer = void 0;
    }
    flush();
  }
  createHotkeyRunSession(binding) {
    this.pruneOldHotkeyRuns();
    const runId = randomUUID();
    const token = randomBytes3(24).toString("base64url");
    const scope = resolveHotkeyScope(binding);
    const inputs = Array.isArray(binding.inputs) ? [...binding.inputs] : [];
    const steps = (binding.steps ?? []).map((step, index) => {
      const kind = step.kind ?? "app-capability";
      return {
        index,
        kind,
        label: step.label?.trim() || (kind === "ai-prompt" ? "AI \u5904\u7406" : kind === "delegate-dsh" ? "\u4EA4\u7ED9 DSH" : kind === "clipboard-write" ? "\u5199\u5165\u526A\u8D34\u677F" : kind === "open-app" ? `\u6253\u5F00 ${step.appId ?? ""}` : kind === "toggle-floating" ? `\u5207\u6362\u60AC\u6D6E\u7A97 ${step.appId ?? ""}` : `${step.appId ?? ""}/${step.action ?? ""}`),
        ...step.appId ? { appId: step.appId } : {},
        ...step.action ? { action: step.action } : {},
        status: "pending"
      };
    });
    const needsInteractiveInput = inputs.includes("prompt") || inputs.includes("voice");
    const hasVisibleAiStep = (binding.steps ?? []).some(
      (s) => (s.kind ?? "app-capability") === "ai-prompt" && s.showResult !== false
    );
    const hudMode = !needsInteractiveInput && !hasVisibleAiStep;
    const now = Date.now();
    const state = {
      runId,
      bindingId: binding.id,
      bindingLabel: binding.label || binding.id,
      shortcut: binding.shortcut || "",
      scope,
      appId: binding.appId,
      status: "collecting",
      hudMode,
      autoRecordVoice: inputs.includes("voice"),
      inputs,
      collected: { text: "", images: [] },
      steps,
      outputText: "",
      messages: [],
      speechAvailable: Boolean(getHostService(this.ctx, "speechController")),
      updatedAt: now
    };
    const session = {
      runId,
      token,
      binding,
      state,
      sseClients: /* @__PURE__ */ new Set(),
      closed: false,
      panelOpened: false,
      createdAt: now,
      lastEmitAt: 0
    };
    this.hotkeyRuns.set(runId, session);
    return session;
  }
  async openHotkeyRunnerPanel(session, initialHeight) {
    if (!this.helperManager || this.boundPort === 0) return false;
    for (const other of [...this.hotkeyRuns.values()]) {
      if (other !== session && other.panelOpened && !other.closed) {
        this.disposeHotkeyRunSession(other);
      }
    }
    const runnerUrl = `http://${this.host}:${this.boundPort}/v1/ui/hotkey-runner?runId=${encodeURIComponent(session.runId)}&token=${encodeURIComponent(session.token)}`;
    const height = initialHeight ?? (session.state.status === "permission_required" ? 220 : session.state.hudMode ? 76 : session.state.status === "streaming" ? 360 : 196);
    try {
      await this.helperManager.floatingOpen({
        appId: HOTKEY_RUNNER_APP_ID,
        url: runnerUrl,
        title: session.state.bindingLabel || "DSH \u5FEB\u6377\u8FD0\u884C",
        width: 580,
        height,
        mode: "spotlight",
        focus: !session.state.hudMode,
        hideOnBlur: false,
        centerOnMouseScreen: true,
        alwaysOnTop: true,
        resizable: false,
        movable: true
      });
      session.panelOpened = true;
      return true;
    } catch {
      return false;
    }
  }
  async collectHotkeyInputs(session) {
    const inputs = session.state.inputs;
    const collected = { text: "", images: [] };
    session.state.collected = collected;
    session.state.missingPermission = void 0;
    session.state.error = void 0;
    session.state.status = "collecting";
    if (inputs.length === 0 || !this.helperManager) {
      return { outcome: "ready" };
    }
    for (const source of inputs) {
      if (source === "screenshot-screen" || source === "screenshot-region") {
        const mode = source === "screenshot-region" ? "region" : "screen";
        try {
          const cap = await this.helperManager.captureScreen(mode, 1920);
          if (cap.cancelled) {
            return { outcome: "cancelled" };
          }
          if (!cap.ok) {
            if (cap.code === "PERMISSION_DENIED" || cap.permission === "screen-recording") {
              session.state.status = "permission_required";
              session.state.hudMode = false;
              session.state.missingPermission = "screen-recording";
              session.state.error = cap.error || "\u9700\u8981\u300C\u5C4F\u5E55\u5F55\u5236\u300D\u6743\u9650\u624D\u80FD\u622A\u53D6\u5C4F\u5E55\u3002";
              this.emitHotkeyRunState(session);
              return { outcome: "permission_required" };
            }
            session.state.error = cap.error || "\u622A\u5C4F\u5931\u8D25";
          } else if (cap.dataUrl) {
            collected.images.push({
              index: collected.images.length,
              source,
              dataUrl: cap.dataUrl,
              mimeType: cap.mimeType || "image/png",
              ...typeof cap.width === "number" ? { width: cap.width } : {},
              ...typeof cap.height === "number" ? { height: cap.height } : {}
            });
          }
        } catch (err) {
          session.state.error = err instanceof Error ? err.message : String(err);
        }
      } else if (source === "clipboard") {
        try {
          const cb = await this.helperManager.readClipboard();
          collected.clipboard = {
            kind: cb.kind,
            ...typeof cb.text === "string" ? { text: cb.text } : {},
            ...Array.isArray(cb.files) && cb.files.length > 0 ? { files: cb.files } : {},
            ...cb.imageDataUrl ? { hasImage: true } : {}
          };
          if (Array.isArray(cb.files) && cb.files.length > 0) {
            collected.files = [...collected.files ?? [], ...cb.files];
          }
          if (cb.imageDataUrl) {
            collected.images.push({
              index: collected.images.length,
              source: "clipboard",
              dataUrl: cb.imageDataUrl,
              mimeType: cb.imageMimeType || "image/png"
            });
          }
        } catch {
        }
      } else if (source === "selection") {
        try {
          const sel = await this.helperManager.captureSelection();
          if (!sel.ok) {
            if (sel.code === "PERMISSION_DENIED" || sel.permission === "accessibility") {
              session.state.status = "permission_required";
              session.state.hudMode = false;
              session.state.missingPermission = "accessibility";
              session.state.error = sel.error || "\u9700\u8981\u300C\u8F85\u52A9\u529F\u80FD\u300D\u6743\u9650\u624D\u80FD\u8BFB\u53D6\u5F53\u524D\u9009\u4E2D\u6587\u672C\u3002";
              this.emitHotkeyRunState(session);
              return { outcome: "permission_required" };
            }
          } else if (typeof sel.text === "string" && sel.text.length > 0) {
            collected.selection = sel.text;
          }
        } catch {
        }
      }
    }
    return { outcome: "ready" };
  }
  buildTemplateInputContext(collected) {
    return {
      text: collected.text || "",
      clipboard: collected.clipboard?.text || "",
      clipboardKind: collected.clipboard?.kind || "empty",
      selection: collected.selection || "",
      files: collected.files ?? collected.clipboard?.files ?? [],
      imageCount: collected.images.length,
      images: collected.images
    };
  }
  async runHotkeySessionSteps(session, signal) {
    const binding = session.binding;
    const bindingScope = resolveHotkeyScope(binding);
    const steps = Array.isArray(binding.steps) ? binding.steps : [];
    const ac = new AbortController();
    session.abortController = ac;
    const onExternalAbort = () => ac.abort();
    signal?.addEventListener("abort", onExternalAbort, { once: true });
    const results = [];
    const stepRecords = [];
    const inputCtx = this.buildTemplateInputContext(session.state.collected);
    session.state.error = void 0;
    session.state.missingPermission = void 0;
    session.state.status = "running";
    session.state.steps.forEach((s) => {
      s.status = "pending";
      s.error = void 0;
      s.summary = void 0;
    });
    this.emitHotkeyRunState(session);
    try {
      for (let i = 0; i < steps.length; i += 1) {
        if (ac.signal.aborted) {
          throw new Error("Workflow execution was cancelled.");
        }
        const step = steps[i];
        const kind = step.kind ?? "app-capability";
        const uiStep = session.state.steps[i];
        if (uiStep) {
          uiStep.status = "running";
          this.emitHotkeyRunState(session);
        }
        const tmplCtx = {
          input: inputCtx,
          prev: stepRecords[stepRecords.length - 1],
          steps: stepRecords
        };
        if (kind === "app-capability") {
          if (!this.capabilitiesProvider) {
            throw new Error("AppCapabilitiesManager is not available.");
          }
          const targetAppId = (step.appId ?? "").trim();
          const targetAction = (step.action ?? "").trim();
          if (!targetAppId || !targetAction) {
            throw new Error(`Workflow step #${i + 1} is missing appId or action.`);
          }
          if (bindingScope === "system") {
            const caps = this.capabilitiesProvider.listExposedCapabilities(targetAppId);
            const matched = caps.find((c) => c.appId === targetAppId && c.action === targetAction);
            if (!matched) {
              throw new Error(`Capability "${targetAppId}/${targetAction}" is not exposed.`);
            }
            if (matched.exposure.allowOtherApps === false) {
              throw new Error(
                `Capability "${targetAppId}/${targetAction}" does not allow cross-app/system hotkey invocation.`
              );
            }
          } else {
            const perm = this.capabilitiesProvider.canAppInvoke(
              binding.appId,
              targetAppId,
              targetAction
            );
            if (!perm.allowed) {
              throw new Error(
                perm.reason || `Workflow step "${targetAppId}/${targetAction}" is not allowed for app "${binding.appId}".`
              );
            }
          }
          const resolvedInput = resolveWorkflowTemplate(step.input ?? {}, tmplCtx);
          const outcome = await this.capabilitiesProvider.invokeCapability(
            targetAppId,
            targetAction,
            resolvedInput,
            { autoWake: true },
            ac.signal
          );
          results.push(outcome);
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: targetAction,
            ok: outcome.ok,
            result: outcome.result,
            error: outcome.error
          });
          if (!outcome.ok) {
            throw new Error(
              outcome.error || `Workflow step "${targetAppId}/${targetAction}" failed.`
            );
          }
          if (uiStep) {
            uiStep.status = "done";
            uiStep.summary = uiStep.label;
          }
          session.state.summaryText = `\u5DF2\u5B8C\u6210\uFF1A${uiStep?.label ?? `${targetAppId}/${targetAction}`}`;
          this.emitHotkeyRunState(session);
          continue;
        }
        if (kind === "ai-prompt") {
          const rawPrompt = typeof step.prompt === "string" ? step.prompt : "";
          const resolvedPromptRaw = resolveWorkflowTemplate(rawPrompt, tmplCtx);
          let resolvedPrompt = typeof resolvedPromptRaw === "string" ? resolvedPromptRaw.trim() : resolvedPromptRaw != null ? JSON.stringify(resolvedPromptRaw) : "";
          if (!resolvedPrompt) {
            const fallbackParts = [
              inputCtx.text,
              inputCtx.selection ? `\u3010\u9009\u4E2D\u6587\u672C\u3011
${inputCtx.selection}` : "",
              inputCtx.clipboard ? `\u3010\u526A\u8D34\u677F\u3011
${inputCtx.clipboard}` : "",
              inputCtx.files.length > 0 ? `\u3010\u6587\u4EF6\u3011
${inputCtx.files.join("\n")}` : ""
            ].filter(Boolean);
            resolvedPrompt = fallbackParts.join("\n\n") || "\u8BF7\u6839\u636E\u5F53\u524D\u4E0A\u4E0B\u6587\u7ED9\u51FA\u7B80\u6D01\u3001\u6E05\u6670\u7684\u56DE\u7B54\u3002";
          }
          let resolvedSystem;
          if (typeof step.systemPrompt === "string" && step.systemPrompt.trim()) {
            const sysRes = resolveWorkflowTemplate(step.systemPrompt, tmplCtx);
            if (typeof sysRes === "string" && sysRes.trim()) resolvedSystem = sysRes.trim();
          }
          const attachImages = step.includeImages !== false && session.state.collected.images.length > 0 ? session.state.collected.images.slice(0, MAX_DIRECT_LLM_IMAGES).map((img) => img.dataUrl) : void 0;
          const showResult = step.showResult !== false;
          let assistantMsg;
          if (showResult) {
            session.state.hudMode = false;
            session.state.status = "streaming";
            session.state.outputText = "";
            if (session.state.messages.length === 0) {
              session.state.messages.push({
                id: randomUUID(),
                role: "user",
                text: inputCtx.text || resolvedPrompt,
                createdAt: Date.now()
              });
            }
            assistantMsg = {
              id: randomUUID(),
              role: "assistant",
              text: "",
              streaming: true,
              createdAt: Date.now()
            };
            session.state.messages.push(assistantMsg);
            if (!session.panelOpened) {
              void this.openHotkeyRunnerPanel(session, 360);
            }
            this.emitHotkeyRunState(session);
          }
          const llmRes = await this.streamLlmDirect(
            {
              role: step.role === "auxiliary" ? "auxiliary" : "primary",
              ...resolvedSystem ? { system: resolvedSystem } : {},
              prompt: resolvedPrompt,
              ...attachImages ? { images: attachImages } : {},
              allowImageFallback: true,
              signal: ac.signal
            },
            (chunk) => {
              if (!showResult) return;
              if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                session.state.outputText += chunk.text;
                if (assistantMsg) assistantMsg.text += chunk.text;
                this.emitHotkeyRunState(session, { throttle: true });
              }
            }
          );
          if (showResult) {
            if (!session.state.outputText && llmRes.text) {
              session.state.outputText = llmRes.text;
            }
            if (assistantMsg) {
              if (!assistantMsg.text && llmRes.text) assistantMsg.text = llmRes.text;
              assistantMsg.streaming = false;
            }
          }
          const aiResult = {
            text: llmRes.text,
            ...llmRes.reasoning ? { reasoning: llmRes.reasoning } : {}
          };
          stepRecords.push({
            kind,
            appId: SYSTEM_HOTKEY_APP_ID,
            action: "ai-prompt",
            ok: true,
            result: aiResult
          });
          if (uiStep) {
            uiStep.status = "done";
            uiStep.summary = `${llmRes.text.length} \u5B57`;
          }
          session.state.summaryText = "AI \u5904\u7406\u5B8C\u6210";
          this.emitHotkeyRunState(session);
          continue;
        }
        if (kind === "delegate-dsh") {
          const resolvedPromptRaw = resolveWorkflowTemplate(step.prompt ?? "", tmplCtx);
          let resolvedPrompt = typeof resolvedPromptRaw === "string" ? resolvedPromptRaw.trim() : resolvedPromptRaw != null ? JSON.stringify(resolvedPromptRaw) : "";
          if (!resolvedPrompt) {
            resolvedPrompt = inputCtx.text || inputCtx.selection || inputCtx.clipboard || binding.label || "\u8BF7\u534F\u52A9\u5904\u7406\u6B64\u4EFB\u52A1";
          }
          const resolvedTitleRaw = step.title ? resolveWorkflowTemplate(step.title, tmplCtx) : void 0;
          const resolvedTitle = typeof resolvedTitleRaw === "string" && resolvedTitleRaw.trim() ? resolvedTitleRaw.trim() : void 0;
          const delegated = await this.delegateSessionFromHotkey(binding.appId, {
            title: resolvedTitle,
            prompt: resolvedPrompt,
            images: step.includeImages !== false ? session.state.collected.images : void 0,
            autoOpen: true
          });
          session.state.delegatedSessionId = delegated.sessionId;
          session.state.summaryText = "\u5DF2\u8F6C\u5165 DSH \u4E3B\u4F1A\u8BDD";
          stepRecords.push({
            kind,
            appId: delegated.appId,
            action: "delegate-dsh",
            ok: true,
            result: {
              sessionId: delegated.sessionId,
              title: delegated.title,
              cwd: delegated.cwd
            }
          });
          if (uiStep) {
            uiStep.status = "done";
            uiStep.summary = delegated.title;
          }
          this.emitHotkeyRunState(session);
          continue;
        }
        if (kind === "clipboard-write") {
          const resolvedTextRaw = resolveWorkflowTemplate(step.text ?? "{{prev.text}}", tmplCtx);
          const textToWrite = typeof resolvedTextRaw === "string" ? resolvedTextRaw : resolvedTextRaw != null ? JSON.stringify(resolvedTextRaw) : "";
          if (this.helperManager) {
            await this.helperManager.writeClipboard(textToWrite);
          }
          stepRecords.push({
            kind,
            appId: SYSTEM_HOTKEY_APP_ID,
            action: "clipboard-write",
            ok: true,
            result: { written: true, text: textToWrite, length: textToWrite.length }
          });
          if (uiStep) {
            uiStep.status = "done";
            uiStep.summary = "\u5DF2\u590D\u5236";
          }
          session.state.summaryText = "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F";
          this.emitHotkeyRunState(session);
          continue;
        }
        if (kind === "open-app") {
          const targetAppId = (step.appId ?? binding.appId ?? "").trim();
          const manifest = targetAppId ? this.registry.readManifest(targetAppId) : null;
          if (!manifest) {
            throw new Error(`App not found: "${targetAppId}"`);
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir);
          if (manifest.displayMode === "app" && existsSync8(bundlePath)) {
            launchBundle(bundlePath);
          } else {
            const nav = this.registry.writePendingNav({ view: "detail", appId: targetAppId });
            this.onPendingNav?.(nav);
          }
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: "open-app",
            ok: true,
            result: { appId: targetAppId, opened: true }
          });
          if (uiStep) {
            uiStep.status = "done";
            uiStep.summary = manifest.name;
          }
          session.state.summaryText = `\u5DF2\u6253\u5F00 ${manifest.name}`;
          this.emitHotkeyRunState(session);
          continue;
        }
        if (kind === "toggle-floating") {
          const targetAppId = (step.appId ?? binding.appId ?? "").trim();
          const toggled = await this.toggleAppFloating(targetAppId);
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: "toggle-floating",
            ok: toggled.ok,
            result: toggled
          });
          if (uiStep) {
            uiStep.status = "done";
          }
          session.state.summaryText = toggled.visible ? "\u5DF2\u6253\u5F00\u60AC\u6D6E\u7A97" : "\u5DF2\u9690\u85CF\u60AC\u6D6E\u7A97";
          this.emitHotkeyRunState(session);
          continue;
        }
      }
      session.state.status = "completed";
      if (!session.state.summaryText) {
        session.state.summaryText = `\u5DF2\u5B8C\u6210\uFF1A${binding.label || binding.id}`;
      }
      this.emitHotkeyRunState(session);
      return { ok: true, action: binding.action, runId: session.runId, results };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const runningStep = session.state.steps.find((s) => s.status === "running");
      if (runningStep) {
        runningStep.status = "error";
        runningStep.error = message;
      }
      session.state.status = "error";
      session.state.hudMode = false;
      session.state.error = message;
      this.emitHotkeyRunState(session);
      console.warn(`[dsh-app-center] hotkey workflow "${binding.id}" failed: ${message}`);
      return { ok: false, action: binding.action, runId: session.runId, results, error: message };
    } finally {
      signal?.removeEventListener("abort", onExternalAbort);
    }
  }
  /**
   * Executes a centralized global hotkey binding (supporting 2-tier system/app scopes,
   * 6 composable pre-input collectors, Spotlight interactive floating runner, and
   * 6 mixed workflow step kinds).
   */
  async executeHotkeyBinding(binding, signal) {
    if (!binding || binding.enabled === false) {
      return { ok: true, action: binding?.action ?? "custom", skipped: true };
    }
    const hasInputs = Array.isArray(binding.inputs) && binding.inputs.length > 0;
    const hasSteps = Array.isArray(binding.steps) && binding.steps.length > 0;
    if (!hasInputs && !hasSteps) {
      const preCapture = binding.preCapture === "region" || binding.preCapture === "screen" ? binding.preCapture : void 0;
      if (preCapture) {
        try {
          const res = await this.runPreCaptureAndOpenFloating(binding.appId, preCapture);
          if (res.skipped) {
            return { ok: true, action: binding.action, skipped: true };
          }
          return {
            ok: res.ok,
            action: binding.action,
            ...res.error ? { error: res.error } : {}
          };
        } catch (err) {
          return {
            ok: false,
            action: binding.action,
            error: err instanceof Error ? err.message : String(err)
          };
        }
      }
      if (binding.action === "toggle-floating") {
        try {
          await this.toggleAppFloating(binding.appId);
        } catch {
        }
        return { ok: true, action: "toggle-floating" };
      }
      if (binding.action === "focus-app") {
        const manifest = this.registry.readManifest(binding.appId);
        if (manifest) {
          const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir);
          if (manifest.displayMode === "app" && existsSync8(bundlePath)) {
            try {
              launchBundle(bundlePath);
            } catch {
            }
          } else {
            const nav = this.registry.writePendingNav({ view: "detail", appId: binding.appId });
            this.onPendingNav?.(nav);
          }
        }
        return { ok: true, action: "focus-app" };
      }
      return { ok: true, action: binding.action };
    }
    const session = this.createHotkeyRunSession(binding);
    const collected = await this.collectHotkeyInputs(session);
    if (collected.outcome === "cancelled") {
      this.disposeHotkeyRunSession(session);
      this.hotkeyRuns.delete(session.runId);
      return { ok: true, action: binding.action, skipped: true };
    }
    if (collected.outcome === "permission_required") {
      await this.openHotkeyRunnerPanel(session, 220);
      return {
        ok: false,
        action: binding.action,
        runId: session.runId,
        error: session.state.error
      };
    }
    const needsInteractiveInput = session.state.inputs.includes("prompt") || session.state.inputs.includes("voice");
    if (needsInteractiveInput) {
      session.state.status = "awaiting_input";
      session.state.hudMode = false;
      this.emitHotkeyRunState(session);
      await this.openHotkeyRunnerPanel(session, 204);
      return {
        ok: true,
        action: binding.action,
        runId: session.runId
      };
    }
    if (this.helperManager) {
      await this.openHotkeyRunnerPanel(session, session.state.hudMode ? 76 : 360);
    }
    return await this.runHotkeySessionSteps(session, signal);
  }
  renderHotkeyRunnerHtml(runId, token, themeParam, langParam) {
    const theme = themeParam === "dark" ? "dark" : themeParam === "light" ? "light" : "auto";
    const lang = langParam === "en" ? "en" : "zh";
    const configJson = JSON.stringify({
      runId,
      token,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      theme,
      lang
    }).replace(/</g, "\\u003c");
    const scriptSrc = `/v1/ui/hotkey-runner.js?runId=${encodeURIComponent(runId)}&token=${encodeURIComponent(token)}`;
    return [
      "<!doctype html>",
      `<html lang="${lang === "en" ? "en" : "zh-CN"}"${theme !== "auto" ? ` data-theme="${theme}"` : ""}>`,
      "<head>",
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      "  <title>DSH Hotkey Runner</title>",
      "  <style>",
      "    :root {",
      "      color-scheme: light dark;",
      "      --dsw-alias-bg-page: #ffffff;",
      "      --dsw-alias-bg-layer: #f7f8fa;",
      "      --dsw-alias-bg-elevated: #ffffff;",
      "      --dsw-alias-bg-subtle: #f1f3f6;",
      "      --dsw-alias-bg-hover: rgba(15, 23, 42, 0.05);",
      "      --dsw-alias-text-primary: #111827;",
      "      --dsw-alias-text-secondary: #4b5563;",
      "      --dsw-alias-text-tertiary: #6b7280;",
      "      --dsw-alias-border-primary: rgba(15, 23, 42, 0.12);",
      "      --dsw-alias-border-subtle: rgba(15, 23, 42, 0.07);",
      "      --dsw-alias-brand-primary: #4176e6;",
      "      --dsw-alias-brand-primary-hover: #3567d4;",
      "      --dsw-alias-brand-bg-subtle: rgba(65, 118, 230, 0.1);",
      "      --dsw-alias-success-primary: #16a34a;",
      "      --dsw-alias-success-bg: rgba(22, 163, 74, 0.1);",
      "      --dsw-alias-warning-primary: #d97706;",
      "      --dsw-alias-warning-bg: rgba(217, 119, 6, 0.1);",
      "      --dsw-alias-danger-primary: #dc2626;",
      "      --dsw-alias-danger-bg: rgba(220, 38, 38, 0.1);",
      "      --dsw-radius-sm: 6px;",
      "      --dsw-radius-md: 10px;",
      "      --dsw-radius-lg: 14px;",
      "      --dsw-elevation-md: 0 10px 32px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.06);",
      "    }",
      "    @media (prefers-color-scheme: dark) {",
      '      :root:not([data-theme="light"]) {',
      "        --dsw-alias-bg-page: #181a1f;",
      "        --dsw-alias-bg-layer: #1f2229;",
      "        --dsw-alias-bg-elevated: #232730;",
      "        --dsw-alias-bg-subtle: #282c36;",
      "        --dsw-alias-bg-hover: rgba(255, 255, 255, 0.06);",
      "        --dsw-alias-text-primary: #f3f4f6;",
      "        --dsw-alias-text-secondary: #b4bcc8;",
      "        --dsw-alias-text-tertiary: #8b95a5;",
      "        --dsw-alias-border-primary: rgba(255, 255, 255, 0.12);",
      "        --dsw-alias-border-subtle: rgba(255, 255, 255, 0.07);",
      "        --dsw-alias-brand-primary: #7aaaff;",
      "        --dsw-alias-brand-primary-hover: #90b9ff;",
      "        --dsw-alias-brand-bg-subtle: rgba(122, 170, 255, 0.14);",
      "        --dsw-alias-success-primary: #4ade80;",
      "        --dsw-alias-success-bg: rgba(74, 222, 128, 0.14);",
      "        --dsw-alias-warning-primary: #fbbf24;",
      "        --dsw-alias-warning-bg: rgba(251, 191, 36, 0.14);",
      "        --dsw-alias-danger-primary: #f87171;",
      "        --dsw-alias-danger-bg: rgba(248, 113, 113, 0.14);",
      "        --dsw-elevation-md: 0 14px 36px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.25);",
      "      }",
      "    }",
      '    :root[data-theme="dark"] {',
      "      --dsw-alias-bg-page: #181a1f;",
      "      --dsw-alias-bg-layer: #1f2229;",
      "      --dsw-alias-bg-elevated: #232730;",
      "      --dsw-alias-bg-subtle: #282c36;",
      "      --dsw-alias-bg-hover: rgba(255, 255, 255, 0.06);",
      "      --dsw-alias-text-primary: #f3f4f6;",
      "      --dsw-alias-text-secondary: #b4bcc8;",
      "      --dsw-alias-text-tertiary: #8b95a5;",
      "      --dsw-alias-border-primary: rgba(255, 255, 255, 0.12);",
      "      --dsw-alias-border-subtle: rgba(255, 255, 255, 0.07);",
      "      --dsw-alias-brand-primary: #7aaaff;",
      "      --dsw-alias-brand-primary-hover: #90b9ff;",
      "      --dsw-alias-brand-bg-subtle: rgba(122, 170, 255, 0.14);",
      "      --dsw-alias-success-primary: #4ade80;",
      "      --dsw-alias-success-bg: rgba(74, 222, 128, 0.14);",
      "      --dsw-alias-warning-primary: #fbbf24;",
      "      --dsw-alias-warning-bg: rgba(251, 191, 36, 0.14);",
      "      --dsw-alias-danger-primary: #f87171;",
      "      --dsw-alias-danger-bg: rgba(248, 113, 113, 0.14);",
      "      --dsw-elevation-md: 0 14px 36px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.25);",
      "    }",
      '    html, body, #root { margin: 0; padding: 0; width: 100%; background: transparent; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif; }',
      "  </style>",
      "</head>",
      "<body>",
      '  <div id="root"></div>',
      `  <script>window.__DSH_HOTKEY_RUNNER_CONFIG__ = ${configJson};</script>`,
      `  <script src="${scriptSrc}"></script>`,
      "</body>",
      "</html>"
    ].join("\n");
  }
  async handleHotkeyRunnerHttp(req, res, method, pathname, url, signal) {
    if (method === "GET" && pathname === "/v1/ui/hotkey-runner") {
      const runId2 = (url.searchParams.get("runId") ?? "").trim();
      const token2 = this.extractRunnerToken(req, url);
      const session2 = this.verifyRunnerToken(runId2, token2);
      if (!session2) {
        this.sendJson(res, 401, { ok: false, error: "Unauthorized runner session." });
        return true;
      }
      const theme = (url.searchParams.get("theme") ?? "auto").trim();
      const lang = (url.searchParams.get("lang") ?? "zh").trim();
      const html = this.renderHotkeyRunnerHtml(runId2, token2, theme, lang);
      this.setCorsHeaders(res);
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": Buffer.byteLength(html),
        "Cache-Control": "no-store"
      });
      res.end(html);
      return true;
    }
    if (method === "GET" && pathname === "/v1/ui/hotkey-runner.js") {
      const runId2 = (url.searchParams.get("runId") ?? "").trim();
      const token2 = this.extractRunnerToken(req, url);
      if (!this.verifyRunnerToken(runId2, token2)) {
        this.sendJson(res, 401, { ok: false, error: "Unauthorized runner bundle request." });
        return true;
      }
      const bundlePath = join7(this.registry.pluginRoot, "hotkey-runner.js");
      if (!existsSync8(bundlePath)) {
        this.sendJson(res, 404, {
          ok: false,
          error: "hotkey-runner.js bundle not found. Run npm run build."
        });
        return true;
      }
      const js = readFileSync7(bundlePath, "utf8");
      this.setCorsHeaders(res);
      res.writeHead(200, {
        "Content-Type": "application/javascript; charset=utf-8",
        "Content-Length": Buffer.byteLength(js),
        "Cache-Control": "no-store"
      });
      res.end(js);
      return true;
    }
    const match = /^\/v1\/hotkey-runner\/([^/]+)(?:\/(.*))?$/.exec(pathname);
    if (!match) return false;
    const runId = decodeURIComponent(match[1]);
    const sub = (match[2] ?? "").replace(/\/+$/, "");
    const token = this.extractRunnerToken(req, url);
    const session = this.verifyRunnerToken(runId, token);
    if (!session) {
      this.sendJson(res, 401, { ok: false, error: "Unauthorized or expired hotkey runner session." });
      return true;
    }
    if (method === "GET" && sub === "") {
      this.sendJson(res, 200, { ok: true, state: session.state });
      return true;
    }
    if (method === "GET" && sub === "events") {
      this.setCorsHeaders(res);
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive"
      });
      session.sseClients.add(res);
      res.write(`event: state
data: ${JSON.stringify(session.state)}

`);
      const ping = setInterval(() => {
        if (res.writableEnded || res.destroyed) return;
        try {
          res.write(": ping\n\n");
        } catch {
        }
      }, 15e3);
      if (typeof ping.unref === "function") ping.unref();
      const cleanup = () => {
        clearInterval(ping);
        session.sseClients.delete(res);
      };
      req.once("close", cleanup);
      res.once("close", cleanup);
      return true;
    }
    if (method === "POST" && sub === "submit") {
      const body = await this.readJsonBody(req);
      if (typeof body.text === "string") {
        session.state.collected.text = body.text.trim();
      }
      if (Array.isArray(body.removeImageIndexes) && body.removeImageIndexes.length > 0) {
        const removeSet = new Set(
          body.removeImageIndexes.filter((n) => typeof n === "number")
        );
        session.state.collected.images = session.state.collected.images.filter((img) => !removeSet.has(img.index)).map((img, idx) => ({ ...img, index: idx }));
      }
      if (body.clearClipboard === true) {
        session.state.collected.clipboard = void 0;
        session.state.collected.files = void 0;
      }
      if (body.clearSelection === true) {
        session.state.collected.selection = void 0;
      }
      session.state.status = "running";
      this.emitHotkeyRunState(session);
      void this.runHotkeySessionSteps(session).catch(() => {
      });
      this.sendJson(res, 200, { ok: true, state: session.state });
      return true;
    }
    if (method === "POST" && sub === "followup") {
      const body = await this.readJsonBody(req);
      const text = typeof body.text === "string" ? body.text.trim() : "";
      if (!text) {
        this.sendJson(res, 400, { ok: false, error: "text is required for follow-up." });
        return true;
      }
      const userMsg = {
        id: randomUUID(),
        role: "user",
        text,
        createdAt: Date.now()
      };
      const assistantMsg = {
        id: randomUUID(),
        role: "assistant",
        text: "",
        streaming: true,
        createdAt: Date.now()
      };
      session.state.messages.push(userMsg, assistantMsg);
      session.state.status = "streaming";
      session.state.hudMode = false;
      session.state.error = void 0;
      this.emitHotkeyRunState(session);
      const llmMessages = session.state.messages.slice(0, -1).map((m) => ({
        role: m.role,
        content: m.text
      }));
      const images = session.state.collected.images.length > 0 ? session.state.collected.images.slice(0, MAX_DIRECT_LLM_IMAGES).map((img) => img.dataUrl) : void 0;
      const ac = new AbortController();
      session.abortController = ac;
      void (async () => {
        try {
          const llmRes = await this.streamLlmDirect(
            {
              role: "primary",
              messages: llmMessages,
              ...images ? { images } : {},
              allowImageFallback: true,
              signal: ac.signal
            },
            (chunk) => {
              if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                assistantMsg.text += chunk.text;
                session.state.outputText = assistantMsg.text;
                this.emitHotkeyRunState(session, { throttle: true });
              }
            }
          );
          if (!assistantMsg.text && llmRes.text) {
            assistantMsg.text = llmRes.text;
            session.state.outputText = llmRes.text;
          }
          assistantMsg.streaming = false;
          session.state.status = "completed";
          this.emitHotkeyRunState(session);
        } catch (err) {
          assistantMsg.streaming = false;
          session.state.status = "error";
          session.state.error = err instanceof Error ? err.message : String(err);
          this.emitHotkeyRunState(session);
        }
      })();
      this.sendJson(res, 200, { ok: true, state: session.state });
      return true;
    }
    if (method === "POST" && sub === "delegate") {
      const body = await this.readJsonBody(req);
      const customPrompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
      const customTitle = typeof body.title === "string" ? body.title.trim() : void 0;
      const contextLines = [];
      if (session.state.collected.selection) {
        contextLines.push(`\u3010\u9009\u4E2D\u6587\u672C\u3011
${session.state.collected.selection}`);
      }
      if (session.state.collected.clipboard?.text) {
        contextLines.push(`\u3010\u526A\u8D34\u677F\u6587\u672C\u3011
${session.state.collected.clipboard.text}`);
      }
      if (session.state.collected.files?.length) {
        contextLines.push(`\u3010\u6587\u4EF6\u3011
${session.state.collected.files.join("\n")}`);
      }
      if (session.state.messages.length > 0) {
        const transcript = session.state.messages.filter((m) => m.text.trim()).map((m) => `${m.role === "user" ? "\u7528\u6237" : "\u52A9\u624B"}\uFF1A${m.text}`).join("\n\n");
        if (transcript) {
          contextLines.push(`\u3010\u6D6E\u7A97\u5BF9\u8BDD\u8BB0\u5F55\u3011
${transcript}`);
        }
      }
      const finalPrompt = customPrompt || session.state.collected.text || session.state.messages[0]?.text || session.binding.prompt || session.state.bindingLabel || "\u8BF7\u7EE7\u7EED\u6DF1\u5165\u5904\u7406\u4E0A\u8FF0\u5185\u5BB9";
      try {
        const delegated = await this.delegateSessionFromHotkey(session.binding.appId, {
          title: customTitle || session.state.bindingLabel,
          prompt: finalPrompt,
          contextSummary: contextLines.join("\n\n") || void 0,
          images: session.state.collected.images,
          autoOpen: true
        });
        session.state.delegatedSessionId = delegated.sessionId;
        session.state.summaryText = "\u5DF2\u8F6C\u5165 DSH \u4E3B\u4F1A\u8BDD";
        this.emitHotkeyRunState(session);
        if (this.helperManager) {
          await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {
          });
        }
        this.disposeHotkeyRunSession(session);
        this.sendJson(res, 200, {
          ok: true,
          sessionId: delegated.sessionId,
          state: session.state
        });
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return true;
    }
    if (method === "POST" && sub === "retry") {
      if (session.state.status === "permission_required") {
        const collected = await this.collectHotkeyInputs(session);
        if (collected.outcome === "cancelled") {
          if (this.helperManager) {
            await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {
            });
          }
          this.disposeHotkeyRunSession(session);
          this.sendJson(res, 200, { ok: true, state: session.state });
          return true;
        }
        if (collected.outcome === "permission_required") {
          this.sendJson(res, 200, { ok: true, state: session.state });
          return true;
        }
        const needsInteractiveInput = session.state.inputs.includes("prompt") || session.state.inputs.includes("voice");
        if (needsInteractiveInput) {
          session.state.status = "awaiting_input";
          this.emitHotkeyRunState(session);
          this.sendJson(res, 200, { ok: true, state: session.state });
          return true;
        }
      }
      session.state.status = "running";
      this.emitHotkeyRunState(session);
      void this.runHotkeySessionSteps(session).catch(() => {
      });
      this.sendJson(res, 200, { ok: true, state: session.state });
      return true;
    }
    if (method === "POST" && sub === "copy") {
      const body = await this.readJsonBody(req);
      const text = typeof body.text === "string" ? body.text : session.state.outputText;
      if (this.helperManager) {
        await this.helperManager.writeClipboard(text);
      }
      this.sendJson(res, 200, { ok: true });
      return true;
    }
    if (method === "POST" && sub === "permission/open") {
      const body = await this.readJsonBody(req);
      const perm = body.permission === "microphone" || body.permission === "screen-recording" || body.permission === "accessibility" ? body.permission : session.state.missingPermission ?? "screen-recording";
      if (this.helperManager) {
        await this.helperManager.openPermissionSettings(perm);
      }
      this.sendJson(res, 200, { ok: true, permission: perm });
      return true;
    }
    if (method === "POST" && sub === "voice/start") {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: "HelperManager is unavailable." });
        return true;
      }
      try {
        const started = await this.helperManager.micStart();
        this.sendJson(res, 200, { ok: true, ...started.recordingId ? { recordingId: started.recordingId } : {} });
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return true;
    }
    if ((method === "GET" || method === "POST") && sub === "voice/level") {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: "HelperManager is unavailable." });
        return true;
      }
      try {
        const lv = await this.helperManager.micLevel();
        this.sendJson(res, 200, lv);
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return true;
    }
    if (method === "POST" && sub === "voice/stop") {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: "HelperManager is unavailable." });
        return true;
      }
      try {
        const stopped = await this.helperManager.micStop();
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, {
            ok: false,
            error: "DSH speechController (STT) is not available."
          });
          return true;
        }
        const tr = await speech.transcribe(
          {
            audioBase64: stopped.wavBase64
          },
          signal
        );
        const text = typeof tr?.text === "string" ? tr.text.trim() : typeof tr?.transcript === "string" ? String(tr.transcript).trim() : "";
        this.sendJson(res, 200, {
          ok: true,
          text,
          durationMs: stopped.durationMs ?? 0
        });
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return true;
    }
    if (method === "POST" && sub === "voice/cancel") {
      if (this.helperManager) {
        await this.helperManager.micCancel().catch(() => {
        });
      }
      this.sendJson(res, 200, { ok: true });
      return true;
    }
    if (method === "POST" && sub === "resize") {
      if (session.closed) {
        this.sendJson(res, 200, { ok: false });
        return true;
      }
      const body = await this.readJsonBody(req);
      const height = Math.max(56, Math.min(720, Number(body.height) || 180));
      const width = Math.max(360, Math.min(820, Number(body.width) || 580));
      if (this.helperManager) {
        await this.helperManager.floatingResize({
          appId: HOTKEY_RUNNER_APP_ID,
          width,
          height,
          animate: body.animate !== false
        }).catch(() => {
        });
      }
      this.sendJson(res, 200, { ok: true });
      return true;
    }
    if (method === "POST" && sub === "close") {
      if (!session.closed && this.helperManager) {
        await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {
        });
      }
      this.disposeHotkeyRunSession(session);
      this.sendJson(res, 200, { ok: true });
      return true;
    }
    this.sendJson(res, 404, { ok: false, error: `Unknown hotkey runner route: ${method} ${pathname}` });
    return true;
  }
  hasAppWsClient(appId) {
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) return true;
    }
    return false;
  }
  waitForAppWsClient(appId, timeoutMs, signal) {
    if (this.hasAppWsClient(appId)) return Promise.resolve(true);
    if (signal?.aborted) return Promise.resolve(false);
    return new Promise((resolvePromise) => {
      let settled = false;
      const done = (connected) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
        const set2 = this.wsAppWaiters.get(appId);
        if (set2) {
          set2.delete(onConnect);
          if (set2.size === 0) this.wsAppWaiters.delete(appId);
        }
        resolvePromise(connected);
      };
      const onConnect = (connected) => done(connected);
      const onAbort = () => done(false);
      const timer = setTimeout(() => done(false), Math.max(200, timeoutMs));
      if (typeof timer.unref === "function") timer.unref();
      signal?.addEventListener("abort", onAbort, { once: true });
      let set = this.wsAppWaiters.get(appId);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        this.wsAppWaiters.set(appId, set);
      }
      set.add(onConnect);
    });
  }
  notifyAppWsWaiters(appId) {
    const set = this.wsAppWaiters.get(appId);
    if (!set || set.size === 0) return;
    for (const cb of [...set]) {
      try {
        cb(true);
      } catch {
      }
    }
  }
  invokeAppUiCapability(appId, action, input, timeoutMs, signal) {
    const candidates = [];
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) candidates.push(client);
    }
    if (candidates.length === 0) {
      return Promise.resolve({ ok: false, error: `No connected WebSocket client for app "${appId}".` });
    }
    const target = [...candidates].reverse().find((c) => c.registeredCapabilities.has(action)) ?? candidates[candidates.length - 1];
    if (signal?.aborted) {
      return Promise.resolve({ ok: false, error: "Capability invocation aborted." });
    }
    const requestId = randomUUID();
    return new Promise((resolvePromise) => {
      const finish = (outcome) => {
        const entry = this.pendingUiCapabilities.get(requestId);
        if (!entry) return;
        this.pendingUiCapabilities.delete(requestId);
        clearTimeout(entry.timer);
        entry.cleanupAbort?.();
        resolvePromise(outcome);
      };
      const timer = setTimeout(() => {
        finish({
          ok: false,
          error: `UI RPC capability "${appId}/${action}" timed out after ${timeoutMs}ms.`
        });
      }, Math.max(500, timeoutMs));
      if (typeof timer.unref === "function") timer.unref();
      const onAbort = () => {
        finish({ ok: false, error: `UI RPC capability "${appId}/${action}" was cancelled.` });
      };
      signal?.addEventListener("abort", onAbort, { once: true });
      this.pendingUiCapabilities.set(requestId, {
        appId,
        resolve: finish,
        timer,
        cleanupAbort: () => signal?.removeEventListener("abort", onAbort)
      });
      target.sendJson({
        type: "capability:invoke",
        requestId,
        appId,
        action,
        input
      });
    });
  }
  async completeLlmDirect(options) {
    const llm = getHostService(this.ctx, "llm");
    if (typeof llm?.stream !== "function") {
      throw new Error("DSH direct llm.stream service is not available.");
    }
    const role = options.role === "auxiliary" ? "auxiliary" : "primary";
    const resolvedModel = parseModelSelection(options.model) ?? (await resolveAppModelsState(this.ctx, this.registry)).state.effective[role] ?? void 0;
    if (!resolvedModel) {
      throw new Error("No LLM model is configured or available in DSH.");
    }
    const body = options;
    const structuredSpec = resolveStructuredJsonSpec(body);
    const effectiveSignal = options.signal ?? new AbortController().signal;
    let genOpts = buildDirectLlmOptions(body, resolvedModel, effectiveSignal, structuredSpec);
    const release = await this.llmQueue.acquire(effectiveSignal);
    try {
      genOpts = await materializeLlmImageParts(this.ctx, genOpts);
      let text = "";
      let reasoning = "";
      let finishReason = "stop";
      let usage;
      for await (const chunk of llm.stream(genOpts)) {
        if (effectiveSignal.aborted) throw new Error("LLM request aborted");
        if (!chunk || typeof chunk !== "object") continue;
        if (chunk.type === "text-delta" && typeof chunk.text === "string") text += chunk.text;
        else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") reasoning += chunk.text;
        else if (chunk.type === "usage" && chunk.usage) usage = chunk.usage;
        else if (chunk.type === "finish" && chunk.reason) {
          finishReason = typeof chunk.reason.kind === "string" ? chunk.reason.kind : "stop";
        }
      }
      const parsedOut = structuredSpec ? parseStrictJsonOutput(text) : void 0;
      const parsedJson = parsedOut?.ok ? parsedOut.value : void 0;
      return {
        ok: true,
        text,
        ...parsedJson !== void 0 ? { parsedJson, jsonMode: "native", jsonRetries: 0 } : {},
        ...reasoning ? { reasoning } : {},
        finishReason,
        ...usage ? { usage } : {},
        model: resolvedModel
      };
    } finally {
      release();
    }
  }
  async streamLlmDirect(options, onChunk) {
    const llm = getHostService(this.ctx, "llm");
    if (typeof llm?.stream !== "function") {
      throw new Error("DSH direct llm.stream service is not available.");
    }
    const role = options.role === "auxiliary" ? "auxiliary" : "primary";
    const resolvedModel = parseModelSelection(options.model) ?? (await resolveAppModelsState(this.ctx, this.registry)).state.effective[role] ?? void 0;
    if (!resolvedModel) {
      throw new Error("No LLM model is configured or available in DSH.");
    }
    const body = options;
    const structuredSpec = resolveStructuredJsonSpec(body);
    const effectiveSignal = options.signal ?? new AbortController().signal;
    let genOpts = buildDirectLlmOptions(body, resolvedModel, effectiveSignal, structuredSpec);
    const release = await this.llmQueue.acquire(effectiveSignal);
    try {
      genOpts = await materializeLlmImageParts(this.ctx, genOpts);
      let text = "";
      let reasoning = "";
      let finishReason = "stop";
      let usage;
      for await (const chunk of llm.stream(genOpts)) {
        if (effectiveSignal.aborted) throw new Error("LLM stream aborted");
        if (!chunk || typeof chunk !== "object") continue;
        if (chunk.type === "text-delta" && typeof chunk.text === "string") {
          text += chunk.text;
          onChunk?.({ type: "text-delta", text: chunk.text });
        } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
          reasoning += chunk.text;
          onChunk?.({ type: "reasoning-delta", text: chunk.text });
        } else if (chunk.type === "usage" && chunk.usage) {
          usage = chunk.usage;
          onChunk?.({ type: "usage", usage });
        } else if (chunk.type === "finish" && chunk.reason) {
          finishReason = typeof chunk.reason.kind === "string" ? chunk.reason.kind : "stop";
        }
      }
      const donePayload = {
        ok: true,
        text,
        ...reasoning ? { reasoning } : {},
        finishReason,
        ...usage ? { usage } : {},
        model: resolvedModel
      };
      onChunk?.({ type: "done", ...donePayload });
      return donePayload;
    } finally {
      release();
    }
  }
  getLlmQueueStats() {
    return this.llmQueue.getStats();
  }
  setLlmMaxConcurrency(limit) {
    return this.llmQueue.setLimit(limit);
  }
  getStatus() {
    if (!this.server || this.boundPort === 0 || this.stopped) return null;
    return {
      running: true,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt,
      runtimeFile: this.runtimeFilePath
    };
  }
  async start(signal) {
    if (signal?.aborted) {
      return {
        running: false,
        host: this.host,
        port: 0,
        httpUrl: "",
        wsUrl: "",
        startedAt: "",
        runtimeFile: this.runtimeFilePath
      };
    }
    this.stopped = false;
    if (this.server && this.boundPort !== 0) {
      return this.getStatus();
    }
    const server = createServer((req, res) => {
      void this.handleHttp(req, res);
    });
    server.on("upgrade", (req, socket) => {
      this.handleUpgrade(req, socket);
    });
    this.server = server;
    await new Promise((resolve14, reject) => {
      let settled = false;
      const finish = (err) => {
        if (settled) return;
        settled = true;
        server.removeListener("error", onError);
        server.removeListener("close", onClose);
        signal?.removeEventListener("abort", onAbort);
        if (err) reject(err);
        else resolve14();
      };
      const onError = (err) => finish(err);
      const onClose = () => finish();
      const onAbort = () => {
        this.stopped = true;
        finish();
      };
      server.once("error", onError);
      server.once("close", onClose);
      signal?.addEventListener("abort", onAbort, { once: true });
      server.listen(this.requestedPort, this.host, () => finish());
    });
    if (this.stopped || signal?.aborted) {
      if (this.server === server) {
        this.server = null;
        this.boundPort = 0;
      }
      server.closeIdleConnections?.();
      server.closeAllConnections?.();
      await new Promise((resolve14) => {
        const timer = setTimeout(resolve14, 1500);
        if (typeof timer.unref === "function") timer.unref();
        try {
          server.close(() => {
            clearTimeout(timer);
            resolve14();
          });
        } catch {
          clearTimeout(timer);
          resolve14();
        }
      });
      return {
        running: false,
        host: this.host,
        port: 0,
        httpUrl: "",
        wsUrl: "",
        startedAt: "",
        runtimeFile: this.runtimeFilePath
      };
    }
    const addr = server.address();
    this.boundPort = addr.port;
    this.startedAt = (/* @__PURE__ */ new Date()).toISOString();
    const runtimeRecord = {
      version: 1,
      pid: process.pid,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt
    };
    mkdirSync5(dirname4(this.runtimeFilePath), { recursive: true });
    writeFileSync5(
      this.runtimeFilePath,
      JSON.stringify(runtimeRecord, null, 2) + "\n",
      { encoding: "utf8", mode: 384 }
    );
    try {
      chmodSync4(this.runtimeFilePath, 384);
    } catch {
    }
    this.attachBuildPanelQuestionListener();
    this.attachLiveTimelineBroadcastListener();
    this.helperManager?.setBridgeUrl(`http://${this.host}:${this.boundPort}`);
    return this.getStatus();
  }
  broadcastToApp(appId, payload) {
    let sent = 0;
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) {
        client.sendJson(payload);
        sent += 1;
      }
    }
    return sent;
  }
  sanitizeWindowId(raw) {
    if (typeof raw !== "string") return void 0;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 96) return void 0;
    if (!/^[A-Za-z0-9._:-]+$/.test(trimmed)) return void 0;
    return trimmed;
  }
  validateFloatingEntry(appId, rawEntry) {
    const trimmed = rawEntry.trim();
    if (!trimmed) {
      throw new Error("Floating entry must not be empty.");
    }
    const qIdx = trimmed.indexOf("?");
    const rawPath = qIdx >= 0 ? trimmed.slice(0, qIdx) : trimmed;
    const rawQuery = qIdx >= 0 ? trimmed.slice(qIdx + 1) : "";
    if (!rawPath || rawPath.includes("\0") || rawPath.includes("\\") || rawPath.startsWith("//") || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(rawPath)) {
      throw new Error(`Invalid floating entry path: ${rawEntry}`);
    }
    let decodedPath = rawPath;
    try {
      decodedPath = decodeURIComponent(rawPath);
    } catch {
      throw new Error(`Malformed floating entry path: ${rawEntry}`);
    }
    const segments = decodedPath.replace(/^\/+/, "").split("/");
    if (segments.some((seg) => seg === "..")) {
      throw new Error(`Floating entry path escapes app directory: ${rawEntry}`);
    }
    const appDir = this.registry.getAppDir(appId);
    const realAppDir = existsSync8(appDir) ? realpathSync5(appDir) : resolve7(appDir);
    const cleanRel = decodedPath.replace(/^\/+/, "");
    const candidate = resolve7(realAppDir, cleanRel);
    if (candidate !== realAppDir && !candidate.startsWith(realAppDir + sep4)) {
      throw new Error(`Floating entry path escapes app directory: ${rawEntry}`);
    }
    if (existsSync8(candidate)) {
      const realCandidate = realpathSync5(candidate);
      if (realCandidate !== realAppDir && !realCandidate.startsWith(realAppDir + sep4)) {
        throw new Error(`Floating entry symlink escapes app directory: ${rawEntry}`);
      }
    }
    return rawQuery ? `${rawPath}?${rawQuery}` : rawPath;
  }
  buildFloatingPanelOptions(appId, overrides) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App "${appId}" not found.`);
    }
    const status = this.getStatus();
    if (!status?.httpUrl) {
      throw new Error("Capability Bridge is not running.");
    }
    const fl = manifest.runtime?.floating;
    const safeEntry = typeof overrides?.entry === "string" && overrides.entry.trim() ? this.validateFloatingEntry(appId, overrides.entry) : void 0;
    let url = typeof overrides?.url === "string" && overrides.url.trim() || this.registry.buildFloatingUrl(manifest, status.httpUrl, safeEntry);
    if (overrides?.query && typeof overrides.query === "object" && !Array.isArray(overrides.query)) {
      const parsed = new URL(url);
      for (const [k, v] of Object.entries(overrides.query)) {
        if (!k || v === void 0 || v === null) continue;
        parsed.searchParams.set(k, String(v));
      }
      url = parsed.toString();
    }
    const windowId = this.sanitizeWindowId(overrides?.windowId);
    const minWidth = typeof overrides?.minWidth === "number" && Number.isFinite(overrides.minWidth) && overrides.minWidth > 0 ? Math.round(overrides.minWidth) : void 0;
    const minHeight = typeof overrides?.minHeight === "number" && Number.isFinite(overrides.minHeight) && overrides.minHeight > 0 ? Math.round(overrides.minHeight) : void 0;
    const opacity = typeof overrides?.opacity === "number" && Number.isFinite(overrides.opacity) ? Math.min(1, Math.max(0.2, overrides.opacity)) : void 0;
    return {
      appId,
      ...windowId ? { windowId } : {},
      url,
      title: overrides?.title ?? fl?.title ?? manifest.name,
      width: overrides?.width ?? fl?.width ?? 440,
      height: overrides?.height ?? fl?.height ?? 72,
      ...minWidth !== void 0 ? { minWidth } : {},
      ...minHeight !== void 0 ? { minHeight } : {},
      ...typeof overrides?.x === "number" && Number.isFinite(overrides.x) ? { x: overrides.x } : typeof fl?.x === "number" ? { x: fl.x } : {},
      ...typeof overrides?.y === "number" && Number.isFinite(overrides.y) ? { y: overrides.y } : typeof fl?.y === "number" ? { y: fl.y } : {},
      ...opacity !== void 0 ? { opacity } : {},
      mode: overrides?.mode ?? ((fl?.height ?? 72) <= 120 ? "capsule" : "panel"),
      alwaysOnTop: overrides?.alwaysOnTop ?? fl?.alwaysOnTop ?? true,
      resizable: overrides?.resizable ?? false,
      movable: overrides?.movable ?? fl?.movableByBackground ?? true,
      ...typeof overrides?.focus === "boolean" ? { focus: overrides.focus } : {},
      ...typeof overrides?.hideOnBlur === "boolean" ? { hideOnBlur: overrides.hideOnBlur } : {}
    };
  }
  computePreCaptureWindowBounds(mode, imgWidth, imgHeight, region) {
    return computeRegionAnchoredStudioBounds(mode, imgWidth, imgHeight, region);
  }
  resolvePrimaryAppPreCapture(appId) {
    const manifest = this.registry.readManifest(appId);
    const declared = manifest?.runtime?.hotkeys;
    if (Array.isArray(declared) && declared.length > 0) {
      const primaryToggle = declared.find(
        (hk) => hk && hk.action === "toggle-floating" && (hk.preCapture === "region" || hk.preCapture === "screen")
      );
      if (primaryToggle?.preCapture === "region" || primaryToggle?.preCapture === "screen") {
        return primaryToggle.preCapture;
      }
      const first = declared[0];
      if (first?.preCapture === "region" || first?.preCapture === "screen") {
        return first.preCapture;
      }
    }
    const bindings = this.registry.listHotkeys().filter((h) => h.appId === appId && h.enabled !== false && (!h.steps || h.steps.length === 0));
    const matched = bindings.find(
      (h) => h.preCapture === "region" || h.preCapture === "screen"
    );
    return matched?.preCapture;
  }
  async runPreCaptureAndOpenFloating(appId, mode) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App "${appId}" not found.`);
    }
    const cap = await this.helperManager.captureScreen(mode, 2560);
    if (cap.cancelled) {
      return { ok: true, visible: false, skipped: true };
    }
    if (!cap.ok || typeof cap.dataUrl !== "string" || !cap.dataUrl) {
      return {
        ok: false,
        visible: false,
        error: cap.error || "Screen capture failed."
      };
    }
    const region = normalizeCaptureRegion(cap.region);
    const saved = this.saveCapturedImageToApp(appId, cap.dataUrl, "latest.png");
    const meta = {
      ...typeof cap.width === "number" && Number.isFinite(cap.width) ? { width: cap.width } : {},
      ...typeof cap.height === "number" && Number.isFinite(cap.height) ? { height: cap.height } : {},
      mimeType: cap.mimeType || "image/png",
      mode,
      capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
      savedPath: saved.savedPath,
      relativePath: saved.relativePath,
      ...region ? { region } : {}
    };
    this.writeCaptureLatestMeta(saved.savedPath, meta);
    const bounds = this.computePreCaptureWindowBounds(mode, cap.width, cap.height, region);
    const baseEntry = manifest.runtime?.floating?.entry || manifest.runtime?.entry || "ui/floating.html";
    const sepChar = baseEntry.includes("?") ? "&" : "?";
    const entry = `${baseEntry}${sepChar}capture=latest&ts=${Date.now()}`;
    const opened = await this.openAppFloating(appId, {
      entry,
      ...typeof bounds.x === "number" ? { x: bounds.x } : {},
      ...typeof bounds.y === "number" ? { y: bounds.y } : {},
      width: bounds.width,
      height: bounds.height,
      mode: "panel",
      resizable: true,
      skipPreCapture: true
    });
    return {
      ok: Boolean(opened.ok),
      visible: Boolean(opened.visible),
      skipped: false
    };
  }
  async openAppFloating(appId, overrides) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const hasExplicitWindowId = Boolean(this.sanitizeWindowId(overrides?.windowId));
    if (!overrides?.skipPreCapture && !hasExplicitWindowId && !overrides?.entry && !overrides?.url) {
      const primaryPreCapture = this.resolvePrimaryAppPreCapture(appId);
      if (primaryPreCapture) {
        const res = await this.runPreCaptureAndOpenFloating(appId, primaryPreCapture);
        return { ok: res.ok, visible: res.visible };
      }
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides);
    return await this.helperManager.floatingOpen(opts);
  }
  async toggleAppFloating(appId, overrides) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides);
    return await this.helperManager.floatingToggle(opts);
  }
  async closeAppFloating(appId, opts) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const windowId = this.sanitizeWindowId(opts?.windowId);
    const closeAll = opts?.closeAll === true;
    const res = windowId || closeAll ? await this.helperManager.floatingClose({
      appId,
      ...windowId ? { windowId } : {},
      ...closeAll ? { closeAll: true } : {}
    }) : await this.helperManager.floatingClose(appId);
    return { ok: Boolean(res.ok), visible: false };
  }
  async hideAppFloating(appId, opts) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const windowId = this.sanitizeWindowId(opts?.windowId);
    const res = await this.helperManager.floatingHide(
      windowId ? { appId, windowId } : { appId }
    );
    return { ok: Boolean(res.ok), visible: false };
  }
  async showAppFloating(appId, opts) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const windowId = this.sanitizeWindowId(opts?.windowId);
    const opacity = typeof opts?.opacity === "number" && Number.isFinite(opts.opacity) ? Math.min(1, Math.max(0.2, opts.opacity)) : void 0;
    const res = await this.helperManager.floatingShow({
      appId,
      ...windowId ? { windowId } : {},
      ...typeof opts?.x === "number" && Number.isFinite(opts.x) ? { x: opts.x } : {},
      ...typeof opts?.y === "number" && Number.isFinite(opts.y) ? { y: opts.y } : {},
      ...typeof opts?.width === "number" && Number.isFinite(opts.width) && opts.width > 0 ? { width: opts.width } : {},
      ...typeof opts?.height === "number" && Number.isFinite(opts.height) && opts.height > 0 ? { height: opts.height } : {},
      ...typeof opts?.minWidth === "number" && Number.isFinite(opts.minWidth) && opts.minWidth > 0 ? { minWidth: Math.round(opts.minWidth) } : {},
      ...typeof opts?.minHeight === "number" && Number.isFinite(opts.minHeight) && opts.minHeight > 0 ? { minHeight: Math.round(opts.minHeight) } : {},
      ...opacity !== void 0 ? { opacity } : {},
      ...typeof opts?.alwaysOnTop === "boolean" ? { alwaysOnTop: opts.alwaysOnTop } : {},
      ...typeof opts?.focus === "boolean" ? { focus: opts.focus } : {}
    });
    return { ok: Boolean(res.ok), visible: res.visible ?? true };
  }
  async setAppFloatingPosition(appId, opts) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const windowId = this.sanitizeWindowId(opts.windowId);
    return await this.helperManager.floatingSetPosition({
      appId,
      ...windowId ? { windowId } : {},
      x: opts.x,
      y: opts.y
    });
  }
  async runLocalAppleOcr(appId, body) {
    if (!this.helperManager) {
      return {
        status: 503,
        body: {
          ok: false,
          engine: "apple-vision",
          code: "HELPER_UNAVAILABLE",
          error: "DSH App Center Helper is unavailable."
        }
      };
    }
    const rawFilePath = typeof body.filePath === "string" ? body.filePath.trim() : "";
    const rawBase64 = typeof body.base64 === "string" ? body.base64.trim() : "";
    const rawDataUrl = typeof body.dataUrl === "string" ? body.dataUrl.trim() : "";
    if (!rawFilePath && !rawBase64 && !rawDataUrl) {
      return {
        status: 400,
        body: {
          ok: false,
          engine: "apple-vision",
          code: "INVALID_INPUT",
          error: "Local OCR request requires one of filePath, dataUrl, or base64."
        }
      };
    }
    let safeFilePath;
    if (rawFilePath) {
      const appDir = this.registry.getAppDir(appId);
      try {
        safeFilePath = resolveAppSystemPath(appDir, rawFilePath);
      } catch (err) {
        return {
          status: 403,
          body: {
            ok: false,
            engine: "apple-vision",
            code: "PATH_FORBIDDEN",
            error: err instanceof Error ? err.message : String(err)
          }
        };
      }
      if (!existsSync8(safeFilePath)) {
        return {
          status: 400,
          body: {
            ok: false,
            engine: "apple-vision",
            code: "FILE_NOT_FOUND",
            error: `File not found: ${safeFilePath}`
          }
        };
      }
      const st = statSync7(safeFilePath);
      if (!st.isFile()) {
        return {
          status: 400,
          body: {
            ok: false,
            engine: "apple-vision",
            code: "INVALID_FILE",
            error: `Not a regular file: ${safeFilePath}`
          }
        };
      }
    }
    const languages = Array.isArray(body.languages) ? body.languages.filter((l) => typeof l === "string" && l.trim().length > 0) : void 0;
    const recognitionLevel = body.recognitionLevel === "accurate" || body.recognitionLevel === "fast" ? body.recognitionLevel : void 0;
    const usesLanguageCorrection = typeof body.usesLanguageCorrection === "boolean" ? body.usesLanguageCorrection : void 0;
    try {
      const result = await this.helperManager.recognizeTextApple({
        ...safeFilePath ? { filePath: safeFilePath } : {},
        ...rawBase64 ? { base64: rawBase64 } : {},
        ...rawDataUrl ? { dataUrl: rawDataUrl } : {},
        ...languages && languages.length > 0 ? { languages } : {},
        ...recognitionLevel ? { recognitionLevel } : {},
        ...usesLanguageCorrection !== void 0 ? { usesLanguageCorrection } : {}
      });
      if (!result.ok) {
        const status = result.code === "INVALID_INPUT" ? 400 : 502;
        return {
          status,
          body: {
            ok: false,
            engine: "apple-vision",
            code: result.code || "APPLE_OCR_FAILED",
            error: result.error || "Apple Vision OCR failed."
          }
        };
      }
      return {
        status: 200,
        body: {
          ok: true,
          engine: "apple-vision",
          text: result.text,
          fullText: result.fullText,
          lines: result.lines,
          ...result.durationMs !== void 0 ? { durationMs: result.durationMs } : {}
        }
      };
    } catch (err) {
      return {
        status: 503,
        body: {
          ok: false,
          engine: "apple-vision",
          code: "APPLE_OCR_FAILED",
          error: err instanceof Error ? err.message : String(err)
        }
      };
    }
  }
  findLiveBuildPanelAppId(sessionId) {
    for (const [panelAppId, entry] of this.buildPanels.entries()) {
      if (entry.sessionId === sessionId && !entry.proc.killed && entry.proc.exitCode === null) {
        return panelAppId;
      }
    }
    return this.pendingBuildPanelSessions.get(sessionId);
  }
  handoffPendingPanelQuestion(sessionId) {
    const entry = this.pendingPanelQuestions.get(sessionId);
    if (entry) {
      entry.handoff();
    }
  }
  attachBuildPanelQuestionListener() {
    if (this.disposeQuestionListener) return;
    const ctxOn = this.ctx.on;
    if (typeof ctxOn !== "function") return;
    const dispose = ctxOn.call(
      this.ctx,
      "user-questions/request",
      (rawRequest, rawNext) => {
        const next = typeof rawNext === "function" ? rawNext : () => Promise.resolve(void 0);
        if (!rawRequest || typeof rawRequest !== "object") {
          return next();
        }
        const reqObj = rawRequest;
        const sessionId = typeof reqObj.agent?.id === "string" && reqObj.agent.id || typeof reqObj.agent?.session?.id === "string" && reqObj.agent.session.id || typeof reqObj.sessionId === "string" && reqObj.sessionId || "";
        if (!sessionId || !Array.isArray(reqObj.questions) || reqObj.questions.length === 0) {
          return next();
        }
        this.scheduleLiveTimelineBroadcast(sessionId, "question");
        if (this.registry.getSessionTag(sessionId) || this.findLiveBuildPanelAppId(sessionId)) {
          const callId = typeof reqObj.wait?.callId === "string" ? reqObj.wait.callId : void 0;
          this.rememberedPanelQuestions.set(sessionId, {
            key: callId || randomUUID(),
            callId,
            questions: reqObj.questions
          });
        }
        const panelAppId = this.findLiveBuildPanelAppId(sessionId);
        if (!panelAppId) {
          return next();
        }
        if (reqObj.signal?.aborted) {
          return next();
        }
        return new Promise((resolvePromise, rejectPromise) => {
          let settled = false;
          const cleanup = () => {
            reqObj.signal?.removeEventListener("abort", onAbort);
            if (this.pendingPanelQuestions.get(sessionId)?.key === entryKey) {
              this.pendingPanelQuestions.delete(sessionId);
            }
          };
          const onAbort = () => {
            if (settled) return;
            settled = true;
            cleanup();
            const err = new Error("ask_user_question was aborted before the user answered");
            err.name = "UserQuestionError";
            err.code = "ASK_ABORTED";
            rejectPromise(err);
          };
          const entryKey = randomUUID();
          reqObj.signal?.addEventListener("abort", onAbort, { once: true });
          this.pendingPanelQuestions.set(sessionId, {
            key: entryKey,
            sessionId,
            appId: panelAppId,
            callId: typeof reqObj.wait?.callId === "string" ? reqObj.wait.callId : void 0,
            questions: reqObj.questions ?? [],
            answer: (payload) => {
              if (settled) return;
              settled = true;
              cleanup();
              resolvePromise(payload);
            },
            handoff: () => {
              if (settled) return;
              settled = true;
              cleanup();
              void Promise.resolve(next()).then(resolvePromise, rejectPromise);
            },
            cancel: () => {
              if (settled) return;
              settled = true;
              cleanup();
              const err = new Error("the user cancelled ask_user_question");
              err.name = "UserQuestionError";
              err.code = "ASK_CANCELLED";
              rejectPromise(err);
            }
          });
        });
      },
      { global: true, prepend: true }
    );
    if (typeof dispose === "function") {
      this.disposeQuestionListener = dispose;
    }
  }
  async stop() {
    this.stopped = true;
    if (this.disposeQuestionListener) {
      try {
        this.disposeQuestionListener();
      } catch {
      }
      this.disposeQuestionListener = null;
    }
    if (this.disposeLiveTimelineListener) {
      try {
        this.disposeLiveTimelineListener();
      } catch {
      }
      this.disposeLiveTimelineListener = null;
    }
    for (const entry of this.liveTimelineDebounceTimers.values()) {
      clearTimeout(entry.timer);
    }
    this.liveTimelineDebounceTimers.clear();
    for (const entry of [...this.pendingPanelQuestions.values()]) {
      entry.handoff();
    }
    this.pendingPanelQuestions.clear();
    for (const entry of [...this.pendingUiCapabilities.values()]) {
      entry.resolve({ ok: false, error: "Capability Bridge is stopping." });
    }
    this.pendingUiCapabilities.clear();
    for (const set of [...this.wsAppWaiters.values()]) {
      for (const cb of [...set]) {
        try {
          cb(false);
        } catch {
        }
      }
    }
    this.wsAppWaiters.clear();
    for (const client of [...this.wsClients]) {
      client.close(1001);
    }
    this.wsClients.clear();
    for (const entry of this.buildPanels.values()) {
      try {
        if (!entry.proc.killed) entry.proc.kill("SIGTERM");
      } catch {
      }
    }
    this.buildPanels.clear();
    for (const session of [...this.hotkeyRuns.values()]) {
      this.disposeHotkeyRunSession(session);
    }
    this.hotkeyRuns.clear();
    if (this.server) {
      const srv = this.server;
      this.server = null;
      this.boundPort = 0;
      srv.closeIdleConnections?.();
      srv.closeAllConnections?.();
      await new Promise((resolve14) => {
        const timer = setTimeout(resolve14, 2e3);
        if (typeof timer.unref === "function") timer.unref();
        try {
          srv.close(() => {
            clearTimeout(timer);
            resolve14();
          });
        } catch {
          clearTimeout(timer);
          resolve14();
        }
      });
    }
    if (existsSync8(this.runtimeFilePath)) {
      try {
        const parsed = JSON.parse(readFileSync7(this.runtimeFilePath, "utf8"));
        if (parsed.pid === process.pid) {
          unlinkSync(this.runtimeFilePath);
        }
      } catch {
      }
    }
  }
  /* ---------------- Auth & HTTP Utilities ---------------- */
  authenticateRequest(req, url) {
    const headerAppId = typeof req.headers["x-dsh-app-id"] === "string" ? req.headers["x-dsh-app-id"].trim() : "";
    const appId = headerAppId || (url.searchParams.get("appId") ?? "").trim();
    let token = "";
    const authHeader = typeof req.headers.authorization === "string" ? req.headers.authorization.trim() : "";
    if (authHeader.toLowerCase().startsWith("bearer ")) {
      token = authHeader.slice(7).trim();
    } else {
      token = (url.searchParams.get("token") ?? "").trim();
    }
    if (!appId || !token) return null;
    if (!this.registry.verifyToken(appId, token)) return null;
    return { appId };
  }
  setCorsHeaders(res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, X-DSH-App-Id");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  }
  sendJson(res, status, payload) {
    this.setCorsHeaders(res);
    const body = JSON.stringify(payload);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": Buffer.byteLength(body),
      "Cache-Control": "no-store"
    });
    res.end(body);
  }
  parseCookieToken(req, appId) {
    const cookieHeader = typeof req.headers.cookie === "string" ? req.headers.cookie : "";
    if (!cookieHeader) return "";
    const expectedName = `dsh_app_tok_${appId.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    for (const part of cookieHeader.split(";")) {
      const idx = part.indexOf("=");
      if (idx <= 0) continue;
      const k = part.slice(0, idx).trim();
      if (k === expectedName) {
        try {
          return decodeURIComponent(part.slice(idx + 1).trim());
        } catch {
          return part.slice(idx + 1).trim();
        }
      }
    }
    return "";
  }
  authenticateAppAssetRequest(req, url, appId) {
    const authHeader = typeof req.headers.authorization === "string" ? req.headers.authorization.trim() : "";
    if (authHeader.toLowerCase().startsWith("bearer ")) {
      const tok = authHeader.slice(7).trim();
      if (this.registry.verifyToken(appId, tok)) return { token: tok, fromQuery: false };
    }
    const queryTok = (url.searchParams.get("token") ?? "").trim();
    if (queryTok && this.registry.verifyToken(appId, queryTok)) {
      return { token: queryTok, fromQuery: true };
    }
    const cookieTok = this.parseCookieToken(req, appId);
    if (cookieTok && this.registry.verifyToken(appId, cookieTok)) {
      return { token: cookieTok, fromQuery: false };
    }
    const referer = typeof req.headers.referer === "string" ? req.headers.referer : "";
    if (referer) {
      try {
        const refUrl = new URL(referer);
        const refTok = (refUrl.searchParams.get("token") ?? "").trim();
        if (refTok && this.registry.verifyToken(appId, refTok)) {
          return { token: refTok, fromQuery: false };
        }
      } catch {
      }
    }
    return null;
  }
  async readJsonBody(req, maxBytes = MAX_HTTP_BODY_BYTES) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      total += buf.length;
      if (total > maxBytes) {
        throw new Error("Request body too large");
      }
      chunks.push(buf);
    }
    if (total === 0) return {};
    const text = Buffer.concat(chunks).toString("utf8").trim();
    if (!text) return {};
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("JSON body must be an object");
    }
    return parsed;
  }
  async checkCapability(res, appId, capability, action, summary, details) {
    const verdict = await this.permissions.authorize({
      appId,
      capability,
      action,
      summary,
      details
    });
    if (!verdict.allowed) {
      this.sendJson(res, verdict.status, { ok: false, error: verdict.error });
      return false;
    }
    return true;
  }
  openBuildPanel(appId, sessionId, appName) {
    return this.openOrFocusBuildPanel(appId, sessionId, appName);
  }
  claimPendingBuildPanelSession(sessionId, appId) {
    if (sessionId && appId) {
      this.pendingBuildPanelSessions.set(sessionId, appId);
    }
  }
  releasePendingBuildPanelSession(sessionId) {
    if (sessionId) {
      this.pendingBuildPanelSessions.delete(sessionId);
    }
  }
  openOrFocusBuildPanel(appId, sessionId, appName) {
    if (process.platform !== "darwin" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || !this.boundPort) {
      return false;
    }
    const existing = this.buildPanels.get(appId);
    if (existing && !existing.proc.killed && existing.proc.exitCode === null) {
      if (existing.sessionId === sessionId) {
        try {
          existing.proc.kill("SIGUSR2");
          return true;
        } catch {
        }
      } else {
        try {
          existing.proc.kill("SIGTERM");
        } catch {
        }
        this.buildPanels.delete(appId);
      }
    }
    const shellBin = join7(this.registry.pluginRoot, "native", "bin", "dsh-app-shell");
    if (!existsSync8(shellBin)) return false;
    const token = this.registry.getOrCreateToken(appId);
    const panelUrl = `http://${this.host}:${this.boundPort}/v1/ui/build-panel?appId=${encodeURIComponent(appId)}&sessionId=${encodeURIComponent(sessionId)}&token=${encodeURIComponent(token)}`;
    const payload = {
      url: panelUrl,
      appId,
      appName: appName || this.registry.readManifest(appId)?.name || appId,
      sessionId,
      token,
      width: 420,
      height: 560,
      alwaysOnTop: true
    };
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    try {
      const child = spawn3(shellBin, ["--build-panel", "--build-panel-payload", encoded], {
        stdio: "ignore",
        detached: false
      });
      child.once("exit", () => {
        const cur = this.buildPanels.get(appId);
        if (cur?.proc === child) {
          this.buildPanels.delete(appId);
          this.handoffPendingPanelQuestion(sessionId);
        }
      });
      this.buildPanels.set(appId, { sessionId, proc: child });
      this.pendingBuildPanelSessions.delete(sessionId);
      return true;
    } catch {
      return false;
    }
  }
  renderBuildPanelHtml(appId, sessionId, token) {
    const manifest = this.registry.readManifest(appId);
    const appName = manifest?.name || appId;
    const configJson = JSON.stringify({
      appId,
      appName,
      sessionId,
      token,
      httpUrl: `http://${this.host}:${this.boundPort}`
    }).replace(/</g, "\\u003c");
    const scriptSrc = `/v1/ui/build-panel.js?appId=${encodeURIComponent(appId)}&token=${encodeURIComponent(token)}`;
    return [
      "<!doctype html>",
      '<html lang="zh-CN">',
      "<head>",
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      `  <title>${appName.replace(/[<>&"]/g, "")} \xB7 \u6784\u5EFA\u8FDB\u5EA6</title>`,
      "  <style>",
      "    html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: transparent; }",
      "  </style>",
      "</head>",
      "<body>",
      '  <div id="root"></div>',
      `  <script>window.__DSH_BUILD_PANEL_CONFIG__ = ${configJson};</script>`,
      `  <script src="${scriptSrc}"></script>`,
      "</body>",
      "</html>"
    ].join("\n");
  }
  async verifySessionBelongsToApp(appId, sessionId) {
    const tag = this.registry.getSessionTag(sessionId);
    if (tag && tag.appId === appId) return true;
    const sessions = await this.registry.listSessionsForApp(appId, this.ctx);
    return sessions.runtime.some((s) => s.id === sessionId) || sessions.build.some((s) => s.id === sessionId);
  }
  /* ---------------- HTTP Router ---------------- */
  async handleHttp(req, res) {
    const method = (req.method ?? "GET").toUpperCase();
    const url = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 1}`);
    const pathname = url.pathname;
    if (method === "OPTIONS") {
      this.setCorsHeaders(res);
      res.writeHead(204);
      res.end();
      return;
    }
    const reqAbort = new AbortController();
    const onClose = () => {
      if (!res.writableEnded) reqAbort.abort();
    };
    res.once("close", onClose);
    const signal = reqAbort.signal;
    try {
      if (method === "GET" && pathname === "/v1/health") {
        this.sendJson(res, 200, {
          ok: true,
          version: 1,
          pid: process.pid,
          startedAt: this.startedAt,
          services: {
            agent: Boolean(getHostService(this.ctx, "sessionController")),
            stt: Boolean(getHostService(this.ctx, "speechController")),
            tts: Boolean(getHostService(this.ctx, "textToSpeech")),
            schedule: Boolean(getHostService(this.ctx, "schedule")),
            cua: Boolean(
              getHostService(this.ctx, "cuaAccess") || getHostService(this.ctx, "computerUse")?.providerName
            ),
            skills: Boolean(
              getHostService(this.ctx, "skill") || getHostService(this.ctx, "skills")
            ),
            mcp: Boolean(getHostService(this.ctx, "mcpManager"))
          }
        });
        return;
      }
      if (method === "GET" && pathname.startsWith("/sdk/")) {
        const relFile = pathname.slice("/sdk/".length);
        if (relFile.startsWith("genui-assets/")) {
          const assetFile = relFile.slice("genui-assets/".length);
          const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile);
          if (!resolvedAsset) {
            this.sendJson(res, 404, { ok: false, error: "GenUI asset not found." });
            return;
          }
          const data2 = readFileSync7(resolvedAsset);
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": "application/javascript; charset=utf-8",
            "Content-Length": data2.byteLength,
            "Cache-Control": "public, max-age=31536000, immutable"
          });
          res.end(data2);
          return;
        }
        if (!PUBLIC_SDK_FILES.has(relFile)) {
          this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
          return;
        }
        const resolvedSdk = resolveJailedFile(join7(this.registry.pluginRoot, "sdk"), relFile);
        if (!resolvedSdk) {
          this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
          return;
        }
        const data = readFileSync7(resolvedSdk);
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": getMimeType(resolvedSdk),
          "Content-Length": data.byteLength,
          "Cache-Control": "no-store"
        });
        res.end(data);
        return;
      }
      const embeddedAppTokenMatch = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname);
      const embeddedAppMatch = embeddedAppTokenMatch ? null : /^\/v1\/apps\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname);
      if (method === "GET" && (embeddedAppTokenMatch || embeddedAppMatch)) {
        const targetAppId = decodeURIComponent(
          embeddedAppTokenMatch ? embeddedAppTokenMatch[1] : embeddedAppMatch[1]
        );
        const pathToken = embeddedAppTokenMatch ? decodeURIComponent(embeddedAppTokenMatch[2]) : "";
        const bucket = embeddedAppTokenMatch ? embeddedAppTokenMatch[3] : embeddedAppMatch[2];
        const relAsset = (embeddedAppTokenMatch ? embeddedAppTokenMatch[4] : embeddedAppMatch[3]) ?? "";
        let assetAuth = null;
        if (embeddedAppTokenMatch) {
          if (pathToken && this.registry.verifyToken(targetAppId, pathToken)) {
            assetAuth = { token: pathToken, fromQuery: false };
          }
        } else {
          assetAuth = this.authenticateAppAssetRequest(req, url, targetAppId);
        }
        if (!assetAuth) {
          this.sendJson(res, 401, {
            ok: false,
            error: "Unauthorized: valid app token is required to load embedded app assets."
          });
          return;
        }
        if (bucket === "sdk") {
          if (relAsset.startsWith("genui-assets/")) {
            const assetFile = relAsset.slice("genui-assets/".length);
            const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile);
            if (!resolvedAsset) {
              this.sendJson(res, 404, { ok: false, error: "GenUI asset not found." });
              return;
            }
            const data2 = readFileSync7(resolvedAsset);
            this.setCorsHeaders(res);
            res.writeHead(200, {
              "Content-Type": "application/javascript; charset=utf-8",
              "Content-Length": data2.byteLength,
              "Cache-Control": "public, max-age=31536000, immutable"
            });
            res.end(data2);
            return;
          }
          const resolvedSdk = resolveJailedFile(join7(this.registry.pluginRoot, "sdk"), relAsset);
          if (!resolvedSdk) {
            this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
            return;
          }
          const data = readFileSync7(resolvedSdk);
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": getMimeType(resolvedSdk),
            "Content-Length": data.byteLength,
            "Cache-Control": "no-store"
          });
          res.end(data);
          return;
        }
        const manifest = this.registry.readManifest(targetAppId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${targetAppId}" not found.` });
          return;
        }
        const appDir = this.registry.getAppDir(targetAppId);
        const uiRoot = join7(appDir, "ui");
        const defaultEntry = (manifest.runtime?.entry ?? "ui/index.html").replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
        const targetRel = relAsset || defaultEntry;
        const resolvedUi = resolveJailedFile(uiRoot, targetRel);
        if (!resolvedUi) {
          this.sendJson(res, 404, { ok: false, error: `UI asset not found: ${targetRel}` });
          return;
        }
        const mime = getMimeType(resolvedUi);
        const headers = {
          "Content-Type": mime,
          "Cache-Control": "no-store"
        };
        if (assetAuth.fromQuery) {
          const cookieName = `dsh_app_tok_${targetAppId.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
          headers["Set-Cookie"] = `${cookieName}=${encodeURIComponent(assetAuth.token)}; Path=/v1/apps/${encodeURIComponent(targetAppId)}/; HttpOnly; SameSite=Lax`;
        }
        let payloadBuf;
        if (mime.startsWith("text/html")) {
          const rawHtml = readFileSync7(resolvedUi, "utf8");
          const injected = injectEmbedBootstrapScript(rawHtml, {
            appId: targetAppId,
            token: assetAuth.token,
            httpUrl: `http://${this.host}:${this.boundPort}`,
            wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
            appDir,
            embedded: true
          });
          payloadBuf = Buffer.from(injected, "utf8");
        } else {
          payloadBuf = readFileSync7(resolvedUi);
        }
        this.setCorsHeaders(res);
        headers["Content-Length"] = payloadBuf.byteLength;
        res.writeHead(200, headers);
        res.end(payloadBuf);
        return;
      }
      if (method === "POST" && pathname === "/v1/internal/helper/event") {
        const helperTok = typeof req.headers["x-dsh-helper-token"] === "string" ? req.headers["x-dsh-helper-token"].trim() : "";
        if (!this.helperManager || !this.helperManager.verifyHelperToken(helperTok)) {
          this.sendJson(res, 401, { ok: false, error: "Unauthorized helper event token." });
          return;
        }
        const body = await this.readJsonBody(req);
        const evType = typeof body.type === "string" ? body.type.trim() : "";
        const targetAppId = typeof body.appId === "string" ? body.appId.trim() : "";
        let handledAction;
        if (evType === "hotkey:triggered" && targetAppId) {
          const bindingId = typeof body.bindingId === "string" ? body.bindingId.trim() : "";
          const rawAction = typeof body.action === "string" ? body.action.trim() : "custom";
          const hotkeys = this.registry.listHotkeys();
          const matchedBinding = (bindingId ? hotkeys.find((h) => h.id === bindingId) : void 0) ?? hotkeys.find((h) => h.appId === targetAppId && h.action === rawAction);
          if (matchedBinding && matchedBinding.enabled === false) {
            this.sendJson(res, 200, { ok: true, type: evType, skipped: true });
            return;
          }
          const effectiveBinding = matchedBinding ?? {
            id: bindingId || `${targetAppId}:${rawAction}`,
            appId: targetAppId,
            shortcut: typeof body.shortcut === "string" ? body.shortcut : "",
            action: rawAction === "toggle-floating" || rawAction === "focus-app" || rawAction === "workflow" || rawAction === "custom" ? rawAction : "custom",
            label: bindingId || rawAction,
            enabled: true
          };
          handledAction = effectiveBinding.action;
          const execRes = await this.executeHotkeyBinding(effectiveBinding);
          this.onHotkeyTriggered?.({
            bindingId: effectiveBinding.id,
            appId: targetAppId,
            action: effectiveBinding.action,
            shortcut: typeof body.shortcut === "string" ? body.shortcut : effectiveBinding.shortcut
          });
          if (targetAppId !== SYSTEM_HOTKEY_APP_ID) {
            this.broadcastToApp(targetAppId, {
              type: "hotkey:triggered",
              bindingId: effectiveBinding.id,
              id: effectiveBinding.id,
              appId: targetAppId,
              action: effectiveBinding.action,
              shortcut: typeof body.shortcut === "string" ? body.shortcut : effectiveBinding.shortcut,
              phase: body.phase ?? "down"
            });
          }
          this.sendJson(res, 200, {
            ok: true,
            type: evType,
            handledAction,
            ...execRes.runId ? { runId: execRes.runId } : {},
            ...execRes.skipped ? { skipped: true } : {}
          });
          return;
        } else if (evType === "floating:closed" && targetAppId) {
          if (targetAppId === HOTKEY_RUNNER_APP_ID) {
            for (const sess of [...this.hotkeyRuns.values()]) {
              if (sess.panelOpened && !sess.closed) {
                this.disposeHotkeyRunSession(sess);
              }
            }
          } else {
            this.broadcastToApp(targetAppId, {
              type: "floating:closed",
              appId: targetAppId,
              ...typeof body.windowId === "string" && body.windowId.trim() ? { windowId: body.windowId.trim() } : {}
            });
          }
        } else if ((evType === "mic-speech-start" || evType === "mic-speech-end" || evType === "mic-level" || evType === "mic-error") && targetAppId) {
          const eventName = evType.slice("mic-".length);
          this.broadcastToApp(targetAppId, {
            type: "stt:auto-listen",
            event: eventName,
            appId: targetAppId,
            ...typeof body.listenId === "string" ? { listenId: body.listenId } : {},
            ...typeof body.level === "number" ? { level: body.level } : {},
            ...typeof body.speaking === "boolean" ? { speaking: body.speaking } : {},
            ...typeof body.paused === "boolean" ? { paused: body.paused } : {},
            ...typeof body.bargeIn === "boolean" ? { bargeIn: body.bargeIn } : {},
            ...typeof body.durationMs === "number" ? { durationMs: body.durationMs } : {},
            ...typeof body.error === "string" ? { error: body.error } : {},
            ...typeof body.code === "string" ? { code: body.code } : {},
            ts: typeof body.ts === "number" ? body.ts : Date.now()
          });
          this.sendJson(res, 200, { ok: true, type: evType, forwarded: true });
          return;
        } else if (evType === "mic-utterance" && targetAppId) {
          const listenId = typeof body.listenId === "string" ? body.listenId : void 0;
          const bargeIn = typeof body.bargeIn === "boolean" ? body.bargeIn : void 0;
          const wavBase64 = typeof body.wavBase64 === "string" ? body.wavBase64 : typeof body.audioBase64 === "string" ? body.audioBase64 : "";
          const durationMs = typeof body.durationMs === "number" && Number.isFinite(body.durationMs) ? body.durationMs : 0;
          const ts = typeof body.ts === "number" ? body.ts : Date.now();
          const opts = this.autoListenOptions.get(targetAppId) ?? {
            transcribe: true,
            includeAudio: false
          };
          this.sendJson(res, 200, { ok: true, type: evType, accepted: true });
          void (async () => {
            if (opts.transcribe === false) {
              this.broadcastToApp(targetAppId, {
                type: "stt:auto-listen",
                event: "utterance",
                appId: targetAppId,
                ...listenId ? { listenId } : {},
                ...bargeIn !== void 0 ? { bargeIn } : {},
                text: "",
                durationMs,
                ts,
                ...wavBase64 ? { wavBase64 } : {}
              });
              return;
            }
            if (!wavBase64) {
              this.broadcastToApp(targetAppId, {
                type: "stt:auto-listen",
                event: "utterance",
                appId: targetAppId,
                ...listenId ? { listenId } : {},
                ...bargeIn !== void 0 ? { bargeIn } : {},
                text: "",
                durationMs,
                ts,
                error: "Empty utterance audio payload."
              });
              return;
            }
            const speech = getHostService(this.ctx, "speechController");
            if (!speech) {
              this.broadcastToApp(targetAppId, {
                type: "stt:auto-listen",
                event: "utterance",
                appId: targetAppId,
                ...listenId ? { listenId } : {},
                ...bargeIn !== void 0 ? { bargeIn } : {},
                text: "",
                durationMs,
                ts,
                ...opts.includeAudio ? { wavBase64 } : {},
                error: "DSH speechController (STT) is not available."
              });
              return;
            }
            const ac = new AbortController();
            const timer = setTimeout(() => ac.abort(), 6e4);
            if (typeof timer.unref === "function") timer.unref();
            try {
              const tr = await speech.transcribe(
                {
                  audioBase64: wavBase64,
                  ...opts.language ? { language: opts.language } : {},
                  ...opts.provider ? { provider: opts.provider } : {}
                },
                ac.signal
              );
              const text = typeof tr?.text === "string" ? tr.text : typeof tr?.transcript === "string" ? tr.transcript : "";
              this.broadcastToApp(targetAppId, {
                type: "stt:auto-listen",
                event: "utterance",
                appId: targetAppId,
                ...listenId ? { listenId } : {},
                ...bargeIn !== void 0 ? { bargeIn } : {},
                text,
                durationMs,
                ts,
                ...opts.includeAudio ? { wavBase64 } : {}
              });
            } catch (err) {
              this.broadcastToApp(targetAppId, {
                type: "stt:auto-listen",
                event: "utterance",
                appId: targetAppId,
                ...listenId ? { listenId } : {},
                ...bargeIn !== void 0 ? { bargeIn } : {},
                text: "",
                durationMs,
                ts,
                ...opts.includeAudio ? { wavBase64 } : {},
                error: err instanceof Error ? err.message : String(err)
              });
            } finally {
              clearTimeout(timer);
            }
          })();
          return;
        }
        this.sendJson(res, 200, { ok: true, type: evType, handledAction });
        return;
      }
      if (pathname === "/v1/ui/hotkey-runner" || pathname === "/v1/ui/hotkey-runner.js" || pathname.startsWith("/v1/hotkey-runner/")) {
        const handled = await this.handleHotkeyRunnerHttp(req, res, method, pathname, url, signal);
        if (handled) return;
      }
      const auth = this.authenticateRequest(req, url);
      if (!auth) {
        this.sendJson(res, 401, {
          ok: false,
          error: "Unauthorized: valid Authorization Bearer token and X-DSH-App-Id are required."
        });
        return;
      }
      const { appId } = auth;
      if (method === "GET" && pathname === "/v1/app/me") {
        const manifest = this.registry.readManifest(appId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` });
          return;
        }
        this.sendJson(res, 200, {
          ok: true,
          app: {
            id: manifest.id,
            name: manifest.name,
            description: manifest.description,
            version: manifest.version,
            ...manifest.packageName ? { packageName: manifest.packageName } : {},
            appDir: this.registry.getAppDir(appId),
            runtime: manifest.runtime,
            capabilities: manifest.capabilities,
            permissions: manifest.permissions,
            ...manifest.settings ? { settings: manifest.settings } : {},
            ...manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {}
          }
        });
        return;
      }
      if (pathname === "/v1/settings" && method === "GET") {
        try {
          const settings = this.registry.getAppSettings(appId);
          this.sendJson(res, 200, {
            ok: true,
            appId,
            schema: settings.schema,
            values: settings.values,
            ...settings.settingsEntry ? { settingsEntry: settings.settingsEntry } : {}
          });
        } catch (err) {
          this.sendJson(res, 404, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (pathname === "/v1/settings" && (method === "PATCH" || method === "PUT" || method === "POST")) {
        const body = await this.readJsonBody(req);
        const patchRaw = body && typeof body === "object" && !Array.isArray(body) ? body.values && typeof body.values === "object" && !Array.isArray(body.values) ? body.values : body.patch && typeof body.patch === "object" && !Array.isArray(body.patch) ? body.patch : body : null;
        if (!patchRaw) {
          this.sendJson(res, 400, {
            ok: false,
            error: "Invalid settings payload: expected JSON object."
          });
          return;
        }
        try {
          const { values, changedKeys } = this.registry.updateAppSettings(appId, patchRaw);
          if (changedKeys.length > 0) {
            this.broadcastToApp(appId, {
              type: "settings:changed",
              appId,
              values,
              changedKeys,
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            });
          }
          this.sendJson(res, 200, {
            ok: true,
            appId,
            values,
            changedKeys
          });
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/app-center/navigate") {
        const body = await this.readJsonBody(req);
        const rawView = typeof body.view === "string" ? body.view.trim() : "list";
        const view = rawView === "troubleshoot" || rawView === "create" || rawView === "detail" ? rawView : "list";
        const navSessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : void 0;
        const nav = this.registry.writePendingNav({
          view,
          appId: typeof body.appId === "string" && body.appId.trim() ? body.appId.trim() : appId,
          sessionId: navSessionId,
          error: typeof body.error === "string" && body.error.trim() ? body.error.trim() : void 0
        });
        if (navSessionId) {
          this.handoffPendingPanelQuestion(navSessionId);
        }
        this.onPendingNav?.(nav);
        this.sendJson(res, 200, { ok: true, nav });
        return;
      }
      if (method === "GET" && pathname === "/v1/capabilities") {
        const filterAppId = (url.searchParams.get("appId") ?? "").trim() || void 0;
        const capabilities = this.capabilitiesProvider ? this.capabilitiesProvider.listCapabilitiesForApp(appId, filterAppId) : [];
        this.sendJson(res, 200, { ok: true, capabilities });
        return;
      }
      const capInvokeMatch = /^\/v1\/capabilities\/([^/]+)\/([^/]+)$/.exec(pathname);
      if (capInvokeMatch && method === "POST") {
        const targetAppId = decodeURIComponent(capInvokeMatch[1]);
        const targetAction = decodeURIComponent(capInvokeMatch[2]);
        if (!this.capabilitiesProvider) {
          this.sendJson(res, 503, { ok: false, error: "AppCapabilitiesManager is not available." });
          return;
        }
        const permCheck = this.capabilitiesProvider.canAppInvoke(appId, targetAppId, targetAction);
        if (!permCheck.allowed) {
          this.sendJson(res, 403, {
            ok: false,
            code: "CAPABILITY_FORBIDDEN",
            error: permCheck.reason || `Capability "${targetAppId}/${targetAction}" is not allowed.`
          });
          return;
        }
        const body = await this.readJsonBody(req);
        const rawOptions = body.options && typeof body.options === "object" && !Array.isArray(body.options) ? body.options : void 0;
        try {
          const outcome = await this.capabilitiesProvider.invokeCapability(
            targetAppId,
            targetAction,
            body.input,
            rawOptions,
            signal
          );
          this.sendJson(res, outcome.ok ? 200 : 500, outcome);
        } catch (err) {
          const code = err && typeof err === "object" && typeof err.code === "string" ? err.code : "CAPABILITY_ERROR";
          const status = code === "app-center/not-found" ? 404 : code === "app-center/bad-request" ? 400 : code === "app-center/forbidden" ? 403 : code === "app-center/capability-timeout" ? 504 : 500;
          this.sendJson(res, status, {
            ok: false,
            code,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/dsh/delegate-session") {
        const body = await this.readJsonBody(req);
        try {
          const parsedModel = parseModelSelection(body.model);
          const session = await this.delegateSessionForApp(appId, {
            title: typeof body.title === "string" ? body.title : void 0,
            prompt: typeof body.prompt === "string" ? body.prompt : "",
            cwd: typeof body.cwd === "string" ? body.cwd : void 0,
            createDir: body.createDir !== false,
            preset: body.preset === "standard" || body.preset === "minimal" || body.preset === "ptc" ? body.preset : "ptc",
            ...parsedModel ? { model: parsedModel } : {},
            contextSummary: typeof body.contextSummary === "string" ? body.contextSummary : void 0,
            metadata: body.metadata && typeof body.metadata === "object" && !Array.isArray(body.metadata) ? body.metadata : void 0,
            autoOpen: body.autoOpen === true
          });
          this.sendJson(res, 200, { ok: true, session });
        } catch (err) {
          const code = err && typeof err === "object" && typeof err.code === "string" ? err.code : "DELEGATE_ERROR";
          const status = err && typeof err === "object" && typeof err.status === "number" ? err.status : 500;
          this.sendJson(res, status, {
            ok: false,
            code,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/dsh/open-session") {
        const body = await this.readJsonBody(req);
        const targetSessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
        if (!targetSessionId) {
          this.sendJson(res, 400, {
            ok: false,
            code: "INVALID_SESSION_ID",
            error: "sessionId is required."
          });
          return;
        }
        const tag = this.registry.getSessionTag(targetSessionId);
        this.openDshSession(targetSessionId, appId, {
          title: tag?.title,
          cwd: tag?.cwd
        });
        this.sendJson(res, 200, { ok: true, sessionId: targetSessionId });
        return;
      }
      if (method === "GET" && pathname === "/v1/dsh/delegated-sessions") {
        const manifest = this.registry.readManifest(appId);
        const appName = manifest?.name ?? appId;
        const tagged = this.registry.listDelegatedSessionTags(appId);
        const hostSessions = await this.registry.discoverAllHostSessions(this.ctx, signal);
        const runningById = /* @__PURE__ */ new Map();
        for (const hs of hostSessions) {
          const sid = hs.id ?? hs.sessionId;
          if (sid) runningById.set(sid, Boolean(hs.running));
        }
        const sessions = tagged.map(({ sessionId: sid, record }) => ({
          sessionId: sid,
          appId: record.appId,
          appName,
          title: record.title || `[${appName}] \u7814\u7A76\u4EFB\u52A1`,
          cwd: record.cwd || this.registry.getAppDir(appId),
          preset: record.presetId || "ptc",
          ...record.initialPrompt ? { prompt: record.initialPrompt } : {},
          running: runningById.get(sid) ?? false,
          createdAt: record.createdAt,
          ...record.updatedAt ? { updatedAt: record.updatedAt } : {}
        }));
        this.sendJson(res, 200, { ok: true, sessions });
        return;
      }
      if (method === "GET" && pathname === "/v1/dsh/live-sessions") {
        const rawIncludeHidden = (url.searchParams.get("includeHidden") ?? "").trim().toLowerCase();
        const includeHidden = rawIncludeHidden === "true" || rawIncludeHidden === "1";
        const payload = await this.buildLiveSessionsPayload(includeHidden, signal);
        this.sendJson(res, 200, payload);
        return;
      }
      if (method === "POST" && pathname === "/v1/dsh/prompt-session") {
        if (!await this.checkCapability(res, appId, "agent", "dsh.promptSession", "Send prompt to DSH session")) {
          return;
        }
        const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES);
        const targetSessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
        const rawText = typeof body.text === "string" ? body.text.trim() : "";
        if (!targetSessionId) {
          this.sendJson(res, 400, {
            ok: false,
            code: "INVALID_SESSION_ID",
            error: "sessionId is required."
          });
          return;
        }
        if (!rawText) {
          this.sendJson(res, 400, {
            ok: false,
            code: "INVALID_PROMPT",
            error: "text must be a non-empty string."
          });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, {
            ok: false,
            code: "SERVICE_UNAVAILABLE",
            error: "DSH sessionController is not available."
          });
          return;
        }
        const parsedModel = parseModelSelection(body.model);
        if (parsedModel && typeof controller.selectModel === "function") {
          try {
            await controller.selectModel({
              sessionId: targetSessionId,
              provider: parsedModel.provider,
              model: parsedModel.model,
              ...parsedModel.reasoningEffort ? { reasoningEffort: parsedModel.reasoningEffort } : {}
            });
          } catch {
          }
        }
        const content = [
          { type: "text", text: rawText }
        ];
        if (Array.isArray(body.attachments)) {
          for (const att of body.attachments) {
            if (att && typeof att === "object") {
              const rec = att;
              content.push(
                typeof rec.type === "string" ? rec : { type: "file", ...rec }
              );
            }
          }
        }
        let finalizedContent;
        try {
          finalizedContent = await materializePromptContentParts(this.ctx, content);
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            code: "INVALID_ATTACHMENT",
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        const mode = body.mode === "steer" ? "steer" : "queue";
        try {
          await controller.prompt(
            {
              sessionId: targetSessionId,
              requestId: randomUUID(),
              content: finalizedContent,
              mode
            },
            signal
          );
          this.scheduleLiveTimelineBroadcast(targetSessionId, "prompt");
          this.sendJson(res, 200, { ok: true, sessionId: targetSessionId, mode });
        } catch (err) {
          this.sendJson(res, 500, {
            ok: false,
            code: "PROMPT_FAILED",
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/ocr/local") {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES);
        const outcome = await this.runLocalAppleOcr(appId, body);
        this.sendJson(res, outcome.status, outcome.body);
        return;
      }
      if (method === "POST" && pathname === "/v1/ocr") {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES);
        const engine = body.engine === "apple" || body.engine === "auto" ? body.engine : "deepseek";
        if (engine === "apple") {
          const outcome = await this.runLocalAppleOcr(appId, body);
          if (outcome.status === 200 && outcome.body.ok === true) {
            const text = typeof outcome.body.text === "string" ? outcome.body.text : "";
            this.sendJson(res, 200, {
              ...outcome.body,
              purpose: typeof body.purpose === "string" ? body.purpose : "text_recognition",
              pageCount: 1,
              pages: [{ index: 0, text, finishReason: "stop" }]
            });
            return;
          }
          this.sendJson(res, outcome.status, outcome.body);
          return;
        }
        if (engine === "auto" && this.helperManager && isImageOcrRequest(body)) {
          const localOutcome = await this.runLocalAppleOcr(appId, body);
          const localText = typeof localOutcome.body.text === "string" ? localOutcome.body.text.trim() : "";
          if (localOutcome.status === 200 && localOutcome.body.ok === true && localText.length > 0) {
            const text = typeof localOutcome.body.text === "string" ? localOutcome.body.text : "";
            this.sendJson(res, 200, {
              ...localOutcome.body,
              purpose: typeof body.purpose === "string" ? body.purpose : "text_recognition",
              pageCount: 1,
              pages: [{ index: 0, text, finishReason: "stop" }]
            });
            return;
          }
        }
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = await runDeepSeekOcr(
            this.ctx,
            appDir,
            {
              filePath: typeof body.filePath === "string" ? body.filePath : void 0,
              base64: typeof body.base64 === "string" ? body.base64 : void 0,
              dataUrl: typeof body.dataUrl === "string" ? body.dataUrl : void 0,
              fileName: typeof body.fileName === "string" ? body.fileName : void 0,
              mimeType: typeof body.mimeType === "string" ? body.mimeType : void 0,
              purpose: body.purpose !== void 0 ? body.purpose : void 0,
              timeoutMs: typeof body.timeoutMs === "number" ? body.timeoutMs : void 0
            },
            { signal, fetchImpl: this.fetchImpl }
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          if (err instanceof DeepSeekApiError) {
            this.sendJson(res, err.status, {
              ok: false,
              code: err.code,
              ...err.upstreamStatus !== void 0 ? { upstreamStatus: err.upstreamStatus } : {},
              error: err.message
            });
            return;
          }
          this.sendJson(res, 502, {
            ok: false,
            code: "OCR_FAILED",
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/search") {
        const body = await this.readJsonBody(req);
        try {
          const result = await runDeepSeekSearch(
            this.ctx,
            {
              query: typeof body.query === "string" ? body.query : void 0,
              mode: body.mode !== void 0 ? body.mode : void 0,
              imageUrl: typeof body.imageUrl === "string" ? body.imageUrl : void 0,
              maxResults: typeof body.maxResults === "number" ? body.maxResults : void 0,
              needContent: body.needContent === true,
              timeoutMs: typeof body.timeoutMs === "number" ? body.timeoutMs : void 0
            },
            { signal, fetchImpl: this.fetchImpl }
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          if (err instanceof DeepSeekApiError) {
            this.sendJson(res, err.status, {
              ok: false,
              code: err.code,
              ...err.upstreamStatus !== void 0 ? { upstreamStatus: err.upstreamStatus } : {},
              error: err.message
            });
            return;
          }
          this.sendJson(res, 502, {
            ok: false,
            code: "SEARCH_FAILED",
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "POST" && pathname === "/v1/capture/screen") {
        if (!this.helperManager) {
          this.sendJson(res, 503, {
            ok: false,
            code: "HELPER_UNAVAILABLE",
            error: "DSH App Center Helper is unavailable."
          });
          return;
        }
        const body = await this.readJsonBody(req);
        const mode = body.mode === "screen" ? "screen" : "region";
        const rawMaxDim = typeof body.maxDimension === "number" ? body.maxDimension : 1920;
        const maxDimension = Number.isFinite(rawMaxDim) ? Math.min(4096, Math.max(128, Math.floor(rawMaxDim))) : 1920;
        try {
          const cap = await this.helperManager.captureScreen(mode, maxDimension);
          const region = normalizeCaptureRegion(cap.region);
          let savedPath;
          let relativePath;
          if (body.save === true && cap.ok && typeof cap.dataUrl === "string" && cap.dataUrl) {
            const saved = this.saveCapturedImageToApp(
              appId,
              cap.dataUrl,
              typeof body.filename === "string" ? body.filename : void 0
            );
            savedPath = saved.savedPath;
            relativePath = saved.relativePath;
            this.writeCaptureLatestMeta(saved.savedPath, {
              ...typeof cap.width === "number" && Number.isFinite(cap.width) ? { width: cap.width } : {},
              ...typeof cap.height === "number" && Number.isFinite(cap.height) ? { height: cap.height } : {},
              mimeType: cap.mimeType || "image/png",
              mode,
              capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
              savedPath: saved.savedPath,
              relativePath: saved.relativePath,
              ...region ? { region } : {}
            });
          }
          this.sendJson(res, 200, {
            ok: Boolean(cap.ok),
            ...cap.cancelled !== void 0 ? { cancelled: cap.cancelled } : {},
            ...cap.dataUrl ? { dataUrl: cap.dataUrl } : {},
            ...cap.mimeType ? { mimeType: cap.mimeType } : {},
            ...typeof cap.width === "number" ? { width: cap.width } : {},
            ...typeof cap.height === "number" ? { height: cap.height } : {},
            ...region ? { region } : {},
            ...savedPath ? { savedPath, relativePath } : {},
            ...cap.code ? { code: cap.code } : {},
            ...cap.permission ? { permission: cap.permission } : {},
            ...cap.error ? { error: cap.error } : {}
          });
        } catch (err) {
          this.sendJson(res, 503, {
            ok: false,
            code: "CAPTURE_FAILED",
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "GET" && pathname === "/v1/capture/clipboard") {
        if (!this.helperManager) {
          this.sendJson(res, 503, {
            ok: false,
            kind: "empty",
            error: "DSH App Center Helper is unavailable."
          });
          return;
        }
        try {
          const cb = await this.helperManager.readClipboard();
          this.sendJson(res, 200, {
            ok: Boolean(cb.ok),
            kind: cb.kind,
            ...cb.text !== void 0 ? { text: cb.text } : {},
            ...cb.files !== void 0 ? { files: cb.files } : {},
            ...cb.imageDataUrl !== void 0 ? { imageDataUrl: cb.imageDataUrl } : {},
            ...cb.imageMimeType !== void 0 ? { imageMimeType: cb.imageMimeType } : {},
            ...cb.error !== void 0 ? { error: cb.error } : {}
          });
        } catch (err) {
          this.sendJson(res, 503, {
            ok: false,
            kind: "empty",
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      if (method === "GET" && pathname === "/v1/screenshot-actions") {
        const actions = this.listScreenshotActionsForApp(appId);
        this.sendJson(res, 200, { ok: true, actions });
        return;
      }
      const screenshotActionInvokeMatch = /^\/v1\/screenshot-actions\/([^/]+)\/invoke$/.exec(pathname);
      if (screenshotActionInvokeMatch && method === "POST") {
        const actionId = decodeURIComponent(screenshotActionInvokeMatch[1]);
        const body = await this.readJsonBody(req);
        const payload = {
          ...typeof body.imagePath === "string" ? { imagePath: body.imagePath } : {},
          ...typeof body.imageDataUrl === "string" ? { imageDataUrl: body.imageDataUrl } : {},
          ...typeof body.prompt === "string" ? { prompt: body.prompt } : {},
          ...typeof body.ocrText === "string" ? { ocrText: body.ocrText } : {},
          ...typeof body.width === "number" && Number.isFinite(body.width) ? { width: body.width } : {},
          ...typeof body.height === "number" && Number.isFinite(body.height) ? { height: body.height } : {},
          ...body.extra && typeof body.extra === "object" && !Array.isArray(body.extra) ? { extra: body.extra } : {}
        };
        const outcome = await this.invokeScreenshotActionForApp(appId, actionId, payload, signal);
        this.sendJson(res, outcome.status, outcome.body);
        return;
      }
      if (method === "GET" && pathname === "/v1/ui/build-panel") {
        const sessionId = (url.searchParams.get("sessionId") ?? "").trim();
        const token = (url.searchParams.get("token") ?? "").trim();
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: "sessionId is required" });
          return;
        }
        const html = this.renderBuildPanelHtml(appId, sessionId, token);
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": Buffer.byteLength(html),
          "Cache-Control": "no-store"
        });
        res.end(html);
        return;
      }
      if (method === "GET" && pathname === "/v1/ui/build-panel.js") {
        const bundlePath = join7(this.registry.pluginRoot, "build-panel.js");
        if (!existsSync8(bundlePath)) {
          this.sendJson(res, 404, { ok: false, error: "build-panel.js bundle not found. Run npm run build." });
          return;
        }
        const js = readFileSync7(bundlePath, "utf8");
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": "application/javascript; charset=utf-8",
          "Content-Length": Buffer.byteLength(js),
          "Cache-Control": "no-store"
        });
        res.end(js);
        return;
      }
      if (method === "POST" && pathname === "/v1/app/build-panel/open") {
        const body = await this.readJsonBody(req);
        const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: "sessionId is required" });
          return;
        }
        const opened = this.openOrFocusBuildPanel(appId, sessionId);
        this.sendJson(res, 200, { ok: true, opened });
        return;
      }
      if (method === "POST" && pathname === "/v1/app/iterate") {
        const manifest = this.registry.readManifest(appId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const instruction = typeof body.instruction === "string" ? body.instruction.trim() : "";
        if (!instruction) {
          this.sendJson(res, 400, { ok: false, error: "instruction is required." });
          return;
        }
        const skipSelfVerify = body.skipSelfVerify === true;
        const selectedModel = parseModelSelection(body.model);
        const appDir = this.registry.getAppDir(appId);
        const mode = manifest.mode ?? this.registry.getMode() ?? "ordinary";
        const desiredPreset = presetIdForMode(mode);
        const presetsSvc = getHostService(
          this.ctx,
          "agentPresets"
        );
        const presetId = presetsSvc && (typeof presetsSvc.has === "function" && !presetsSvc.has(desiredPreset) || typeof presetsSvc.get === "function" && !presetsSvc.get(desiredPreset)) ? "ptc" : desiredPreset;
        const created = await controller.create({ cwd: appDir, agentPreset: presetId });
        const sessionId = created.sessionId ?? created.id;
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: "Failed to create iteration session." });
          return;
        }
        if (selectedModel && typeof controller.selectModel === "function") {
          try {
            await controller.selectModel({
              sessionId,
              provider: selectedModel.provider,
              model: selectedModel.model,
              ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
            });
          } catch {
          }
        }
        const iterTitle = instruction.split(/\r?\n/)[0].slice(0, 36);
        this.registry.tagSession(sessionId, appId, "build", presetId, {
          title: iterTitle,
          initialPrompt: instruction
        });
        if (typeof controller.rename === "function") {
          void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {
          });
        }
        let safeImagePath;
        if (typeof body.annotationImagePath === "string" && body.annotationImagePath.trim()) {
          const absAppDir = resolve7(appDir);
          const candidate = resolve7(body.annotationImagePath.trim());
          if ((candidate === absAppDir || candidate.startsWith(absAppDir + "/")) && existsSync8(candidate)) {
            safeImagePath = candidate;
          }
        }
        const region = body.region && typeof body.region === "object" && !Array.isArray(body.region) ? body.region : void 0;
        const domHint = typeof body.domHint === "string" ? body.domHint.trim().slice(0, 180) : void 0;
        const promptText = buildIterateInitialPrompt({
          manifest,
          appDir,
          pluginRoot: this.registry.pluginRoot,
          instruction,
          skipSelfVerify,
          feedback: {
            annotationImagePath: safeImagePath,
            region: region ? {
              x: typeof region.x === "number" ? region.x : void 0,
              y: typeof region.y === "number" ? region.y : void 0,
              w: typeof region.w === "number" ? region.w : void 0,
              h: typeof region.h === "number" ? region.h : void 0,
              viewportWidth: typeof region.viewportWidth === "number" ? region.viewportWidth : void 0,
              viewportHeight: typeof region.viewportHeight === "number" ? region.viewportHeight : void 0
            } : void 0,
            domHint,
            hasAnnotations: body.hasAnnotations === true || Boolean(safeImagePath)
          }
        });
        const textOnlyContent = [
          { type: "text", text: promptText }
        ];
        const content = [
          ...textOnlyContent
        ];
        if (safeImagePath) {
          try {
            const imgData = readFileSync7(safeImagePath);
            if (imgData.length > 0 && imgData.length <= 6 * 1024 * 1024) {
              content.push({
                type: "image",
                mediaType: "image/png",
                data: imgData.toString("base64"),
                name: "quick-edit-annotation.png"
              });
            }
          } catch {
          }
        }
        const wantsBuildPanel = body.openBuildPanel !== false;
        if (wantsBuildPanel) {
          this.pendingBuildPanelSessions.set(sessionId, appId);
        }
        const promptSignal = new AbortController().signal;
        let imageFallbackUsed = false;
        try {
          await controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content,
              mode: "queue"
            },
            promptSignal
          );
        } catch (primaryErr) {
          if (content.length > 1) {
            imageFallbackUsed = true;
            try {
              await controller.prompt(
                {
                  sessionId,
                  requestId: randomUUID(),
                  content: textOnlyContent,
                  mode: "queue"
                },
                promptSignal
              );
            } catch (fallbackErr) {
              this.pendingBuildPanelSessions.delete(sessionId);
              const msg = fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr);
              this.sendJson(res, 500, { ok: false, error: msg });
              return;
            }
          } else {
            this.pendingBuildPanelSessions.delete(sessionId);
            const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
            this.sendJson(res, 500, { ok: false, error: msg });
            return;
          }
        }
        const buildPanelOpened = wantsBuildPanel ? this.openOrFocusBuildPanel(appId, sessionId, manifest.name) : false;
        if (!buildPanelOpened) {
          this.pendingBuildPanelSessions.delete(sessionId);
        }
        this.sendJson(res, 200, { ok: true, sessionId, presetId, buildPanelOpened, imageFallbackUsed });
        return;
      }
      if (method === "POST" && pathname === "/v1/app/iterate/stt") {
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64 : typeof body.wavBase64 === "string" ? body.wavBase64 : "";
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: "audioBase64 is required." });
          return;
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === "string" ? body.language : void 0,
            provider: typeof body.provider === "string" ? body.provider : void 0
          },
          signal
        );
        this.sendJson(res, 200, { ok: true, ...result });
        return;
      }
      const iterVisualMatch = /^\/v1\/app\/iterate\/([^/]+)\/visual$/.exec(pathname);
      if (method === "GET" && iterVisualMatch) {
        const sessionId = decodeURIComponent(iterVisualMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const visualPath = (url.searchParams.get("path") ?? "").trim();
        if (!visualPath) {
          this.sendJson(res, 400, { ok: false, error: "path query parameter is required." });
          return;
        }
        try {
          const appDir = this.registry.getAppDir(appId);
          const loaded = readVisualHtmlFile({
            visualPath,
            sessionCwd: appDir,
            appDir,
            dataDir: this.registry.dataDir
          });
          this.sendJson(res, 200, { ok: true, html: loaded.html, resolvedPath: loaded.resolvedPath });
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      const iterAnswerMatch = /^\/v1\/app\/iterate\/([^/]+)\/answer-question$/.exec(pathname);
      if (method === "POST" && iterAnswerMatch) {
        const sessionId = decodeURIComponent(iterAnswerMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const body = await this.readJsonBody(req);
        const liveEntry = this.pendingPanelQuestions.get(sessionId);
        if (liveEntry) {
          this.rememberedPanelQuestions.delete(sessionId);
          if (body.cancel === true) {
            liveEntry.cancel();
            this.sendJson(res, 200, { ok: true, cancelled: true });
            return;
          }
          const answers2 = Array.isArray(body.answers) ? body.answers : [];
          liveEntry.answer({ answers: answers2 });
          this.sendJson(res, 200, { ok: true, answered: true, channel: "waterfall" });
          return;
        }
        const callId = typeof body.callId === "string" ? body.callId.trim() : "";
        const answers = Array.isArray(body.answers) ? body.answers : [];
        const userQuestionsSvc = getHostService(this.ctx, "userQuestions");
        const agentsSvc = getHostService(this.ctx, "agents");
        const agent = agentsSvc?.get?.(sessionId);
        if (userQuestionsSvc?.answer && agent && callId) {
          try {
            const accepted = userQuestionsSvc.answer(agent, callId, { answers });
            if (accepted) {
              this.rememberedPanelQuestions.delete(sessionId);
              this.sendJson(res, 200, { ok: true, answered: true, channel: "rpc" });
              return;
            }
          } catch (err) {
            this.sendJson(res, 400, {
              ok: false,
              error: err instanceof Error ? err.message : String(err)
            });
            return;
          }
        }
        this.sendJson(res, 404, { ok: false, error: "No pending question found for this session." });
        return;
      }
      const iterStatusMatch = /^\/v1\/app\/iterate\/([^/]+)\/status$/.exec(pathname);
      if (method === "GET" && iterStatusMatch) {
        const sessionId = decodeURIComponent(iterStatusMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        let running = false;
        let lastError;
        let pendingInput = [];
        let currentStep = "";
        let timeline = null;
        let lastAssistantText = "";
        let messages = [];
        let projectedPendingQuestion = null;
        if (controller) {
          try {
            const st = await controller.state({ sessionId }, signal);
            running = Boolean(st?.running ?? st?.busy ?? st?.active);
            if (typeof st?.lastError === "string") lastError = st.lastError;
            else if (typeof st?.error === "string") lastError = st.error;
            if (Array.isArray(st?.pendingInput)) {
              pendingInput = st.pendingInput.filter(
                (item) => item === "approval" || item === "question" || item === "other"
              );
            }
          } catch {
          }
          if (controller.projections) {
            try {
              const proj = await controller.projections({ sessionId }, signal);
              const projValues = proj?.values ?? proj;
              const rawTl = proj?.timeline ?? projValues?.timeline;
              if (rawTl && Array.isArray(rawTl.trees)) {
                timeline = rawTl;
                for (const tree of rawTl.trees) {
                  const activeTask = tree.tasks?.find((t) => t.status === "active");
                  if (activeTask?.title) {
                    currentStep = activeTask.note ? `${activeTask.title} \xB7 ${activeTask.note}` : activeTask.title;
                    break;
                  }
                }
              }
              const uqProj = projValues?.userQuestions;
              const activeList = uqProj?.questions?.active ?? uqProj?.active;
              if (Array.isArray(activeList) && activeList.length > 0) {
                const latest = activeList[activeList.length - 1];
                if (latest && Array.isArray(latest.questions) && latest.questions.length > 0) {
                  projectedPendingQuestion = {
                    key: latest.callId || `proj-${sessionId}`,
                    callId: latest.callId,
                    questions: latest.questions
                  };
                }
              }
            } catch {
            }
          }
          const extracted = await readSessionMessages(controller, sessionId, signal, 60);
          messages = extracted.messages;
          lastAssistantText = extracted.lastAssistantText;
        }
        if (running && this.liveActivity) {
          messages = appendLiveStreamDraft(
            messages,
            this.liveActivity.getLiveStreamMessage(sessionId)
          );
        }
        const liveQuestion = this.pendingPanelQuestions.get(sessionId);
        const remembered = this.rememberedPanelQuestions.get(sessionId);
        const hydratedProjected = projectedPendingQuestion ? {
          ...projectedPendingQuestion,
          // Hydrate visualPath/visual stripped by userQuestions projection when available
          questions: remembered && (!projectedPendingQuestion.callId || !remembered.callId || remembered.callId === projectedPendingQuestion.callId) && remembered.questions.length === projectedPendingQuestion.questions.length ? remembered.questions : projectedPendingQuestion.questions
        } : null;
        const pendingQuestion = liveQuestion ? {
          key: liveQuestion.key,
          callId: liveQuestion.callId,
          questions: liveQuestion.questions,
          channel: "waterfall"
        } : hydratedProjected ? {
          ...hydratedProjected,
          channel: "rpc"
        } : pendingInput.includes("question") && remembered ? {
          ...remembered,
          channel: "rpc"
        } : null;
        if (pendingQuestion && !pendingInput.includes("question")) {
          pendingInput = [...pendingInput, "question"];
        }
        const live = this.liveActivity ? this.liveActivity.snapshot(sessionId, { running, activeSubagents: 0, pendingInput }) : void 0;
        const tag = this.registry.getSessionTag(sessionId);
        const manifest = this.registry.readManifest(appId);
        const bundleInstalled = manifest ? existsSync8(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)) : void 0;
        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          appId,
          appName: manifest?.name ?? appId,
          title: tag?.title,
          initialPrompt: tag?.initialPrompt,
          bundleInstalled,
          running,
          timeline,
          pendingInput,
          pendingQuestion,
          speechAvailable: Boolean(getHostService(this.ctx, "speechController")),
          currentStep,
          lastAssistantText: lastAssistantText || void 0,
          messages,
          liveActivity: live,
          lastError
        });
        return;
      }
      const iterSteerMatch = /^\/v1\/app\/iterate\/([^/]+)\/steer$/.exec(pathname);
      if (method === "POST" && iterSteerMatch) {
        const sessionId = decodeURIComponent(iterSteerMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: "text is required." });
          return;
        }
        const steerMode = body.mode === "steer" ? "steer" : "queue";
        const promptSignal = new AbortController().signal;
        void Promise.resolve(
          controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content: [{ type: "text", text }],
              mode: steerMode
            },
            promptSignal
          )
        ).catch(() => {
        });
        this.sendJson(res, 200, { ok: true, sessionId });
        return;
      }
      const iterCancelMatch = /^\/v1\/app\/iterate\/([^/]+)\/cancel$/.exec(pathname);
      if (method === "POST" && iterCancelMatch) {
        const sessionId = decodeURIComponent(iterCancelMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (controller) {
          await Promise.resolve(controller.cancel({ sessionId })).catch(() => {
          });
        }
        this.sendJson(res, 200, { ok: true, sessionId });
        return;
      }
      if (pathname === "/v1/agent/sessions" && method === "POST") {
        if (!await this.checkCapability(res, appId, "agent", "agent.createSession", "Create agent session")) {
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const presetRaw = typeof body.preset === "string" ? body.preset.trim() : "ptc";
        const allowedPresets = /* @__PURE__ */ new Set(["ptc", "standard", "minimal"]);
        const preset = allowedPresets.has(presetRaw) ? presetRaw : "ptc";
        const appDir = this.registry.getAppDir(appId);
        const scopeKey = typeof body.scopeKey === "string" && body.scopeKey.trim() ? body.scopeKey.trim() : void 0;
        const hidden = body.hidden !== false;
        const pinned = typeof body.pinned === "boolean" ? body.pinned : void 0;
        const rawTitle = typeof body.title === "string" ? cleanSessionTitle(body.title) : "";
        const title = rawTitle || void 0;
        const created = await controller.create({
          cwd: appDir,
          agentPreset: preset,
          metadata: {
            dshAppCenter: true,
            appId,
            ...scopeKey ? { scopeKey } : {},
            hidden
          }
        });
        const sessionId = created.sessionId ?? created.id;
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: "Failed to obtain sessionId from DSH" });
          return;
        }
        if (typeof controller.selectModel === "function") {
          try {
            let targetModel = parseModelSelection(body.model);
            if (!targetModel) {
              const role = body.role === "auxiliary" ? "auxiliary" : "primary";
              const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry);
              targetModel = appModelsState.effective[role] ?? void 0;
            }
            if (targetModel) {
              await controller.selectModel({
                sessionId,
                provider: targetModel.provider,
                model: targetModel.model,
                ...targetModel.reasoningEffort ? { reasoningEffort: targetModel.reasoningEffort } : {}
              });
            }
          } catch {
          }
        }
        this.registry.tagSession(sessionId, appId, "runtime", preset, {
          title,
          scopeKey,
          hidden,
          ...pinned !== void 0 ? { pinned } : {}
        });
        if (hidden) {
          this.onHiddenSessionsChanged?.(this.registry.listHiddenSessionIds());
        }
        if (title && controller.rename) {
          try {
            await controller.rename({ sessionId, title });
          } catch {
          }
        }
        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          cwd: appDir,
          preset,
          title,
          scopeKey,
          hidden,
          ...pinned !== void 0 ? { pinned } : {}
        });
        return;
      }
      if (pathname === "/v1/agent/sessions" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "agent.listSessions", "List agent sessions")) {
          return;
        }
        const scopeKeyFilter = (url.searchParams.get("scopeKey") ?? "").trim();
        const qFilter = (url.searchParams.get("q") ?? "").trim().toLowerCase();
        const limitParam = url.searchParams.get("limit");
        const offsetParam = url.searchParams.get("offset");
        const sessions = await this.registry.listSessionsForApp(appId, this.ctx);
        let filteredRuntime = scopeKeyFilter ? sessions.runtime.filter((s) => s.scopeKey === scopeKeyFilter) : sessions.runtime;
        if (qFilter) {
          filteredRuntime = filteredRuntime.filter((s) => {
            const haystack = [s.title, s.preview, s.scopeKey].filter((v) => typeof v === "string" && v.length > 0).join("\n").toLowerCase();
            return haystack.includes(qFilter);
          });
        }
        const total = filteredRuntime.length;
        const parsedOffset = offsetParam !== null && offsetParam !== "" ? Number(offsetParam) : 0;
        const offset = Number.isFinite(parsedOffset) && parsedOffset > 0 ? Math.floor(parsedOffset) : 0;
        const parsedLimit = limitParam !== null && limitParam !== "" ? Number(limitParam) : void 0;
        const limit = parsedLimit !== void 0 && Number.isFinite(parsedLimit) && parsedLimit >= 0 ? Math.floor(parsedLimit) : void 0;
        const pagedSessions = limit !== void 0 ? filteredRuntime.slice(offset, offset + limit) : offset > 0 ? filteredRuntime.slice(offset) : filteredRuntime;
        const controller = getHostService(this.ctx, "sessionController");
        const liveRunningById = /* @__PURE__ */ new Map();
        const enrichedSessions = await Promise.all(
          pagedSessions.map(async (session) => {
            if (typeof controller?.state !== "function") {
              const running = Boolean(session.running);
              liveRunningById.set(session.id, running);
              return { ...session, running };
            }
            try {
              const st = await controller.state({ sessionId: session.id }, signal);
              const running = Boolean(st?.running ?? st?.busy ?? st?.active);
              liveRunningById.set(session.id, running);
              return { ...session, running };
            } catch {
              liveRunningById.set(session.id, false);
              return { ...session, running: false };
            }
          })
        );
        const allSessions = {
          build: sessions.build,
          runtime: sessions.runtime.map(
            (s) => liveRunningById.has(s.id) ? { ...s, running: liveRunningById.get(s.id) } : s
          )
        };
        this.sendJson(res, 200, {
          ok: true,
          sessions: enrichedSessions,
          total,
          all: allSessions
        });
        return;
      }
      const agentSessionDirectMatch = /^\/v1\/agent\/sessions\/([^/]+)$/.exec(pathname);
      if (agentSessionDirectMatch && (method === "PATCH" || method === "DELETE")) {
        const sessionId = decodeURIComponent(agentSessionDirectMatch[1]);
        if (!await this.checkCapability(
          res,
          appId,
          "agent",
          method === "PATCH" ? "agent.updateSession" : "agent.deleteSession",
          method === "PATCH" ? "Update agent session" : "Delete agent session"
        )) {
          return;
        }
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (method === "PATCH") {
          const body = await this.readJsonBody(req);
          const patch = {};
          if (typeof body.title === "string") patch.title = cleanSessionTitle(body.title);
          if (typeof body.scopeKey === "string") patch.scopeKey = body.scopeKey.trim();
          if (typeof body.hidden === "boolean") patch.hidden = body.hidden;
          if (typeof body.preview === "string") patch.preview = cleanSessionPreview(body.preview);
          if (typeof body.pinned === "boolean") patch.pinned = body.pinned;
          if (typeof body.messageCount === "number" && Number.isFinite(body.messageCount) && body.messageCount >= 0) {
            patch.messageCount = Math.floor(body.messageCount);
          }
          const updated = this.registry.updateSessionTag(sessionId, patch);
          if (patch.title && typeof controller?.rename === "function") {
            try {
              await controller.rename({ sessionId, title: patch.title });
            } catch {
            }
          }
          this.sendJson(res, 200, { ok: true, sessionId, session: updated });
          return;
        }
        this.registry.deleteSessionTag(sessionId);
        if (controller) {
          try {
            if (typeof controller.delete === "function") {
              await controller.delete({ sessionId });
            } else if (typeof controller.archive === "function") {
              await controller.archive({ sessionId });
            }
          } catch {
          }
        }
        this.sendJson(res, 200, { ok: true, sessionId, deleted: true });
        return;
      }
      const agentSessionMatch = /^\/v1\/agent\/sessions\/([^/]+)\/(prompt|cancel|state|messages|wait)$/.exec(pathname);
      if (agentSessionMatch) {
        const sessionId = decodeURIComponent(agentSessionMatch[1]);
        const action = agentSessionMatch[2];
        if (!await this.checkCapability(res, appId, "agent", `agent.${action}`, `Agent ${action}`)) {
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const readSessionPage = async (opts) => {
          const reqObj = {
            address: { kind: "session", sessionId },
            maxMessages: opts?.maxMessages,
            throughSeq: opts?.throughSeq,
            beforeSeq: opts?.beforeSeq
          };
          if (typeof controller.page === "function") {
            return await controller.page(reqObj, signal);
          }
          if (typeof controller.events === "function") {
            return await controller.events(reqObj, signal);
          }
          return { cursor: 0, records: [], hasMore: false };
        };
        if (action === "prompt" && method === "POST") {
          const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES);
          let content = [];
          if (Array.isArray(body.content)) {
            content = [...body.content];
          } else if (typeof body.text === "string" && body.text.trim()) {
            content = [{ type: "text", text: body.text }];
          } else if (typeof body.content === "string" && body.content.trim()) {
            content = [{ type: "text", text: body.content }];
          }
          if (Array.isArray(body.attachments)) {
            for (const att of body.attachments) {
              if (att && typeof att === "object") {
                const rec = att;
                content.push(
                  typeof rec.type === "string" ? rec : { type: "file", ...rec }
                );
              }
            }
          }
          if (content.length === 0) {
            this.sendJson(res, 400, { ok: false, error: "Prompt requires non-empty text, content, or attachments." });
            return;
          }
          try {
            content = await materializePromptContentParts(this.ctx, content);
          } catch (err) {
            this.sendJson(res, 400, {
              ok: false,
              error: err instanceof Error ? err.message : String(err)
            });
            return;
          }
          const requestId = typeof body.requestId === "string" && body.requestId.trim() ? body.requestId.trim() : randomUUID();
          const mode = body.mode === "steer" ? "steer" : "queue";
          const result = await controller.prompt(
            {
              sessionId,
              requestId,
              content,
              mode
            },
            signal
          );
          const previewText = cleanSessionPreview(extractTextFromContent(content), 120);
          const prevTag = this.registry.getSessionTag(sessionId);
          const nextMessageCount = (prevTag?.messageCount ?? 0) + 1;
          this.registry.updateSessionTag(sessionId, {
            ...previewText ? { preview: previewText } : {},
            messageCount: nextMessageCount
          });
          this.sendJson(res, 200, { ok: true, sessionId, requestId, mode, result });
          return;
        }
        if (action === "cancel" && method === "POST") {
          await controller.cancel({ sessionId });
          this.sendJson(res, 200, { ok: true, sessionId, cancelled: true });
          return;
        }
        if (action === "state" && method === "GET") {
          const state = await controller.state({ sessionId }, signal);
          let projections;
          if (controller.projections) {
            try {
              projections = await controller.projections({ sessionId }, signal);
            } catch {
            }
          }
          let lastAssistantText = "";
          try {
            const page = await readSessionPage({ maxMessages: 20 });
            lastAssistantText = extractMessagesFromRecords(page.records).lastAssistantText;
          } catch {
          }
          this.sendJson(res, 200, { ok: true, sessionId, state, projections, lastAssistantText });
          return;
        }
        if (action === "messages" && method === "GET") {
          const maxMessagesParam = url.searchParams.get("maxMessages");
          const throughSeqParam = url.searchParams.get("throughSeq");
          const beforeSeqParam = url.searchParams.get("beforeSeq");
          const maxMessages = maxMessagesParam ? Number(maxMessagesParam) : 50;
          const throughSeq = throughSeqParam ? Number(throughSeqParam) : void 0;
          const beforeSeq = beforeSeqParam ? Number(beforeSeqParam) : void 0;
          const page = await readSessionPage({
            maxMessages: Number.isFinite(maxMessages) && maxMessages > 0 ? maxMessages : 50,
            throughSeq: Number.isFinite(throughSeq) ? throughSeq : void 0,
            beforeSeq: Number.isFinite(beforeSeq) ? beforeSeq : void 0
          });
          const records = Array.isArray(page.records) ? page.records : [];
          const { messages, lastAssistantText } = extractMessagesFromRecords(records);
          let timeline = null;
          if (typeof controller.projections === "function") {
            try {
              const proj = await controller.projections({ sessionId }, signal);
              const projValues = proj?.values ?? proj;
              const rawTl = proj?.timeline ?? projValues?.timeline;
              if (rawTl && Array.isArray(rawTl.trees)) {
                timeline = rawTl;
              }
            } catch {
            }
          }
          let st = null;
          if (typeof controller.state === "function") {
            try {
              const rawState = await controller.state({ sessionId }, signal);
              if (rawState && typeof rawState === "object") {
                st = rawState;
              }
            } catch {
            }
          }
          const running = Boolean(st?.running ?? st?.busy ?? st?.active);
          const tag = this.registry.getSessionTag(sessionId);
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            title: tag?.title ?? "",
            scopeKey: tag?.scopeKey,
            pinned: Boolean(tag?.pinned),
            ...typeof tag?.messageCount === "number" ? { messageCount: tag.messageCount } : {},
            running,
            state: st ?? null,
            messages,
            lastAssistantText,
            timeline,
            cursor: page.cursor ?? 0,
            hasMore: Boolean(page.hasMore),
            records
          });
          return;
        }
        if (action === "wait" && method === "POST") {
          const body = await this.readJsonBody(req);
          const timeoutMs = typeof body.timeoutMs === "number" && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0 ? body.timeoutMs : 12e4;
          const afterSeq = typeof body.afterSeq === "number" && Number.isFinite(body.afterSeq) ? body.afterSeq : void 0;
          const maxMessages = typeof body.maxMessages === "number" && Number.isFinite(body.maxMessages) && body.maxMessages > 0 ? body.maxMessages : 50;
          if (typeof controller.wait === "function") {
            const waited = await controller.wait(
              { sessionId, timeoutMs, afterSeq, maxMessages },
              signal
            );
            let records2 = Array.isArray(waited?.output?.records) ? waited.output.records : [];
            let { messages: messages2, lastAssistantText: lastAssistantText2 } = extractMessagesFromRecords(records2);
            if (!lastAssistantText2) {
              try {
                const page2 = await readSessionPage({ maxMessages });
                const fallbackRecords = Array.isArray(page2.records) ? page2.records : [];
                const fallback = extractMessagesFromRecords(fallbackRecords);
                if (fallback.lastAssistantText) {
                  lastAssistantText2 = fallback.lastAssistantText;
                  if (messages2.length === 0) {
                    messages2 = fallback.messages;
                    records2 = fallbackRecords;
                  }
                }
              } catch {
              }
            }
            this.sendJson(res, 200, {
              ok: true,
              sessionId,
              reason: waited?.reason ?? "idle",
              state: waited?.state ?? null,
              replyText: lastAssistantText2,
              messages: messages2,
              records: records2
            });
            return;
          }
          const deadline = Date.now() + timeoutMs;
          let latestState = {};
          let reason = "timeout";
          while (Date.now() < deadline && !signal.aborted) {
            latestState = await controller.state({ sessionId }, signal);
            const running = Boolean(latestState?.running ?? latestState?.busy ?? latestState?.active);
            if (!running) {
              reason = "idle";
              break;
            }
            await new Promise((r) => setTimeout(r, 200));
          }
          const page = await readSessionPage({ maxMessages });
          const records = Array.isArray(page.records) ? page.records : [];
          const { messages, lastAssistantText } = extractMessagesFromRecords(records);
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            reason,
            state: latestState,
            replyText: lastAssistantText,
            messages,
            records
          });
          return;
        }
      }
      if (pathname === "/v1/agent/model-catalog" && method === "GET") {
        const catalog = await resolveHostModelCatalog(this.ctx);
        this.sendJson(res, 200, { ok: true, catalog });
        return;
      }
      const selectModelMatch = /^\/v1\/agent\/sessions\/([^/]+)\/select-model$/.exec(pathname);
      if (method === "POST" && selectModelMatch) {
        const sessionId = decodeURIComponent(selectModelMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        const body = await this.readJsonBody(req);
        const selected = parseModelSelection(body);
        if (!selected) {
          this.sendJson(res, 400, { ok: false, error: "provider and model are required." });
          return;
        }
        if (typeof controller?.selectModel !== "function") {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController.selectModel is not available." });
          return;
        }
        await controller.selectModel({
          sessionId,
          provider: selected.provider,
          model: selected.model,
          ...selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}
        });
        this.sendJson(res, 200, { ok: true, model: selected });
        return;
      }
      if (pathname === "/v1/agent/models" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "agent.listModels", "List available models")) {
          return;
        }
        const llm = getHostService(this.ctx, "llm");
        let models = [];
        if (llm?.listModels) {
          models = await llm.listModels();
        } else if (Array.isArray(llm?.models)) {
          models = llm.models;
        }
        this.sendJson(res, 200, { ok: true, models });
        return;
      }
      if (pathname === "/v1/llm/models" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "llm.models", "Read configured app models")) {
          return;
        }
        const { state: appModelsState, catalog } = await resolveAppModelsState(this.ctx, this.registry);
        this.sendJson(res, 200, {
          ok: true,
          configured: appModelsState.configured,
          effective: appModelsState.effective,
          catalog,
          llmQueue: this.llmQueue.getStats()
        });
        return;
      }
      if ((pathname === "/v1/llm/complete" || pathname === "/v1/llm/stream") && method === "POST") {
        const isStream = pathname === "/v1/llm/stream";
        if (!await this.checkCapability(
          res,
          appId,
          "agent",
          isStream ? "llm.stream" : "llm.complete",
          isStream ? "Direct LLM streaming completion" : "Direct LLM completion"
        )) {
          return;
        }
        const llm = getHostService(this.ctx, "llm");
        if (typeof llm?.stream !== "function") {
          this.sendJson(res, 503, { ok: false, error: "DSH direct llm.stream service is not available." });
          return;
        }
        const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES);
        const role = body.role === "auxiliary" ? "auxiliary" : "primary";
        const allowImageFallback = body.allowImageFallback === true;
        let resolvedModel = parseModelSelection(body.model);
        if (!resolvedModel) {
          const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry);
          resolvedModel = appModelsState.effective[role] ?? void 0;
        }
        if (!resolvedModel) {
          this.sendJson(res, 503, {
            ok: false,
            error: "No LLM model is configured or available in DSH."
          });
          return;
        }
        const structuredSpec = resolveStructuredJsonSpec(body);
        let genOpts;
        try {
          genOpts = buildDirectLlmOptions(body, resolvedModel, signal, structuredSpec);
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        let releaseSlot;
        try {
          releaseSlot = await this.llmQueue.acquire(signal);
        } catch (err) {
          if (!res.writableEnded) {
            this.sendJson(res, 499, {
              ok: false,
              code: "ABORTED",
              error: err instanceof Error ? err.message : "Request aborted while queued"
            });
          }
          return;
        }
        try {
          genOpts = await materializeLlmImageParts(this.ctx, genOpts);
          if (!isStream) {
            const runSingleAttempt = async (opts) => {
              let text2 = "";
              let reasoning2 = "";
              let finishReason2 = "stop";
              let usage2;
              try {
                for await (const chunk of llm.stream(opts)) {
                  if (!chunk || typeof chunk !== "object") continue;
                  if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                    text2 += chunk.text;
                  } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
                    reasoning2 += chunk.text;
                  } else if (chunk.type === "usage" && chunk.usage) {
                    usage2 = chunk.usage;
                  } else if (chunk.type === "finish" && chunk.reason) {
                    finishReason2 = chunk.reason.kind || "stop";
                    if (finishReason2 === "error" || finishReason2 === "aborted") {
                      return {
                        ok: false,
                        aborted: finishReason2 === "aborted" || signal.aborted,
                        code: chunk.reason.failure?.code || (finishReason2 === "aborted" ? "ABORTED" : "LLM_ERROR"),
                        message: chunk.reason.failure?.message || `LLM finished with ${finishReason2}`,
                        status: chunk.reason.failure?.status
                      };
                    }
                  }
                }
              } catch (err) {
                const rec = err;
                return {
                  ok: false,
                  aborted: signal.aborted || rec?.code === "ABORTED",
                  code: typeof rec?.code === "string" ? rec.code : "LLM_ERROR",
                  message: err instanceof Error ? err.message : String(err),
                  status: typeof rec?.status === "number" ? rec.status : void 0
                };
              }
              return { ok: true, text: text2, reasoning: reasoning2, finishReason: finishReason2, usage: usage2 };
            };
            let imageFallbackUsed2 = false;
            let currentOpts = {
              ...genOpts,
              messages: [...genOpts.messages]
            };
            const runAttemptWithImageFallback = async () => {
              let attempt = await runSingleAttempt(currentOpts);
              if (!attempt.ok && !attempt.aborted && messagesHaveImages(currentOpts.messages) && isImageUnsupportedError(attempt.message, attempt.code, attempt.status)) {
                if (!allowImageFallback) {
                  return {
                    ...attempt,
                    code: "IMAGE_UNSUPPORTED"
                  };
                }
                imageFallbackUsed2 = true;
                currentOpts = stripImagesFromLlmOptions(currentOpts);
                attempt = await runSingleAttempt(currentOpts);
              }
              return attempt;
            };
            if (!structuredSpec.requested) {
              const attempt = await runAttemptWithImageFallback();
              if (!attempt.ok) {
                const status = attempt.aborted ? 499 : attempt.code === "IMAGE_UNSUPPORTED" ? 400 : 502;
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message
                });
                return;
              }
              this.sendJson(res, 200, {
                ok: true,
                text: attempt.text,
                ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                ...attempt.reasoning ? { reasoning: attempt.reasoning } : {},
                finishReason: attempt.finishReason,
                ...attempt.usage ? { usage: attempt.usage } : {},
                model: resolvedModel
              });
              return;
            }
            let jsonMode = currentOpts.responseFormat ? "native" : "prompt-fallback";
            let jsonRetries = 0;
            let lastText = "";
            let lastParseError = "Invalid JSON";
            while (true) {
              if (signal.aborted) {
                this.sendJson(res, 499, { ok: false, code: "ABORTED", error: "Request aborted." });
                return;
              }
              let attempt = await runAttemptWithImageFallback();
              if (!attempt.ok && !attempt.aborted && attempt.code !== "IMAGE_UNSUPPORTED" && jsonMode === "native" && currentOpts.responseFormat && shouldSilentFallbackFromNativeJson(attempt.message, attempt.code, attempt.status)) {
                jsonMode = "prompt-fallback";
                const { responseFormat: _stripped, ...restOpts } = currentOpts;
                currentOpts = {
                  ...restOpts,
                  system: appendStrongJsonSystemPrompt(restOpts.system, structuredSpec.jsonSchema)
                };
                attempt = await runAttemptWithImageFallback();
              }
              if (!attempt.ok) {
                const status = attempt.aborted ? 499 : attempt.code === "IMAGE_UNSUPPORTED" ? 400 : 502;
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message
                });
                return;
              }
              lastText = attempt.text;
              const parsed = parseStrictJsonOutput(attempt.text);
              if (parsed.ok) {
                this.sendJson(res, 200, {
                  ok: true,
                  text: parsed.normalizedText,
                  parsedJson: parsed.value,
                  jsonMode,
                  jsonRetries,
                  ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                  ...attempt.reasoning ? { reasoning: attempt.reasoning } : {},
                  finishReason: attempt.finishReason,
                  ...attempt.usage ? { usage: attempt.usage } : {},
                  model: resolvedModel
                });
                return;
              }
              lastParseError = parsed.error;
              if (jsonRetries >= structuredSpec.maxRetries) {
                this.sendJson(res, 502, {
                  ok: false,
                  code: "LLM_INVALID_JSON",
                  error: `Model output could not be parsed as valid JSON after ${jsonRetries} retries (${lastParseError}).`,
                  jsonRetries,
                  ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                  lastText
                });
                return;
              }
              jsonRetries += 1;
              currentOpts = {
                ...currentOpts,
                system: appendStrongJsonSystemPrompt(currentOpts.system, structuredSpec.jsonSchema),
                messages: [
                  ...currentOpts.messages,
                  {
                    role: "assistant",
                    id: randomUUID(),
                    content: [{ type: "text", text: attempt.text || "(empty response)" }],
                    source: {
                      kind: "model",
                      provider: resolvedModel.provider,
                      model: resolvedModel.model
                    }
                  },
                  {
                    role: "user",
                    content: [
                      {
                        type: "text",
                        text: `Your previous output could not be parsed as valid JSON (JSON.parse error: ${lastParseError}). Please output ONLY valid JSON with no markdown fences, no commentary, and no extra text. \u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF0C\u7981\u6B62 Markdown \u4EE3\u7801\u5757\u6216\u4EFB\u4F55\u89E3\u91CA\u6587\u5B57\u3002`
                      }
                    ]
                  }
                ]
              };
            }
          }
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive"
          });
          const sendSse = (payload) => {
            if (!res.writableEnded) {
              res.write(`data: ${JSON.stringify(payload)}

`);
            }
          };
          let text = "";
          let reasoning = "";
          let finishReason = "stop";
          let usage;
          let streamOpts = genOpts;
          let imageFallbackUsed = false;
          const runStreamPass = async () => {
            let emittedAny = false;
            try {
              for await (const chunk of llm.stream(streamOpts)) {
                if (signal.aborted || res.writableEnded) break;
                if (!chunk || typeof chunk !== "object") continue;
                if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                  emittedAny = true;
                  text += chunk.text;
                  sendSse({ type: "text-delta", text: chunk.text });
                } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
                  emittedAny = true;
                  reasoning += chunk.text;
                  sendSse({ type: "reasoning-delta", text: chunk.text });
                } else if (chunk.type === "usage" && chunk.usage) {
                  usage = chunk.usage;
                  sendSse({ type: "usage", usage });
                } else if (chunk.type === "finish" && chunk.reason) {
                  finishReason = chunk.reason.kind || "stop";
                  if (finishReason === "error" || finishReason === "aborted") {
                    return {
                      ok: false,
                      code: chunk.reason.failure?.code || "LLM_ERROR",
                      message: chunk.reason.failure?.message || `LLM finished with ${finishReason}`,
                      status: chunk.reason.failure?.status,
                      emittedAny
                    };
                  }
                }
              }
              return { ok: true };
            } catch (err) {
              const rec = err;
              return {
                ok: false,
                code: typeof rec?.code === "string" ? rec.code : "LLM_STREAM_ERROR",
                message: err instanceof Error ? err.message : String(err),
                status: typeof rec?.status === "number" ? rec.status : void 0,
                emittedAny
              };
            }
          };
          try {
            let pass = await runStreamPass();
            if (!pass.ok && !pass.emittedAny && !signal.aborted && messagesHaveImages(streamOpts.messages) && isImageUnsupportedError(pass.message, pass.code, pass.status)) {
              if (!allowImageFallback) {
                sendSse({
                  type: "error",
                  code: "IMAGE_UNSUPPORTED",
                  error: pass.message
                });
                res.end();
                return;
              }
              imageFallbackUsed = true;
              streamOpts = stripImagesFromLlmOptions(streamOpts);
              pass = await runStreamPass();
            }
            if (!pass.ok) {
              sendSse({
                type: "error",
                code: pass.code,
                error: pass.message
              });
              res.end();
              return;
            }
            sendSse({
              type: "done",
              text,
              ...imageFallbackUsed ? { imageFallbackUsed: true } : {},
              ...reasoning ? { reasoning } : {},
              finishReason,
              ...usage ? { usage } : {},
              model: resolvedModel
            });
          } finally {
            if (!res.writableEnded) res.end();
          }
          return;
        } finally {
          releaseSlot();
        }
      }
      if (pathname === "/v1/stt/catalog" && method === "GET") {
        if (!await this.checkCapability(res, appId, "stt", "stt.catalog", "Read STT catalog")) {
          return;
        }
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const catalog = await speech.catalog();
        this.sendJson(res, 200, { ok: true, catalog });
        return;
      }
      if (pathname === "/v1/stt/transcribe" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.transcribe", "Transcribe audio")) {
          return;
        }
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64 : typeof body.wavBase64 === "string" ? body.wavBase64 : "";
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: "audioBase64 (or wavBase64) is required." });
          return;
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === "string" ? body.language : void 0,
            provider: typeof body.provider === "string" ? body.provider : void 0
          },
          signal
        );
        this.sendJson(res, 200, { ok: true, ...result });
        return;
      }
      if (pathname === "/v1/stt/record/start" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordStart", "Start Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const started = await this.helperManager.micStart();
          this.sendJson(res, 200, started);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/level" && method === "GET") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordLevel", "Read Helper audio level")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const level = await this.helperManager.micLevel();
          this.sendJson(res, 200, level);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/stop" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordStop", "Stop Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const stopped = await this.helperManager.micStop();
          const wantsTranscribe = body.transcribe === true;
          if (wantsTranscribe && stopped.wavBase64) {
            const speech = getHostService(this.ctx, "speechController");
            if (!speech) {
              this.sendJson(res, 503, {
                ok: false,
                error: "DSH speechController (STT) is not available.",
                wavBase64: stopped.wavBase64,
                durationMs: stopped.durationMs
              });
              return;
            }
            const tr = await speech.transcribe(
              {
                audioBase64: stopped.wavBase64,
                language: typeof body.language === "string" ? body.language : void 0,
                provider: typeof body.provider === "string" ? body.provider : void 0
              },
              signal
            );
            this.sendJson(res, 200, {
              ok: true,
              wavBase64: stopped.wavBase64,
              durationMs: stopped.durationMs,
              ...tr
            });
            return;
          }
          this.sendJson(res, 200, stopped);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/cancel" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordCancel", "Cancel Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const canceled = await this.helperManager.micCancel();
          this.sendJson(res, 200, canceled);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/auto-listen/start" && method === "POST") {
        if (!await this.checkCapability(
          res,
          appId,
          "stt",
          "stt.autoListenStart",
          "Start Helper continuous auto-listen"
        )) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const transcribe = body.transcribe !== false;
        const includeAudio = body.includeAudio === true;
        const language = typeof body.language === "string" && body.language.trim() ? body.language.trim() : void 0;
        const provider = typeof body.provider === "string" && body.provider.trim() ? body.provider.trim() : void 0;
        this.autoListenOptions.set(appId, {
          transcribe,
          includeAudio,
          ...language ? { language } : {},
          ...provider ? { provider } : {}
        });
        const helperParams = { appId };
        for (const key of [
          "speechThreshold",
          "vadThreshold",
          "preRollMs",
          "silenceMs",
          "minSpeechMs",
          "maxUtteranceMs",
          "levelIntervalMs"
        ]) {
          if (typeof body[key] === "number" && Number.isFinite(body[key])) {
            helperParams[key] = body[key];
          }
        }
        if (helperParams.speechThreshold === void 0 && typeof helperParams.vadThreshold === "number") {
          helperParams.speechThreshold = helperParams.vadThreshold;
        }
        if (typeof body.bargeIn === "boolean") {
          helperParams.bargeIn = body.bargeIn;
        }
        try {
          const started = await this.helperManager.startAutoListen(
            helperParams
          );
          this.sendJson(res, 200, { ok: true, ...started });
        } catch (err) {
          this.autoListenOptions.delete(appId);
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/auto-listen/pause" && method === "POST") {
        if (!await this.checkCapability(
          res,
          appId,
          "stt",
          "stt.autoListenPause",
          "Pause Helper continuous auto-listen"
        )) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const paused = await this.helperManager.pauseAutoListen();
          this.sendJson(res, 200, { ok: true, ...paused });
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/auto-listen/resume" && method === "POST") {
        if (!await this.checkCapability(
          res,
          appId,
          "stt",
          "stt.autoListenResume",
          "Resume Helper continuous auto-listen"
        )) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const resumed = await this.helperManager.resumeAutoListen();
          this.sendJson(res, 200, { ok: true, ...resumed });
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/auto-listen/stop" && method === "POST") {
        if (!await this.checkCapability(
          res,
          appId,
          "stt",
          "stt.autoListenStop",
          "Stop Helper continuous auto-listen"
        )) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        this.autoListenOptions.delete(appId);
        try {
          const stopped = await this.helperManager.stopAutoListen();
          this.sendJson(res, 200, { ok: true, ...stopped });
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/open" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const windowId = this.sanitizeWindowId(body.windowId);
        const query = body.query && typeof body.query === "object" && !Array.isArray(body.query) ? body.query : void 0;
        try {
          const result = await this.openAppFloating(appId, {
            windowId,
            url: typeof body.url === "string" ? body.url : void 0,
            entry: typeof body.entry === "string" ? body.entry : void 0,
            query,
            title: typeof body.title === "string" ? body.title : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            minWidth: typeof body.minWidth === "number" ? body.minWidth : void 0,
            minHeight: typeof body.minHeight === "number" ? body.minHeight : void 0,
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            opacity: typeof body.opacity === "number" ? body.opacity : void 0,
            mode: body.mode === "capsule" || body.mode === "panel" || body.mode === "spotlight" ? body.mode : void 0,
            alwaysOnTop: typeof body.alwaysOnTop === "boolean" ? body.alwaysOnTop : void 0,
            resizable: typeof body.resizable === "boolean" ? body.resizable : void 0,
            movable: typeof body.movable === "boolean" ? body.movable : void 0,
            focus: typeof body.focus === "boolean" ? body.focus : void 0,
            hideOnBlur: typeof body.hideOnBlur === "boolean" ? body.hideOnBlur : void 0,
            skipPreCapture: Boolean(windowId) || body.preCapture !== true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = /Invalid floating entry|escapes app directory|Malformed floating entry/i.test(msg) ? 400 : 503;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/floating/toggle" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const query = body.query && typeof body.query === "object" && !Array.isArray(body.query) ? body.query : void 0;
        try {
          const result = await this.toggleAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            url: typeof body.url === "string" ? body.url : void 0,
            entry: typeof body.entry === "string" ? body.entry : void 0,
            query,
            title: typeof body.title === "string" ? body.title : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            minWidth: typeof body.minWidth === "number" ? body.minWidth : void 0,
            minHeight: typeof body.minHeight === "number" ? body.minHeight : void 0,
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            opacity: typeof body.opacity === "number" ? body.opacity : void 0,
            mode: body.mode === "capsule" || body.mode === "panel" || body.mode === "spotlight" ? body.mode : void 0,
            alwaysOnTop: typeof body.alwaysOnTop === "boolean" ? body.alwaysOnTop : void 0,
            resizable: typeof body.resizable === "boolean" ? body.resizable : void 0,
            movable: typeof body.movable === "boolean" ? body.movable : void 0,
            focus: typeof body.focus === "boolean" ? body.focus : void 0,
            hideOnBlur: typeof body.hideOnBlur === "boolean" ? body.hideOnBlur : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = /Invalid floating entry|escapes app directory|Malformed floating entry/i.test(msg) ? 400 : 503;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/floating/resize" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const width = Number(body.width);
        const height = Number(body.height);
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
          this.sendJson(res, 400, { ok: false, error: "Valid positive width and height are required." });
          return;
        }
        const windowId = this.sanitizeWindowId(body.windowId);
        try {
          const result = await this.helperManager.floatingResize({
            appId,
            ...windowId ? { windowId } : {},
            width,
            height,
            ...typeof body.x === "number" && Number.isFinite(body.x) ? { x: body.x } : {},
            ...typeof body.y === "number" && Number.isFinite(body.y) ? { y: body.y } : {},
            animate: typeof body.animate === "boolean" ? body.animate : true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/close" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const result = await this.closeAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            closeAll: body.closeAll === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/hide" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const result = await this.hideAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId)
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/show" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const result = await this.showAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            minWidth: typeof body.minWidth === "number" ? body.minWidth : void 0,
            minHeight: typeof body.minHeight === "number" ? body.minHeight : void 0,
            opacity: typeof body.opacity === "number" ? body.opacity : void 0,
            alwaysOnTop: typeof body.alwaysOnTop === "boolean" ? body.alwaysOnTop : void 0,
            focus: typeof body.focus === "boolean" ? body.focus : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/set-position" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const x = Number(body.x);
        const y = Number(body.y);
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          this.sendJson(res, 400, { ok: false, error: "Valid finite x and y are required." });
          return;
        }
        try {
          const result = await this.setAppFloatingPosition(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            x,
            y
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/tts/synthesize" && method === "POST") {
        if (!await this.checkCapability(res, appId, "tts", "tts.synthesize", "Synthesize speech")) {
          return;
        }
        const tts = getHostService(this.ctx, "textToSpeech");
        if (!tts) {
          this.sendJson(res, 503, { ok: false, error: "DSH textToSpeech (TTS) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: "text is required." });
          return;
        }
        const voice = typeof body.voice === "string" ? body.voice : void 0;
        const format = body.format === "pcm" ? "pcm" : "wav";
        const spec = tts.resolve({ text, voice });
        const raw = await tts.synthesize(spec, signal);
        const { pcm, sampleRate } = await collectTtsBytes(raw);
        const outputBytes = format === "pcm" ? pcm : wrapPcm16AsWav(pcm, sampleRate, 1);
        this.sendJson(res, 200, {
          ok: true,
          audioBase64: outputBytes.toString("base64"),
          mimeType: format === "pcm" ? "audio/pcm" : "audio/wav",
          sampleRate,
          format
        });
        return;
      }
      if (pathname === "/v1/cua/status" && method === "GET") {
        const manifest = this.registry.readManifest(appId);
        const computerUse = getHostService(this.ctx, "computerUse");
        const cuaAccess = getHostService(this.ctx, "cuaAccess");
        this.sendJson(res, 200, {
          ok: true,
          available: Boolean(cuaAccess || computerUse?.providerName),
          providerName: computerUse?.providerName ?? (cuaAccess ? "cuaAccess" : null),
          enabledInManifest: Boolean(manifest?.capabilities?.cua),
          policy: manifest?.permissions?.cuaPolicy ?? "ask"
        });
        return;
      }
      if (pathname === "/v1/cua/run" && method === "POST") {
        const body = await this.readJsonBody(req);
        const actionName = typeof body.action === "string" && body.action.trim() ? body.action.trim() : "cua_run_code";
        const codePreview = typeof body.code === "string" ? body.code.trim().slice(0, 140) : actionName;
        const summary = `Requesting macOS GUI automation (${actionName}): ${codePreview}`;
        if (!await this.checkCapability(res, appId, "cua", actionName, summary, body)) {
          return;
        }
        const cuaAccess = getHostService(this.ctx, "cuaAccess");
        const mcpManager = getHostService(this.ctx, "mcpManager");
        if (cuaAccess?.runCode && typeof body.code === "string") {
          const result = await cuaAccess.runCode(body.code, body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        if (cuaAccess?.run) {
          const result = await cuaAccess.run(body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        if (mcpManager?.callTool) {
          const result = await mcpManager.callTool("cua", actionName, body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        this.sendJson(res, 503, {
          ok: false,
          error: "DSH CUA provider is not enabled or available in this Desktop session."
        });
        return;
      }
      if (pathname === "/v1/schedule/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.list", "List schedules")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const schedules = await schedule.list({});
        this.sendJson(res, 200, { ok: true, schedules });
        return;
      }
      if (pathname === "/v1/schedule/create" && method === "POST") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.create", "Create schedule")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const result = await schedule.create(body, `app-center:${appId}`, signal);
        this.sendJson(res, 200, { ok: true, result });
        return;
      }
      if (pathname === "/v1/schedule/update" && method === "POST") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.update", "Update schedule")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const id = typeof body.id === "string" ? body.id.trim() : "";
        if (!id) {
          this.sendJson(res, 400, { ok: false, error: "Schedule update requires id." });
          return;
        }
        let patch;
        if (body.patch && typeof body.patch === "object" && !Array.isArray(body.patch)) {
          patch = body.patch;
        } else {
          const { id: _id, action: _action, ...rest } = body;
          patch = rest;
        }
        if (Object.keys(patch).length === 0) {
          this.sendJson(res, 400, { ok: false, error: "Schedule update requires a non-empty patch." });
          return;
        }
        const result = await schedule.edit(
          { id, action: "update", patch },
          `app-center:${appId}`,
          signal
        );
        this.sendJson(res, 200, { ok: true, result });
        return;
      }
      const scheduleIdMatch = /^\/v1\/schedule\/([^/]+)$/.exec(pathname);
      if (scheduleIdMatch && (method === "DELETE" || method === "PATCH")) {
        const id = decodeURIComponent(scheduleIdMatch[1]);
        if (!await this.checkCapability(res, appId, "schedule", `schedule.${method.toLowerCase()}`, `Modify schedule ${id}`)) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        let result;
        if (method === "DELETE") {
          result = await schedule.edit(
            { id, action: "delete" },
            `app-center:${appId}`,
            signal
          );
        } else {
          const body = await this.readJsonBody(req);
          const patch = body.patch && typeof body.patch === "object" && !Array.isArray(body.patch) ? body.patch : (() => {
            const { id: _id, action: _action, ...rest } = body;
            return rest;
          })();
          if (Object.keys(patch).length === 0) {
            this.sendJson(res, 400, { ok: false, error: "Schedule patch requires at least one field." });
            return;
          }
          result = await schedule.edit(
            { id, action: "update", patch },
            `app-center:${appId}`,
            signal
          );
        }
        this.sendJson(res, 200, { ok: true, id, result });
        return;
      }
      if (pathname === "/v1/skills/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "skills", "skills.list", "List skills")) {
          return;
        }
        const skillSvc = getHostService(this.ctx, "skill") ?? getHostService(this.ctx, "skills");
        const skills = skillSvc?.list ? await skillSvc.list() : skillSvc?.snapshot ? await skillSvc.snapshot() : [];
        this.sendJson(res, 200, { ok: true, skills });
        return;
      }
      if (pathname === "/v1/mcp/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "mcp", "mcp.list", "List MCP servers")) {
          return;
        }
        const mcpManager = getHostService(this.ctx, "mcpManager");
        const servers = mcpManager?.list ? await mcpManager.list() : mcpManager?.listServers ? await mcpManager.listServers() : mcpManager?.servers ?? [];
        this.sendJson(res, 200, { ok: true, servers });
        return;
      }
      if (pathname === "/v1/system/pick-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const result = await systemPickFile({
          title: typeof body.title === "string" ? body.title : void 0,
          multiple: body.multiple === true,
          directories: body.directories === true,
          canChooseDirectories: body.canChooseDirectories === true,
          files: typeof body.files === "boolean" ? body.files : void 0,
          allowedExtensions: Array.isArray(body.allowedExtensions) ? body.allowedExtensions.map(String) : void 0,
          extensions: Array.isArray(body.extensions) ? body.extensions.map(String) : void 0,
          defaultDir: typeof body.defaultDir === "string" ? body.defaultDir : void 0
        });
        this.sendJson(res, 200, result);
        return;
      }
      if (pathname === "/v1/system/save-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const result = await systemSaveFile({
          title: typeof body.title === "string" ? body.title : void 0,
          defaultName: typeof body.defaultName === "string" ? body.defaultName : void 0,
          defaultDir: typeof body.defaultDir === "string" ? body.defaultDir : void 0
        });
        this.sendJson(res, 200, result);
        return;
      }
      if (pathname === "/v1/system/read-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemReadFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            encoding: body.encoding === "base64" ? "base64" : "utf8",
            maxBytes: typeof body.maxBytes === "number" ? body.maxBytes : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/write-file" && method === "POST") {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemWriteFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            content: typeof body.content === "string" ? body.content : "",
            encoding: body.encoding === "base64" ? "base64" : "utf8"
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/list-dir" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemListDir(appDir, {
            path: typeof body.path === "string" ? body.path : void 0,
            recursive: body.recursive === true,
            maxDepth: typeof body.maxDepth === "number" ? body.maxDepth : void 0,
            includeHidden: body.includeHidden === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/delete-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemDeleteFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            recursive: body.recursive === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") || msg.includes("Refusing") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/rename-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemRenameFile(appDir, {
            from: typeof body.from === "string" ? body.from : "",
            to: typeof body.to === "string" ? body.to : "",
            overwrite: body.overwrite === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") || msg.includes("Refusing") ? 403 : msg.includes("not found") ? 404 : msg.includes("already exists") ? 409 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/mkdir" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemMkdir(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            recursive: body.recursive !== false
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/reveal-in-finder" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = await systemRevealInFinder(
            appDir,
            typeof body.path === "string" ? body.path : ""
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/open-external" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = await systemOpenExternal(
            appDir,
            typeof body.url === "string" ? body.url : typeof body.path === "string" ? body.path : ""
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/net/fetch" && method === "POST") {
        const body = await this.readJsonBody(req);
        const targetUrl = typeof body.url === "string" ? body.url.trim() : "";
        if (!targetUrl) {
          this.sendJson(res, 400, { ok: false, error: "url is required." });
          return;
        }
        try {
          const result = await netFetchProxy(
            {
              url: targetUrl,
              method: typeof body.method === "string" ? body.method : "GET",
              headers: body.headers && typeof body.headers === "object" && !Array.isArray(body.headers) ? body.headers : void 0,
              body: typeof body.body === "string" ? body.body : void 0,
              responseType: body.responseType === "base64" ? "base64" : "text",
              timeoutMs: typeof body.timeoutMs === "number" ? body.timeoutMs : void 0
            },
            signal
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Blocked") || msg.includes("Unsupported protocol") ? 403 : 502;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      this.sendJson(res, 404, { ok: false, error: `Route not found: ${method} ${pathname}` });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.sendJson(res, 500, { ok: false, error: message });
    } finally {
      res.removeListener("close", onClose);
    }
  }
  /* ---------------- WebSocket Upgrade & Streaming ---------------- */
  handleUpgrade(req, socket) {
    const url = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 1}`);
    if (url.pathname !== "/ws") {
      socket.write("HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const auth = this.authenticateRequest(req, url);
    if (!auth) {
      socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const wsKey = req.headers["sec-websocket-key"];
    if (typeof wsKey !== "string" || !wsKey) {
      socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const accept = createHash3("sha1").update(wsKey + WS_MAGIC_GUID).digest("base64");
    socket.write(
      [
        "HTTP/1.1 101 Switching Protocols",
        "Upgrade: websocket",
        "Connection: Upgrade",
        `Sec-WebSocket-Accept: ${accept}`,
        "",
        ""
      ].join("\r\n")
    );
    const client = new WsClient(
      socket,
      auth.appId,
      (c, text) => {
        void this.handleWsMessage(c, text);
      },
      (c) => {
        this.wsClients.delete(c);
        if (!this.hasAppWsClient(c.appId)) {
          for (const [reqId, pending] of [...this.pendingUiCapabilities.entries()]) {
            if (pending.appId === c.appId) {
              pending.resolve({
                ok: false,
                error: `App "${c.appId}" WebSocket disconnected before completing capability call.`
              });
              this.pendingUiCapabilities.delete(reqId);
            }
          }
        }
      }
    );
    this.wsClients.add(client);
    this.notifyAppWsWaiters(auth.appId);
    client.sendJson({ type: "ready", appId: auth.appId });
    const initialSessionId = (url.searchParams.get("sessionId") ?? "").trim();
    if (initialSessionId) {
      void this.handleWsMessage(
        client,
        JSON.stringify({ type: "subscribe", sessionId: initialSessionId })
      );
    }
  }
  async handleWsMessage(client, rawText) {
    let msg;
    try {
      msg = JSON.parse(rawText);
    } catch {
      client.sendJson({ type: "error", error: "Invalid JSON frame" });
      return;
    }
    if (msg.type === "ping") {
      client.sendJson({ type: "pong", ts: Date.now() });
      return;
    }
    if (msg.type === "subscribe-live-sessions") {
      client.sendJson({ type: "live-sessions:subscribed", ts: Date.now() });
      return;
    }
    if (msg.type === "unsubscribe-live-sessions") {
      client.sendJson({ type: "live-sessions:unsubscribed", ts: Date.now() });
      return;
    }
    if (msg.type === "capability:register" && Array.isArray(msg.actions)) {
      client.registeredCapabilities.clear();
      for (const a of msg.actions) {
        if (typeof a === "string" && a.trim()) {
          client.registeredCapabilities.add(a.trim());
        }
      }
      client.sendJson({
        type: "capability:registered",
        actions: [...client.registeredCapabilities]
      });
      return;
    }
    if (msg.type === "capability:result" && typeof msg.requestId === "string") {
      const pending = this.pendingUiCapabilities.get(msg.requestId);
      if (pending && pending.appId === client.appId) {
        pending.resolve({
          ok: msg.ok !== false && typeof msg.error !== "string",
          ..."result" in msg ? { result: msg.result } : {},
          ...typeof msg.error === "string" ? { error: msg.error } : {}
        });
      }
      return;
    }
    if (msg.type === "unsubscribe" && typeof msg.sessionId === "string") {
      client.removeSubscription(msg.sessionId);
      client.sendJson({ type: "unsubscribed", sessionId: msg.sessionId });
      return;
    }
    if (msg.type === "subscribe" && typeof msg.sessionId === "string") {
      const sessionId = msg.sessionId;
      if (client.hasSubscription(sessionId)) {
        client.sendJson({ type: "subscribed", sessionId });
        return;
      }
      const verdict = await this.permissions.authorize({
        appId: client.appId,
        capability: "agent",
        action: "agent.subscribe",
        summary: `Subscribe to session ${sessionId}`
      });
      if (!verdict.allowed) {
        client.sendJson({ type: "error", sessionId, error: verdict.error });
        return;
      }
      if (!await this.verifySessionBelongsToApp(client.appId, sessionId)) {
        client.sendJson({
          type: "error",
          sessionId,
          error: `Session "${sessionId}" does not belong to app "${client.appId}".`
        });
        return;
      }
      const controller = getHostService(this.ctx, "sessionController");
      if (!controller) {
        client.sendJson({ type: "error", sessionId, error: "sessionController unavailable" });
        return;
      }
      const ac = new AbortController();
      let timer = null;
      client.setSubscription(sessionId, () => {
        ac.abort();
        if (timer) clearInterval(timer);
      });
      client.sendJson({ type: "subscribed", sessionId });
      let lastSerialized = "";
      const pushState = async () => {
        if (ac.signal.aborted) return;
        try {
          const state = await controller.state({ sessionId }, ac.signal);
          const serialized = JSON.stringify(state);
          if (serialized !== lastSerialized) {
            lastSerialized = serialized;
            client.sendJson({ type: "state", sessionId, state });
          }
        } catch {
        }
      };
      const startPollingFallback = () => {
        if (ac.signal.aborted || timer !== null) return;
        timer = setInterval(() => {
          void pushState();
        }, this.wsPollIntervalMs);
        if (typeof timer.unref === "function") timer.unref();
      };
      let livePendingContextInjections = [];
      let liveTurnStartTsMs;
      let liveHasExplicitTurnStart = false;
      let liveStepStartTsMs;
      let liveInjectionCounter = 0;
      const emitSessionEvent = (ev) => {
        const unwrapped = unwrapSessionEvent(ev);
        if (!unwrapped) {
          client.sendJson({ type: "event", sessionId, event: ev });
          return;
        }
        const evType = typeof unwrapped.type === "string" ? unwrapped.type : "";
        const data = unwrapped.data && typeof unwrapped.data === "object" ? unwrapped.data : unwrapped;
        const evTsMs = parseEventTimestampMs(unwrapped, data);
        let turnDurationMs;
        if (evType === "turn/end" || evType === "turn/ended" || evType === "turn/completed" || evType === "turn.end" || evType === "turn.completed" || evType === "turn/finished") {
          turnDurationMs = parseNonNegativeDurationMs(
            data.turnDurationMs,
            data.durationMs,
            data.duration_ms,
            data.elapsedMs,
            unwrapped.turnDurationMs,
            unwrapped.durationMs,
            unwrapped.duration_ms,
            unwrapped.elapsedMs
          ) ?? (liveTurnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveTurnStartTsMs ? Math.round(evTsMs - liveTurnStartTsMs) : void 0);
          liveHasExplicitTurnStart = false;
          liveStepStartTsMs = void 0;
        }
        client.sendJson({
          type: "event",
          sessionId,
          event: ev,
          ...turnDurationMs !== void 0 ? { turnDurationMs } : {}
        });
        const seqTag = typeof unwrapped.seq === "number" ? String(unwrapped.seq) : String(++liveInjectionCounter);
        const injections = extractContextInjectionsFromEvent(unwrapped, `ctx-${seqTag}`);
        if (injections.length > 0) {
          livePendingContextInjections.push(...injections);
        }
        if (evType === "turn/start" || evType === "turn/started" || evType === "turn.start" || evType === "turn.started") {
          if (evTsMs !== void 0) {
            liveTurnStartTsMs = evTsMs;
            liveHasExplicitTurnStart = true;
            liveStepStartTsMs = void 0;
          }
          return;
        }
        if (evType === "step/start" || evType === "step/started" || evType === "step.start" || evType === "step.started") {
          if (evTsMs !== void 0) {
            liveStepStartTsMs = evTsMs;
          }
          return;
        }
        if (evType === "step/end" || evType === "step/ended" || evType === "step/completed" || evType === "step.end") {
          liveStepStartTsMs = void 0;
          return;
        }
        if (evType === "user/message") {
          const toolResults = extractToolResultsFromEvent(unwrapped);
          if (toolResults.length === 0 && evTsMs !== void 0 && !liveHasExplicitTurnStart) {
            liveTurnStartTsMs = evTsMs;
          }
          return;
        }
        if (evType === "assistant/message") {
          const extracted = extractMessageFromEvent(unwrapped);
          if (extracted) {
            const contextInjections = livePendingContextInjections.length > 0 ? livePendingContextInjections : void 0;
            livePendingContextInjections = [];
            const reasoningDurationMs = extracted.reasoning ? parseNonNegativeDurationMs(
              data.reasoningDurationMs,
              unwrapped.reasoningDurationMs
            ) ?? (liveStepStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveStepStartTsMs ? Math.round(evTsMs - liveStepStartTsMs) : void 0) : void 0;
            liveStepStartTsMs = void 0;
            const durationMs = liveTurnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveTurnStartTsMs ? Math.round(evTsMs - liveTurnStartTsMs) : void 0;
            client.sendJson({
              type: "message",
              sessionId,
              role: "assistant",
              text: extracted.text,
              ...extracted.reasoning ? { reasoning: extracted.reasoning } : {},
              ...reasoningDurationMs !== void 0 ? { reasoningDurationMs } : {},
              ...extracted.tools ? { tools: extracted.tools } : {},
              ...contextInjections ? { contextInjections } : {},
              ...durationMs !== void 0 ? { durationMs } : {},
              event: unwrapped
            });
          }
        }
      };
      await pushState();
      if (typeof controller.follow === "function") {
        void (async () => {
          try {
            for await (const frame of controller.follow(
              {
                address: { kind: "session", sessionId },
                assistantStream: true
              },
              ac.signal
            )) {
              if (ac.signal.aborted) break;
              if (!frame || typeof frame !== "object") continue;
              const fType = frame.type;
              if (fType === "snapshot") {
                const records = Array.isArray(frame.records) ? frame.records : [];
                const { messages, lastAssistantText } = extractMessagesFromRecords(records);
                client.sendJson({
                  type: "snapshot",
                  sessionId,
                  cursor: frame.cursor ?? 0,
                  records,
                  projections: frame.projections,
                  state: frame.state,
                  messages,
                  lastAssistantText
                });
              } else if (fType === "assistant-stream") {
                const inner = frame.frame && typeof frame.frame === "object" ? frame.frame : frame;
                const chunk = inner.chunk ?? frame.chunk;
                const { text, reasoning, kind } = classifyStreamChunk(chunk);
                client.sendJson({
                  type: "delta",
                  sessionId,
                  frame: inner,
                  chunk,
                  text,
                  ...reasoning ? { reasoning } : {},
                  ...kind ? { kind } : {}
                });
              } else if (fType === "event") {
                emitSessionEvent(frame.event ?? frame);
              } else {
                client.sendJson({ type: "event", sessionId, event: frame });
              }
            }
          } catch {
          } finally {
            if (!ac.signal.aborted) {
              startPollingFallback();
            }
          }
        })();
      } else {
        let attachedStream = false;
        if (typeof controller.observeEvent === "function") {
          attachedStream = true;
          void (async () => {
            try {
              for await (const item of controller.observeEvent(
                { address: { kind: "session", sessionId } },
                ac.signal
              )) {
                if (ac.signal.aborted) break;
                if (item && typeof item === "object" && item.type === "ready") continue;
                if (item && typeof item === "object" && item.type === "event" && "event" in item) {
                  emitSessionEvent(item.event);
                } else {
                  emitSessionEvent(item);
                }
              }
            } catch {
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback();
              }
            }
          })();
        }
        if (typeof controller.observeState === "function") {
          attachedStream = true;
          void (async () => {
            try {
              for await (const state of controller.observeState({ sessionId }, ac.signal)) {
                if (ac.signal.aborted) break;
                const serialized = JSON.stringify(state);
                if (serialized !== lastSerialized) {
                  lastSerialized = serialized;
                  client.sendJson({ type: "state", sessionId, state });
                }
              }
            } catch {
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback();
              }
            }
          })();
        }
        if (!attachedStream) {
          startPollingFallback();
        }
      }
    }
  }
};

// src/host/installer.ts
import { execFile as execFile2, spawnSync as spawnSync4 } from "node:child_process";
import { randomUUID as randomUUID2 } from "node:crypto";
import {
  cpSync as cpSync3,
  existsSync as existsSync10,
  lstatSync,
  mkdirSync as mkdirSync7,
  mkdtempSync as mkdtempSync2,
  readdirSync as readdirSync5,
  readFileSync as readFileSync9,
  realpathSync as realpathSync6,
  rmSync as rmSync6,
  statSync as statSync9,
  utimesSync as utimesSync2,
  writeFileSync as writeFileSync6
} from "node:fs";
import { tmpdir as tmpdir2 } from "node:os";
import { basename as basename6, extname as extname4, isAbsolute as isAbsolute5, join as join9, normalize, relative as relative5, resolve as resolve9, sep as sep6 } from "node:path";
import { promisify as promisify2 } from "node:util";

// src/host/builtins.ts
import {
  cpSync as cpSync2,
  existsSync as existsSync9,
  mkdirSync as mkdirSync6,
  readdirSync as readdirSync4,
  readFileSync as readFileSync8,
  rmSync as rmSync5,
  statSync as statSync8,
  utimesSync
} from "node:fs";
import { join as join8, relative as relative4, resolve as resolve8, sep as sep5 } from "node:path";
var MAX_INLINE_ICON_BYTES2 = 128 * 1024;
var MAX_INLINE_RASTER_BYTES = 512 * 1024;
function compareSemver(a, b) {
  const parse = (v) => {
    const clean = String(v || "0.0.0").trim().replace(/^v/i, "");
    const [core, pre = ""] = clean.split("-", 2);
    const parts = core.split(".").map((n) => {
      const num = Number.parseInt(n, 10);
      return Number.isFinite(num) && num >= 0 ? num : 0;
    });
    return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, pre];
  };
  const pa = parse(a);
  const pb = parse(b);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  if (pa[3] === pb[3]) return 0;
  if (!pa[3]) return 1;
  if (!pb[3]) return -1;
  return pa[3] > pb[3] ? 1 : -1;
}
function readBuiltinIconPreview(dir, iconFile) {
  const absDir = resolve8(dir);
  const readSvg = (rel) => {
    if (!rel.toLowerCase().endsWith(".svg")) return void 0;
    const p = resolve8(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep5)) return void 0;
    if (!existsSync9(p)) return void 0;
    try {
      const st = statSync8(p);
      if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES2) return void 0;
      const content = readFileSync8(p, "utf8");
      if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
      return content;
    } catch {
      return void 0;
    }
  };
  const readRaster = (rel) => {
    const lower = rel.toLowerCase();
    const mime = lower.endsWith(".png") ? "image/png" : lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "image/jpeg" : lower.endsWith(".webp") ? "image/webp" : null;
    if (!mime) return void 0;
    const p = resolve8(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep5)) return void 0;
    if (!existsSync9(p)) return void 0;
    try {
      const st = statSync8(p);
      if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_BYTES) return void 0;
      return `data:${mime};base64,${readFileSync8(p).toString("base64")}`;
    } catch {
      return void 0;
    }
  };
  if (iconFile) {
    const svg = readSvg(iconFile);
    if (svg) return { iconSvg: svg };
    const raster = readRaster(iconFile);
    if (raster) return { iconDataUrl: raster };
  }
  const fbSvg = readSvg("icon.svg");
  if (fbSvg) return { iconSvg: fbSvg };
  const fbPng = readRaster("icon.png");
  if (fbPng) return { iconDataUrl: fbPng };
  return {};
}
function getBuiltinAppsRoot(pluginRoot) {
  return join8(resolve8(pluginRoot), "builtin-apps");
}
function getPackageAppsRoot(pluginRoot) {
  return join8(resolve8(pluginRoot), "packages", "apps");
}
function resolveBuiltinAppDir(pluginRoot, builtinId) {
  if (!isValidAppId(builtinId)) return null;
  const legacyDir = join8(getBuiltinAppsRoot(pluginRoot), builtinId);
  if (existsSync9(join8(legacyDir, "app.json"))) return legacyDir;
  const pkgAppDir = join8(getPackageAppsRoot(pluginRoot), `dsh-app-${builtinId}`, "app");
  if (existsSync9(join8(pkgAppDir, "app.json"))) return pkgAppDir;
  const directPkgDir = join8(getPackageAppsRoot(pluginRoot), builtinId, "app");
  if (existsSync9(join8(directPkgDir, "app.json"))) return directPkgDir;
  return null;
}
function readBuiltinAppManifest(pluginRoot, builtinId) {
  const dir = resolveBuiltinAppDir(pluginRoot, builtinId);
  if (!dir) return null;
  const manifestPath = join8(dir, "app.json");
  if (!existsSync9(manifestPath)) return null;
  try {
    const raw = JSON.parse(readFileSync8(manifestPath, "utf8"));
    if (!raw || typeof raw !== "object") return null;
    const id = typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : builtinId;
    const settings = normalizeAppSettingsSchema(raw.settings);
    const packageName = typeof raw.packageName === "string" && raw.packageName.trim() ? raw.packageName.trim() : void 0;
    const settingsEntry = typeof raw.settingsEntry === "string" && raw.settingsEntry.trim() ? raw.settingsEntry.trim() : void 0;
    const manifest = {
      schemaVersion: 2,
      id,
      name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : id,
      description: typeof raw.description === "string" ? raw.description : "",
      version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "1.0.0",
      icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
      ...packageName ? { packageName } : {},
      displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" || raw.displayMode === "floating" ? raw.displayMode : void 0,
      hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
      category: typeof raw.category === "string" ? raw.category : void 0,
      highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
      runtime: raw.runtime ?? {
        type: "native-shell",
        entry: "ui/index.html",
        window: { width: 1120, height: 740, showOnLaunch: true }
      },
      capabilities: normalizeCapabilities(raw.capabilities),
      permissions: {
        cuaPolicy: raw.permissions?.cuaPolicy ?? "ask"
      },
      ...normalizeProvidesConfig(raw.provides) ? { provides: normalizeProvidesConfig(raw.provides) } : {},
      ...settings ? { settings } : {},
      ...settingsEntry ? { settingsEntry } : {}
    };
    return { dir, manifest };
  } catch {
    return null;
  }
}
function listBuiltinApps(registry) {
  const candidateIds = /* @__PURE__ */ new Set();
  const builtinsRoot = getBuiltinAppsRoot(registry.pluginRoot);
  if (existsSync9(builtinsRoot)) {
    for (const entry of readdirSync4(builtinsRoot, { withFileTypes: true })) {
      if (entry.isDirectory() && isValidAppId(entry.name)) {
        candidateIds.add(entry.name);
      }
    }
  }
  const pkgAppsRoot = getPackageAppsRoot(registry.pluginRoot);
  if (existsSync9(pkgAppsRoot)) {
    for (const entry of readdirSync4(pkgAppsRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const appId = entry.name.startsWith("dsh-app-") ? entry.name.slice("dsh-app-".length) : entry.name;
      if (isValidAppId(appId) && existsSync9(join8(pkgAppsRoot, entry.name, "app", "app.json"))) {
        candidateIds.add(appId);
      }
    }
  }
  if (candidateIds.size === 0) return [];
  const installedIds = registry.listAppIds();
  const installedByBuiltinId = /* @__PURE__ */ new Map();
  for (const appId of installedIds) {
    const m = registry.readManifest(appId);
    if (!m) continue;
    if (m.source?.kind === "builtin" && m.source.builtinId) {
      installedByBuiltinId.set(m.source.builtinId, m);
    } else if (!installedByBuiltinId.has(m.id)) {
      installedByBuiltinId.set(m.id, m);
    }
  }
  const items = [];
  for (const builtinId of candidateIds) {
    const loaded = readBuiltinAppManifest(registry.pluginRoot, builtinId);
    if (!loaded) continue;
    const { dir, manifest } = loaded;
    const installedManifest = installedByBuiltinId.get(builtinId) ?? installedByBuiltinId.get(manifest.id);
    const hasMainView = deriveHasMainView(manifest);
    const suggestedDisplayMode = resolveDisplayMode(manifest, false);
    const { iconSvg, iconDataUrl } = readBuiltinIconPreview(dir, manifest.icon);
    const primaryShortcut = manifest.runtime?.floating?.shortcut?.trim() || manifest.runtime?.hotkeys?.[0]?.shortcut?.trim() || void 0;
    const installedVersion = installedManifest?.version;
    const semverCmp = installedManifest ? compareSemver(manifest.version, installedVersion ?? "0.0.0") : 0;
    const missingBundledMeta = Boolean(
      installedManifest && semverCmp >= 0 && installedManifest.source?.kind !== "created" && (manifest.settings && manifest.settings.length > 0 && !(installedManifest.settings && installedManifest.settings.length > 0) || manifest.packageName && !installedManifest.packageName)
    );
    const hasUpdate = Boolean(
      installedManifest && (semverCmp > 0 || missingBundledMeta)
    );
    items.push({
      id: builtinId,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      ...manifest.packageName ? { packageName: manifest.packageName } : {},
      category: manifest.category,
      highlights: manifest.highlights,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      ...primaryShortcut ? { primaryShortcut } : {},
      capabilities: normalizeCapabilities(manifest.capabilities),
      hasMainView,
      suggestedDisplayMode,
      installed: Boolean(installedManifest),
      installedAppId: installedManifest?.id,
      installedVersion,
      hasUpdate
    });
  }
  return items.sort((a, b) => a.id.localeCompare(b.id));
}
function installBuiltinApp(registry, builtinId, options) {
  const loaded = readBuiltinAppManifest(registry.pluginRoot, builtinId);
  if (!loaded) {
    throw new Error(`Built-in app "${builtinId}" not found.`);
  }
  const { dir: srcDir, manifest: srcManifest } = loaded;
  const appId = options?.targetAppId && isValidAppId(options.targetAppId) ? options.targetAppId : srcManifest.id;
  const appDir = registry.getAppDir(appId);
  const existing = registry.readManifest(appId);
  if (existing && !options?.overwrite) {
    throw new Error(`App "${appId}" is already installed. Pass overwrite: true to reinstall or update.`);
  }
  registry.ensureDataDirs();
  mkdirSync6(appDir, { recursive: true });
  const preserveDirs = /* @__PURE__ */ new Set(["vault", "library", "data", ".dsh-feedback"]);
  for (const entry of readdirSync4(srcDir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    if (existing && preserveDirs.has(entry.name) && existsSync9(join8(appDir, entry.name))) {
      continue;
    }
    const from = join8(srcDir, entry.name);
    const to = join8(appDir, entry.name);
    if (entry.isDirectory()) {
      rmSync5(to, { recursive: true, force: true });
      cpSync2(from, to, {
        recursive: true,
        force: true,
        preserveTimestamps: true,
        filter: (src) => {
          const rel = relative4(from, src);
          if (!rel) return true;
          const parts = rel.split(sep5);
          return !parts.includes("node_modules") && !parts.includes(".git");
        }
      });
    } else {
      cpSync2(from, to, { force: true, preserveTimestamps: true });
    }
  }
  syncSdkFiles(registry.pluginRoot, [join8(appDir, "sdk")]);
  const distDir = join8(appDir, "ui", "dist");
  const prebuiltJsFiles = existsSync9(distDir) ? readdirSync4(distDir).filter((f) => f.endsWith(".js")) : [];
  if (prebuiltJsFiles.length > 0) {
    const nowDate = /* @__PURE__ */ new Date();
    for (const f of prebuiltJsFiles) {
      try {
        utimesSync(join8(distDir, f), nowDate, nowDate);
      } catch {
      }
    }
  } else {
    runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  }
  const hasMainView = deriveHasMainView(srcManifest);
  const defaultResolvedMode = resolveDisplayMode(srcManifest, false);
  const requestedMode = options?.displayMode;
  let displayMode;
  if (!hasMainView) {
    displayMode = defaultResolvedMode === "floating" || requestedMode === "floating" ? "floating" : "app";
  } else if (requestedMode === "sidebar" || requestedMode === "app" || requestedMode === "both" || requestedMode === "floating") {
    displayMode = requestedMode;
  } else if (options?.preserveDisplayMode && existing?.displayMode) {
    displayMode = existing.displayMode;
  } else {
    displayMode = defaultResolvedMode;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const finalManifest = {
    ...srcManifest,
    id: appId,
    name: existing?.name && options?.preserveDisplayMode ? existing.name : srcManifest.name,
    displayMode,
    hasMainView,
    source: {
      kind: "builtin",
      builtinId,
      version: srcManifest.version,
      installedAt: existing?.source?.installedAt ?? existing?.createdAt ?? now,
      updatedAt: now
    },
    permissions: {
      cuaPolicy: existing?.permissions?.cuaPolicy ?? srcManifest.permissions?.cuaPolicy ?? "ask"
    },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now
  };
  const saved = registry.writeManifest(appId, finalManifest);
  registry.registerDefaultHotkeysForApp(saved);
  const token = registry.getOrCreateToken(appId);
  const bundlePath = getBundlePath(saved.name, saved.id, registry.applicationsDir);
  if (displayMode === "app" || displayMode === "both") {
    if (existsSync9(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath);
      } catch {
      }
    }
    packageApp(appDir, saved, token, {
      applicationsDir: registry.applicationsDir,
      dataDir: registry.dataDir,
      pluginRoot: registry.pluginRoot,
      shellBinaryPath: options?.shellBinaryPath,
      skipCodesign: options?.skipCodesign
    });
  } else if (existsSync9(bundlePath)) {
    try {
      quitRunningApp(saved.id, bundlePath);
    } catch {
    }
    uninstallBundle(bundlePath, registry.applicationsDir);
  }
  return { appId, appDir, manifest: saved };
}

// src/host/installer.ts
var execFileAsync2 = promisify2(execFile2);
var STAGING_TTL_MS = 30 * 6e4;
var MAX_INLINE_ICON_BYTES3 = 128 * 1024;
var MAX_INLINE_RASTER_BYTES2 = 512 * 1024;
function parseGitHubLocation(location, explicitRef, explicitSubpath) {
  const raw = String(location || "").trim();
  if (!raw) throw new Error("GitHub location is required (e.g. owner/repo or https://github.com/owner/repo).");
  let owner = "";
  let repo = "";
  let ref = explicitRef?.trim() || void 0;
  let subpath = explicitSubpath?.trim().replace(/^\/+|\/+$/g, "") || void 0;
  if (/^https?:\/\//i.test(raw)) {
    const u = new URL(raw);
    if (u.hostname.toLowerCase() !== "github.com" && u.hostname.toLowerCase() !== "www.github.com") {
      throw new Error(`Unsupported GitHub host: ${u.hostname}`);
    }
    const segments = u.pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
    if (segments.length < 2) {
      throw new Error(`Invalid GitHub URL: "${raw}"`);
    }
    owner = segments[0];
    repo = segments[1].replace(/\.git$/i, "");
    if (segments[2] === "tree" && segments.length >= 4) {
      ref = ref || segments[3];
      if (segments.length > 4) {
        subpath = subpath || segments.slice(4).join("/");
      }
    } else if (segments.length > 2 && segments[2] !== "blob") {
      subpath = subpath || segments.slice(2).join("/");
    }
  } else {
    const cleaned = raw.replace(/^github:/i, "").replace(/^\/+|\/+$/g, "");
    const parts = cleaned.split("/").filter(Boolean);
    if (parts.length < 2) {
      throw new Error(`Invalid GitHub shorthand: "${raw}". Expected owner/repo.`);
    }
    owner = parts[0];
    let repoPart = parts[1];
    const atIdx = repoPart.indexOf("@");
    if (atIdx > 0) {
      ref = ref || repoPart.slice(atIdx + 1);
      repoPart = repoPart.slice(0, atIdx);
    }
    repo = repoPart.replace(/\.git$/i, "");
    if (parts.length > 2) {
      let rest = parts.slice(2).join("/");
      const restAt = rest.indexOf("@");
      if (!ref && restAt > 0) {
        ref = rest.slice(restAt + 1);
        rest = rest.slice(0, restAt);
      }
      subpath = subpath || rest.replace(/^\/+|\/+$/g, "");
    }
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(owner) || !/^[a-zA-Z0-9._-]+$/.test(repo)) {
    throw new Error(`Invalid GitHub owner/repo: "${owner}/${repo}"`);
  }
  if (subpath && (subpath.includes("..") || isAbsolute5(subpath))) {
    throw new Error(`Invalid subpath: "${subpath}"`);
  }
  if (ref && !/^[a-zA-Z0-9._/-]+$/.test(ref)) {
    throw new Error(`Invalid Git ref: "${ref}"`);
  }
  return {
    owner,
    repo,
    ref,
    subpath: subpath || void 0,
    repoUrl: `https://github.com/${owner}/${repo}.git`,
    canonicalLocation: `${owner}/${repo}`
  };
}
function parseNpmSpec(location, explicitRef) {
  const raw = String(location || "").trim().replace(/^npm:/i, "");
  if (!raw) throw new Error("npm package name is required (e.g. @scope/pkg or my-dsh-app@1.0.0).");
  let packageName = raw;
  let version = explicitRef?.trim() || void 0;
  if (raw.startsWith("@")) {
    const slash = raw.indexOf("/");
    if (slash < 2) throw new Error(`Invalid scoped npm package: "${raw}"`);
    const atAfterSlash = raw.indexOf("@", slash + 1);
    if (atAfterSlash > slash + 1) {
      packageName = raw.slice(0, atAfterSlash);
      version = version || raw.slice(atAfterSlash + 1);
    }
  } else {
    const atIdx = raw.indexOf("@");
    if (atIdx > 0) {
      packageName = raw.slice(0, atIdx);
      version = version || raw.slice(atIdx + 1);
    }
  }
  if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(packageName)) {
    throw new Error(`Invalid npm package name: "${packageName}"`);
  }
  if (version && !/^[a-zA-Z0-9._^~>=<+-]+$/.test(version)) {
    throw new Error(`Invalid npm version/tag: "${version}"`);
  }
  return {
    packageName,
    version,
    spec: version ? `${packageName}@${version}` : packageName
  };
}
function validateArchiveEntries(entries, destDir) {
  const absDest = resolve9(destDir);
  for (const rawEntry of entries) {
    const entry = rawEntry.replace(/\r$/, "").trim();
    if (!entry) continue;
    if (entry.startsWith("/") || entry.startsWith("\\") || /^[a-zA-Z]:/.test(entry)) {
      throw new Error(`Archive contains unsafe absolute path: "${entry}"`);
    }
    const normalized = normalize(entry);
    if (normalized === ".." || normalized.startsWith(".." + sep6) || normalized.split(/[\\/]/).includes("..")) {
      throw new Error(`Archive contains unsafe path traversal entry: "${entry}"`);
    }
    const target = resolve9(absDest, normalized);
    if (target !== absDest && !target.startsWith(absDest + sep6)) {
      throw new Error(`Archive entry escapes staging directory: "${entry}"`);
    }
  }
}
function assertExtractedTreeContained(rootDir) {
  const realRoot = realpathSync6(rootDir);
  const walk = (dir) => {
    for (const entry of readdirSync5(dir, { withFileTypes: true })) {
      const full = join9(dir, entry.name);
      const lst = lstatSync(full);
      if (lst.isSymbolicLink()) {
        const realTarget = realpathSync6(full);
        if (realTarget !== realRoot && !realTarget.startsWith(realRoot + sep6)) {
          throw new Error(`Extracted symlink escapes staging directory: "${relative5(rootDir, full)}"`);
        }
        continue;
      }
      if (lst.isDirectory()) {
        walk(full);
      }
    }
  };
  walk(rootDir);
}
function extractArchiveSafely(archivePath, destDir) {
  const absArchive = resolve9(archivePath);
  if (!existsSync10(absArchive)) {
    throw new Error(`Archive file not found: ${absArchive}`);
  }
  const lower = absArchive.toLowerCase();
  mkdirSync7(destDir, { recursive: true });
  if (lower.endsWith(".zip")) {
    const listRes = spawnSync4("/usr/bin/unzip", ["-Z1", absArchive], {
      encoding: "utf8",
      timeout: 2e4
    });
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect zip archive: ${(listRes.stderr || listRes.stdout || "").trim()}`);
    }
    const entries = (listRes.stdout || "").split("\n").filter(Boolean);
    validateArchiveEntries(entries, destDir);
    const extractRes = spawnSync4("/usr/bin/unzip", ["-q", "-o", absArchive, "-d", destDir], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract zip archive: ${(extractRes.stderr || extractRes.stdout || "").trim()}`);
    }
  } else if (lower.endsWith(".tar.gz") || lower.endsWith(".tgz") || lower.endsWith(".tar")) {
    const flag = lower.endsWith(".tar") ? "-tf" : "-tzf";
    const listRes = spawnSync4("/usr/bin/tar", [flag, absArchive], {
      encoding: "utf8",
      timeout: 2e4
    });
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect tar archive: ${(listRes.stderr || listRes.stdout || "").trim()}`);
    }
    const entries = (listRes.stdout || "").split("\n").filter(Boolean);
    validateArchiveEntries(entries, destDir);
    const xFlag = lower.endsWith(".tar") ? "-xf" : "-xzf";
    const extractRes = spawnSync4("/usr/bin/tar", [xFlag, absArchive, "-C", destDir], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract tar archive: ${(extractRes.stderr || extractRes.stdout || "").trim()}`);
    }
  } else {
    throw new Error(`Unsupported archive format "${extname4(absArchive)}". Expected .zip, .tar.gz, or .tgz.`);
  }
  assertExtractedTreeContained(destDir);
}
function slugifyCandidateId(input) {
  const ascii = String(input || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  if (ascii.length >= 2 && isValidAppId(ascii)) return ascii;
  return `app-${Date.now().toString(36)}`;
}
function readCandidateIcon(dir, iconRel) {
  const absDir = resolve9(dir);
  const trySvg = (rel) => {
    if (!rel.toLowerCase().endsWith(".svg")) return void 0;
    const p = resolve9(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep6)) return void 0;
    if (!existsSync10(p)) return void 0;
    try {
      const st = statSync9(p);
      if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES3) return void 0;
      const content = readFileSync9(p, "utf8");
      if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
      return content;
    } catch {
      return void 0;
    }
  };
  const tryRaster = (rel) => {
    const lower = rel.toLowerCase();
    const mime = lower.endsWith(".png") ? "image/png" : lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "image/jpeg" : lower.endsWith(".webp") ? "image/webp" : null;
    if (!mime) return void 0;
    const p = resolve9(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep6)) return void 0;
    if (!existsSync10(p)) return void 0;
    try {
      const st = statSync9(p);
      if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_BYTES2) return void 0;
      return `data:${mime};base64,${readFileSync9(p).toString("base64")}`;
    } catch {
      return void 0;
    }
  };
  if (iconRel) {
    const svg = trySvg(iconRel);
    if (svg) return { iconSvg: svg };
    const raster = tryRaster(iconRel);
    if (raster) return { iconDataUrl: raster };
  }
  const fbSvg = trySvg("icon.svg");
  if (fbSvg) return { iconSvg: fbSvg };
  const fbPng = tryRaster("icon.png");
  if (fbPng) return { iconDataUrl: fbPng };
  return {};
}
function parseCandidateManifest(dir, sourceBase, index, registry, subpath) {
  const manifestPath = join9(dir, "app.json");
  if (!existsSync10(manifestPath)) return null;
  try {
    const raw = JSON.parse(readFileSync9(manifestPath, "utf8"));
    if (!raw || typeof raw !== "object") return null;
    const id = typeof raw.id === "string" && isValidAppId(raw.id.trim()) ? raw.id.trim() : slugifyCandidateId(raw.name || basename6(dir));
    const settings = normalizeAppSettingsSchema(raw.settings);
    const packageName = typeof raw.packageName === "string" && raw.packageName.trim() ? raw.packageName.trim() : void 0;
    const settingsEntry = typeof raw.settingsEntry === "string" && raw.settingsEntry.trim() ? raw.settingsEntry.trim() : void 0;
    const manifest = {
      schemaVersion: 2,
      id,
      name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : id,
      description: typeof raw.description === "string" ? raw.description : "",
      version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "0.1.0",
      icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
      ...packageName ? { packageName } : {},
      displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" || raw.displayMode === "floating" ? raw.displayMode : void 0,
      hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
      category: typeof raw.category === "string" ? raw.category : void 0,
      highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
      runtime: raw.runtime ?? {
        type: "native-shell",
        entry: "ui/index.html",
        window: { width: 980, height: 680, showOnLaunch: true }
      },
      capabilities: normalizeCapabilities(raw.capabilities),
      permissions: {
        cuaPolicy: raw.permissions?.cuaPolicy ?? "ask"
      },
      ...normalizeProvidesConfig(raw.provides) ? { provides: normalizeProvidesConfig(raw.provides) } : {},
      ...settings ? { settings } : {},
      ...settingsEntry ? { settingsEntry } : {}
    };
    const hasMainView = deriveHasMainView(manifest);
    const suggestedDisplayMode = resolveDisplayMode(manifest, false);
    const { iconSvg, iconDataUrl } = readCandidateIcon(dir, manifest.icon);
    const source = {
      ...sourceBase,
      subpath: subpath || sourceBase.subpath,
      version: manifest.version
    };
    const alreadyInstalled = Boolean(registry.readManifest(manifest.id));
    return {
      dir,
      subpath,
      manifest,
      preview: {
        index,
        id: manifest.id,
        name: manifest.name,
        description: manifest.description,
        version: manifest.version,
        icon: manifest.icon,
        iconSvg,
        iconDataUrl,
        capabilities: normalizeCapabilities(manifest.capabilities),
        hasMainView,
        suggestedDisplayMode,
        source,
        subpath,
        alreadyInstalled
      }
    };
  } catch {
    return null;
  }
}
function discoverCandidates(rootDir, sourceBase, registry, requestedSubpath) {
  const absRoot = resolve9(rootDir);
  let scanRoot = absRoot;
  if (requestedSubpath) {
    const cleanSub = requestedSubpath.replace(/^\/+|\/+$/g, "");
    const candidate = resolve9(absRoot, cleanSub);
    if (candidate !== absRoot && !candidate.startsWith(absRoot + sep6)) {
      throw new Error(`Invalid subpath "${requestedSubpath}"`);
    }
    if (!existsSync10(candidate) || !statSync9(candidate).isDirectory()) {
      throw new Error(`Subpath "${requestedSubpath}" not found inside source.`);
    }
    scanRoot = candidate;
  }
  const direct = parseCandidateManifest(scanRoot, sourceBase, 0, registry, requestedSubpath);
  if (direct) return [direct];
  const childDirs = readdirSync5(scanRoot, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules" && d.name !== "__MACOSX").map((d) => d.name).sort();
  const found = [];
  for (const child of childDirs) {
    const childPath = join9(scanRoot, child);
    const sub = requestedSubpath ? `${requestedSubpath}/${child}` : child;
    const parsed = parseCandidateManifest(childPath, sourceBase, found.length, registry, sub);
    if (parsed) {
      found.push(parsed);
    }
  }
  if (found.length > 0) return found;
  if (childDirs.length === 1) {
    const wrapperDir = join9(scanRoot, childDirs[0]);
    const grandChildren = readdirSync5(wrapperDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules" && d.name !== "__MACOSX").map((d) => d.name).sort();
    for (const gc of grandChildren) {
      const gcPath = join9(wrapperDir, gc);
      const parsed = parseCandidateManifest(gcPath, sourceBase, found.length, registry, gc);
      if (parsed) found.push(parsed);
    }
  }
  return found;
}
var AppInstaller = class {
  registry;
  stagings = /* @__PURE__ */ new Map();
  constructor(registry) {
    this.registry = registry;
  }
  cleanupExpired() {
    const now = Date.now();
    for (const [id, rec] of this.stagings.entries()) {
      if (now - rec.createdAt > STAGING_TTL_MS) {
        this.cancelStaging(id);
      }
    }
  }
  dispose() {
    for (const id of [...this.stagings.keys()]) {
      this.cancelStaging(id);
    }
  }
  cancelStaging(stagingId) {
    const rec = this.stagings.get(stagingId);
    if (!rec) return false;
    this.stagings.delete(stagingId);
    if (rec.ownsTempDir && existsSync10(rec.tempDir)) {
      try {
        rmSync6(rec.tempDir, { recursive: true, force: true });
      } catch {
      }
    }
    return true;
  }
  async inspectInstallSource(params) {
    this.cleanupExpired();
    const sourceType = params.sourceType;
    const location = String(params.location || "").trim();
    if (!location) {
      throw new Error("Install source location is required.");
    }
    const stagingId = randomUUID2();
    let tempDir = "";
    let ownsTempDir = true;
    let scanDir = "";
    let sourceBase;
    let effectiveSubpath = params.subpath?.trim() || void 0;
    try {
      if (sourceType === "local") {
        const abs = resolve9(location);
        if (!existsSync10(abs) || !statSync9(abs).isDirectory()) {
          throw new Error(`Local directory not found: ${abs}`);
        }
        tempDir = abs;
        ownsTempDir = false;
        scanDir = abs;
        sourceBase = {
          kind: "local",
          location: abs,
          subpath: effectiveSubpath
        };
      } else if (sourceType === "archive") {
        const absArchive = resolve9(location);
        tempDir = mkdtempSync2(join9(tmpdir2(), "dsh-install-archive-"));
        extractArchiveSafely(absArchive, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "archive",
          location: absArchive,
          subpath: effectiveSubpath
        };
      } else if (sourceType === "github") {
        const parsed = parseGitHubLocation(location, params.ref, params.subpath);
        effectiveSubpath = parsed.subpath;
        tempDir = mkdtempSync2(join9(tmpdir2(), "dsh-install-gh-"));
        await this.fetchGitHubToDir(parsed, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "github",
          location: parsed.canonicalLocation,
          ref: parsed.ref,
          subpath: parsed.subpath
        };
      } else if (sourceType === "npm") {
        const parsed = parseNpmSpec(location, params.ref);
        tempDir = mkdtempSync2(join9(tmpdir2(), "dsh-install-npm-"));
        await this.fetchNpmToDir(parsed, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "npm",
          location: parsed.packageName,
          ref: parsed.version,
          subpath: effectiveSubpath
        };
      } else {
        throw new Error(`Unsupported install sourceType: "${String(sourceType)}"`);
      }
      const candidates = discoverCandidates(scanDir, sourceBase, this.registry, effectiveSubpath);
      if (candidates.length === 0) {
        throw new Error("No valid DSH App manifest (app.json) found in the specified source.");
      }
      this.stagings.set(stagingId, {
        stagingId,
        tempDir,
        ownsTempDir,
        createdAt: Date.now(),
        candidates
      });
      return {
        stagingId,
        candidates: candidates.map((c) => c.preview)
      };
    } catch (err) {
      if (ownsTempDir && tempDir && existsSync10(tempDir)) {
        try {
          rmSync6(tempDir, { recursive: true, force: true });
        } catch {
        }
      }
      throw err;
    }
  }
  async fetchGitHubToDir(parsed, destDir) {
    const repoDir = join9(destDir, "repo");
    const gitArgs = ["clone", "--depth", "1"];
    if (parsed.ref) {
      gitArgs.push("--branch", parsed.ref);
    }
    gitArgs.push(parsed.repoUrl, repoDir);
    const cloned = spawnSync4("git", gitArgs, {
      encoding: "utf8",
      timeout: 6e4,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }
    });
    if (cloned.status === 0 && existsSync10(repoDir)) {
      return;
    }
    const refPart = parsed.ref || "HEAD";
    const tarballUrl = `https://codeload.github.com/${parsed.owner}/${parsed.repo}/tar.gz/${encodeURIComponent(refPart)}`;
    const resp = await fetch(tarballUrl, { redirect: "follow" });
    if (!resp.ok) {
      const gitErr = (cloned.stderr || cloned.stdout || "").trim();
      throw new Error(`Failed to fetch GitHub repo ${parsed.canonicalLocation}: HTTP ${resp.status}${gitErr ? ` (${gitErr})` : ""}`);
    }
    const tgzPath = join9(destDir, "source.tar.gz");
    const ab = await resp.arrayBuffer();
    writeFileSync6(tgzPath, Buffer.from(ab));
    extractArchiveSafely(tgzPath, repoDir);
    rmSync6(tgzPath, { force: true });
  }
  async fetchNpmToDir(parsed, destDir) {
    const packDir = join9(destDir, "pack");
    const extractDir = join9(destDir, "extract");
    mkdirSync7(packDir, { recursive: true });
    mkdirSync7(extractDir, { recursive: true });
    const packed = spawnSync4("npm", ["pack", parsed.spec, "--pack-destination", packDir, "--silent"], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (packed.status === 0) {
      const tgzName = readdirSync5(packDir).find((f) => f.endsWith(".tgz"));
      if (tgzName) {
        extractArchiveSafely(join9(packDir, tgzName), extractDir);
        rmSync6(packDir, { recursive: true, force: true });
        return;
      }
    }
    const encodedPkg = parsed.packageName.replace("/", "%2f");
    const metaResp = await fetch(`https://registry.npmjs.org/${encodedPkg}`);
    if (!metaResp.ok) {
      throw new Error(`npm package "${parsed.spec}" not found (HTTP ${metaResp.status}).`);
    }
    const meta = await metaResp.json();
    const resolvedVer = (parsed.version && meta.versions?.[parsed.version] ? parsed.version : void 0) ?? (parsed.version ? meta["dist-tags"]?.[parsed.version] : void 0) ?? meta["dist-tags"]?.latest;
    const tarballUrl = resolvedVer ? meta.versions?.[resolvedVer]?.dist?.tarball : void 0;
    if (!tarballUrl) {
      throw new Error(`Could not resolve npm tarball for "${parsed.spec}".`);
    }
    const tarResp = await fetch(tarballUrl);
    if (!tarResp.ok) {
      throw new Error(`Failed to download npm tarball (HTTP ${tarResp.status}).`);
    }
    const tgzPath = join9(packDir, "pkg.tgz");
    writeFileSync6(tgzPath, Buffer.from(await tarResp.arrayBuffer()));
    extractArchiveSafely(tgzPath, extractDir);
    rmSync6(packDir, { recursive: true, force: true });
  }
  confirmInstallApp(params, options) {
    const rec = this.stagings.get(params.stagingId);
    if (!rec) {
      throw new Error(`Install staging "${params.stagingId}" not found or expired.`);
    }
    const idx = typeof params.candidateIndex === "number" ? params.candidateIndex : 0;
    const candidate = rec.candidates[idx];
    if (!candidate) {
      throw new Error(`Candidate index ${idx} not found in staging "${params.stagingId}".`);
    }
    const desiredId = params.appId?.trim() || candidate.manifest.id;
    if (!isValidAppId(desiredId)) {
      throw new Error(`Invalid appId: "${desiredId}"`);
    }
    const existing = this.registry.readManifest(desiredId);
    if (existing && !params.overwrite) {
      throw new Error(`App "${desiredId}" is already installed. Set overwrite: true to replace it.`);
    }
    const appDir = this.registry.getAppDir(desiredId);
    this.registry.ensureDataDirs();
    if (existsSync10(appDir) && params.overwrite) {
      const preserveDirs = /* @__PURE__ */ new Set(["vault", "library", "data", ".dsh-feedback"]);
      for (const entry of readdirSync5(appDir, { withFileTypes: true })) {
        if (preserveDirs.has(entry.name)) continue;
        rmSync6(join9(appDir, entry.name), { recursive: true, force: true });
      }
    } else {
      mkdirSync7(appDir, { recursive: true });
    }
    cpSync3(candidate.dir, appDir, {
      recursive: true,
      force: true,
      preserveTimestamps: true,
      filter: (src) => {
        const rel = relative5(candidate.dir, src);
        if (!rel) return true;
        const first = rel.split(sep6)[0];
        return first !== ".git" && first !== "node_modules";
      }
    });
    syncSdkFiles(this.registry.pluginRoot, [join9(appDir, "sdk")]);
    const distDir = join9(appDir, "ui", "dist");
    const prebuiltJsFiles = existsSync10(distDir) ? readdirSync5(distDir).filter((f) => f.endsWith(".js")) : [];
    const hasPrebuiltDist = prebuiltJsFiles.length > 0;
    if (hasPrebuiltDist) {
      const nowDate = /* @__PURE__ */ new Date();
      for (const f of prebuiltJsFiles) {
        try {
          utimesSync2(join9(distDir, f), nowDate, nowDate);
        } catch {
        }
      }
    }
    const pkgJsonPath = join9(appDir, "package.json");
    if (existsSync10(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(readFileSync9(pkgJsonPath, "utf8"));
        const hasRuntimeDeps = pkg.dependencies && Object.keys(pkg.dependencies).length > 0;
        const needsDevDepsForBuild = !hasPrebuiltDist && existsSync10(join9(appDir, "scripts", "build.mjs")) && pkg.devDependencies && Object.keys(pkg.devDependencies).length > 0;
        if ((hasRuntimeDeps || needsDevDepsForBuild) && !existsSync10(join9(appDir, "node_modules"))) {
          spawnSync4("npm", ["install", "--no-audit", "--no-fund"], {
            cwd: appDir,
            encoding: "utf8",
            timeout: 12e4
          });
        }
      } catch {
      }
    }
    if (!hasPrebuiltDist) {
      runAppBuildIfPresent(appDir, { pluginRoot: this.registry.pluginRoot });
    }
    const hasMainView = deriveHasMainView(candidate.manifest);
    const displayMode = hasMainView ? params.displayMode : "app";
    const finalName = params.name?.trim() ? params.name.trim().slice(0, 64) : candidate.manifest.name;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const manifest = {
      ...candidate.manifest,
      id: desiredId,
      name: finalName,
      displayMode,
      hasMainView,
      source: {
        ...candidate.preview.source,
        version: candidate.manifest.version,
        installedAt: existing?.source?.installedAt ?? now,
        updatedAt: now
      },
      permissions: {
        cuaPolicy: existing?.permissions?.cuaPolicy ?? candidate.manifest.permissions?.cuaPolicy ?? "ask"
      },
      createdAt: existing?.createdAt ?? now,
      updatedAt: now
    };
    const saved = this.registry.writeManifest(desiredId, manifest);
    this.registry.registerDefaultHotkeysForApp(saved);
    const token = this.registry.getOrCreateToken(desiredId);
    const bundlePath = getBundlePath(saved.name, saved.id, this.registry.applicationsDir);
    if (displayMode === "app" || displayMode === "both") {
      if (existsSync10(bundlePath)) {
        try {
          quitRunningApp(saved.id, bundlePath);
        } catch {
        }
      }
      packageApp(appDir, saved, token, {
        applicationsDir: this.registry.applicationsDir,
        dataDir: this.registry.dataDir,
        pluginRoot: this.registry.pluginRoot,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign
      });
    } else if (existsSync10(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath);
      } catch {
      }
      uninstallBundle(bundlePath, this.registry.applicationsDir);
    }
    this.cancelStaging(params.stagingId);
    return { appId: desiredId, appDir, manifest: saved };
  }
  async checkAppUpdate(appId) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const currentVersion = manifest.version || "0.1.0";
    const source = manifest.source;
    if (!source || source.kind === "created" || source.kind === "archive") {
      return {
        hasUpdate: false,
        currentVersion,
        reason: "This app does not have an upstream update source."
      };
    }
    if (source.kind === "builtin") {
      const builtinId = source.builtinId || manifest.id;
      const builtin = readBuiltinAppManifest(this.registry.pluginRoot, builtinId);
      if (!builtin) {
        return { hasUpdate: false, currentVersion, reason: "Built-in app template not found." };
      }
      const latestVersion = builtin.manifest.version;
      const semverCmp = compareSemver(latestVersion, currentVersion);
      const missingBundledMeta = Boolean(
        semverCmp >= 0 && (builtin.manifest.settings && builtin.manifest.settings.length > 0 && !(manifest.settings && manifest.settings.length > 0) || builtin.manifest.packageName && !manifest.packageName)
      );
      return {
        hasUpdate: semverCmp > 0 || missingBundledMeta,
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "local") {
      if (!source.location || !existsSync10(source.location)) {
        return { hasUpdate: false, currentVersion, reason: "Local source directory no longer exists." };
      }
      const sourceDir = source.subpath ? join9(source.location, source.subpath) : source.location;
      const manifestPath = join9(sourceDir, "app.json");
      if (!existsSync10(manifestPath)) {
        return { hasUpdate: false, currentVersion, reason: "Source app.json not found." };
      }
      const raw = JSON.parse(readFileSync9(manifestPath, "utf8"));
      const latestVersion = raw.version || currentVersion;
      return {
        hasUpdate: compareSemver(latestVersion, currentVersion) > 0,
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "npm" && source.location) {
      const encoded = source.location.replace("/", "%2f");
      const resp = await fetch(`https://registry.npmjs.org/${encoded}/latest`);
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `npm registry returned HTTP ${resp.status}` };
      }
      const data = await resp.json();
      const latestVersion = data.version;
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "github" && source.location) {
      const parsed = parseGitHubLocation(source.location, source.ref, source.subpath);
      const branch = parsed.ref || "HEAD";
      const manifestRel = parsed.subpath ? `${parsed.subpath}/app.json` : "app.json";
      const rawUrl = `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${encodeURIComponent(branch)}/${manifestRel}`;
      const resp = await fetch(rawUrl);
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `Could not read remote app.json (HTTP ${resp.status})` };
      }
      const data = await resp.json();
      const latestVersion = data.version;
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion
      };
    }
    return { hasUpdate: false, currentVersion };
  }
  async updateInstalledApp(appId, options) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const source = manifest.source;
    if (!source) {
      throw new Error(`App "${appId}" has no recorded install source to update from.`);
    }
    if (source.kind === "builtin") {
      return installBuiltinApp(this.registry, source.builtinId || manifest.id, {
        targetAppId: appId,
        overwrite: true,
        preserveDisplayMode: true,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign
      });
    }
    if (source.kind === "github" || source.kind === "npm" || source.kind === "local") {
      if (!source.location) {
        throw new Error(`App "${appId}" is missing source.location.`);
      }
      const preview = await this.inspectInstallSource({
        sourceType: source.kind,
        location: source.location,
        ref: source.ref,
        subpath: source.subpath
      });
      const matchIdx = preview.candidates.findIndex((c) => c.id === appId);
      const candidateIndex = matchIdx >= 0 ? matchIdx : 0;
      const currentDisplayMode = resolveDisplayMode(
        manifest,
        existsSync10(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir))
      );
      return this.confirmInstallApp(
        {
          stagingId: preview.stagingId,
          candidateIndex,
          appId,
          name: manifest.name,
          displayMode: currentDisplayMode,
          overwrite: true
        },
        options
      );
    }
    throw new Error(`Cannot auto-update app with source kind "${source.kind}".`);
  }
};
async function pickLocalInstallPathMacOS(kind) {
  if (process.platform !== "darwin") return null;
  const script = kind === "directory" ? 'try\nset p to choose folder with prompt "\u9009\u62E9\u76EE\u5F55"\nreturn POSIX path of p\non error number -128\nreturn ""\nend try' : kind === "file" ? 'try\nset p to choose file with prompt "\u9009\u62E9\u6587\u4EF6"\nreturn POSIX path of p\non error number -128\nreturn ""\nend try' : 'try\nset p to choose file with prompt "\u9009\u62E9 APP \u538B\u7F29\u5305 (.zip / .tar.gz / .tgz)" of type {"zip", "gz", "tgz", "tar", "public.zip-archive", "org.gnu.gnu-zip-archive"}\nreturn POSIX path of p\non error number -128\nreturn ""\nend try';
  const { stdout } = await execFileAsync2("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const trimmed = stdout.trim().replace(/\/+$/, "");
  return trimmed || null;
}

// src/host/permissions.ts
import { randomUUID as randomUUID3 } from "node:crypto";
var PermissionManager = class {
  pending = /* @__PURE__ */ new Map();
  approvalTimeoutMs;
  registry;
  externalPrompter;
  changeListeners = /* @__PURE__ */ new Set();
  requestListeners = /* @__PURE__ */ new Set();
  constructor(registry, options) {
    this.registry = registry;
    this.approvalTimeoutMs = options?.approvalTimeoutMs ?? 6e4;
    this.externalPrompter = options?.externalPrompter;
  }
  onChange(listener) {
    this.changeListeners.add(listener);
    return () => {
      this.changeListeners.delete(listener);
    };
  }
  onApprovalRequested(listener) {
    this.requestListeners.add(listener);
    return () => {
      this.requestListeners.delete(listener);
    };
  }
  emitChanged() {
    const snapshot = this.listPendingApprovals();
    for (const listener of [...this.changeListeners]) {
      try {
        listener(snapshot);
      } catch {
      }
    }
  }
  emitRequested(request) {
    for (const listener of [...this.requestListeners]) {
      try {
        listener(request);
      } catch {
      }
    }
  }
  listPendingApprovals() {
    return Array.from(this.pending.values()).map((entry) => entry.request);
  }
  async authorize(params) {
    const manifest = this.registry.readManifest(params.appId);
    if (!manifest) {
      return {
        allowed: false,
        status: 404,
        error: `Unknown app "${params.appId}"`
      };
    }
    const caps = normalizeCapabilities(manifest.capabilities);
    if (!caps[params.capability]) {
      return {
        allowed: false,
        status: 403,
        error: `Capability "${params.capability}" is disabled in app.json for "${manifest.name}" (${manifest.id}). Enable it in App Center \u2192 App Detail \u2192 Capabilities.`
      };
    }
    if (!HIGH_RISK_CAPABILITIES.includes(params.capability)) {
      return { allowed: true, status: 200 };
    }
    const policy = manifest.permissions?.cuaPolicy ?? "ask";
    if (policy === "allow_always") {
      return { allowed: true, status: 200 };
    }
    if (policy === "deny") {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by policy for "${manifest.name}".`
      };
    }
    const defaultPolicy = this.registry.getDefaultCuaPolicy?.() ?? "ask";
    if (defaultPolicy === "deny") {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by App Center default policy. Change it in App Center \u2192 Settings.`
      };
    }
    const approvalId = randomUUID3();
    const now = Date.now();
    const request = {
      approvalId,
      appId: manifest.id,
      appName: manifest.name,
      capability: params.capability,
      action: params.action,
      summary: params.summary,
      details: params.details,
      createdAt: now,
      expiresAt: now + this.approvalTimeoutMs
    };
    const decision = await new Promise((resolve14) => {
      const entry = {
        request,
        timer: setTimeout(() => {
          const cur = this.pending.get(approvalId);
          this.pending.delete(approvalId);
          try {
            cur?.cancelExternalPrompt?.();
          } catch {
          }
          this.emitChanged();
          resolve14("timeout");
        }, this.approvalTimeoutMs),
        resolve: resolve14
      };
      if (typeof entry.timer.unref === "function") entry.timer.unref();
      this.pending.set(approvalId, entry);
      this.emitRequested(request);
      this.emitChanged();
      if (this.externalPrompter) {
        try {
          const cancelFn = this.externalPrompter(request, (chosen) => {
            this.resolveApproval(approvalId, chosen);
          });
          if (typeof cancelFn === "function") {
            entry.cancelExternalPrompt = cancelFn;
          }
        } catch {
        }
      }
    });
    if (decision === "allow_once") {
      return { allowed: true, status: 200 };
    }
    if (decision === "allow_always") {
      try {
        this.registry.setCuaPolicy(manifest.id, "allow_always");
      } catch {
      }
      return { allowed: true, status: 200 };
    }
    if (decision === "timeout") {
      return {
        allowed: false,
        status: 408,
        error: `Approval timed out for high-risk capability "${params.capability}" on "${manifest.name}". Please approve in App Center and retry.`
      };
    }
    return {
      allowed: false,
      status: 403,
      error: `User denied high-risk capability "${params.capability}" request for "${manifest.name}".`
    };
  }
  resolveApproval(approvalId, decision) {
    const entry = this.pending.get(approvalId);
    if (!entry) return false;
    clearTimeout(entry.timer);
    this.pending.delete(approvalId);
    try {
      entry.cancelExternalPrompt?.();
    } catch {
    }
    this.emitChanged();
    entry.resolve(decision);
    return true;
  }
  dispose() {
    for (const [id, entry] of this.pending.entries()) {
      clearTimeout(entry.timer);
      this.pending.delete(id);
      try {
        entry.cancelExternalPrompt?.();
      } catch {
      }
      entry.resolve("deny");
    }
  }
};

// src/host/services.ts
import { execFile as execFile3 } from "node:child_process";
import { randomUUID as randomUUID4 } from "node:crypto";
import { existsSync as existsSync13, mkdirSync as mkdirSync9, readdirSync as readdirSync7, realpathSync as realpathSync8, writeFileSync as writeFileSync8 } from "node:fs";
import { join as join12, resolve as resolve11, sep as sep8 } from "node:path";
import { promisify as promisify3 } from "node:util";
import { Service } from "@deepseek-ai/cordis";
import {
  Remote,
  RemoteError as RemoteError3,
  TypertRemoteService
} from "@deepseek-ai/dsh-typert-protocol";

// src/host/diagnostics.ts
import { accessSync, constants as fsConstants, existsSync as existsSync11, readFileSync as readFileSync10 } from "node:fs";
import { join as join10 } from "node:path";

// src/host/voice-setup.ts
var REMOTE_STT_PROVIDER_ID = "deepseek-asr";
var REMOTE_TTS_PROVIDER_ID = "deepseek-tts";
async function getVoiceStatus(ctx) {
  let sttAvailable = false;
  let sttProvider = null;
  let ttsAvailable = false;
  let ttsProvider = null;
  const speechController = getHostService(ctx, "speechController");
  const speechToText = getHostService(ctx, "speechToText");
  if (speechController || speechToText) {
    try {
      const snapshot = speechController?.catalog ? await speechController.catalog() : speechToText?.snapshot?.();
      if (snapshot && typeof snapshot === "object") {
        const providers = listProviderIds(snapshot);
        sttAvailable = providers.length > 0 || Boolean(speechController);
        const selection = snapshot.selection && typeof snapshot.selection === "object" ? snapshot.selection : void 0;
        if (typeof selection?.providerId === "string" && selection.providerId) {
          sttProvider = selection.providerId;
        } else if (typeof snapshot.defaultProvider === "string" && snapshot.defaultProvider) {
          sttProvider = snapshot.defaultProvider;
        } else if (providers.length > 0) {
          sttProvider = providers[0];
        }
      } else {
        sttAvailable = Boolean(speechController);
      }
    } catch {
      sttAvailable = false;
    }
  }
  const textToSpeech = getHostService(ctx, "textToSpeech");
  if (textToSpeech) {
    try {
      const snapshot = textToSpeech.snapshot?.();
      if (snapshot && typeof snapshot === "object") {
        const providers = listProviderIds(snapshot);
        ttsAvailable = providers.length > 0 || Boolean(textToSpeech);
        if (typeof snapshot.selected === "string" && snapshot.selected) {
          ttsProvider = snapshot.selected;
        } else if (typeof snapshot.defaultProvider === "string" && snapshot.defaultProvider) {
          ttsProvider = snapshot.defaultProvider;
        } else if (providers.length > 0) {
          ttsProvider = providers[0];
        }
      } else {
        ttsAvailable = true;
      }
    } catch {
      ttsAvailable = false;
    }
  }
  return {
    sttAvailable,
    sttProvider,
    sttIsRemote: sttProvider === REMOTE_STT_PROVIDER_ID,
    ttsAvailable,
    ttsProvider,
    ttsIsRemote: ttsProvider === REMOTE_TTS_PROVIDER_ID
  };
}
function listProviderIds(snapshot) {
  if (!snapshot || !Array.isArray(snapshot.providers)) return [];
  const ids = [];
  for (const item of snapshot.providers) {
    if (item && typeof item === "object") {
      const rec = item;
      if (typeof rec.id === "string" && rec.id) ids.push(rec.id);
    }
  }
  return ids;
}
async function ensureRemoteStt(ctx) {
  const speechController = getHostService(ctx, "speechController");
  const speechToText = getHostService(ctx, "speechToText");
  if (!speechController && !speechToText) {
    return { status: "missing" };
  }
  try {
    const snapshot = speechController?.catalog ? await speechController.catalog() : speechToText?.snapshot?.();
    if (!snapshot || typeof snapshot !== "object") {
      return { status: "provider-unavailable" };
    }
    const providers = listProviderIds(snapshot);
    if (!providers.includes(REMOTE_STT_PROVIDER_ID)) {
      return { status: "provider-unavailable" };
    }
    const selection = snapshot.selection && typeof snapshot.selection === "object" ? snapshot.selection : void 0;
    const explicitMode = selection?.mode === "explicit";
    const selectedProvider = typeof selection?.providerId === "string" ? selection.providerId : typeof snapshot.defaultProvider === "string" ? snapshot.defaultProvider : void 0;
    if (selectedProvider === REMOTE_STT_PROVIDER_ID && (selection === void 0 || explicitMode)) {
      return { status: "already-remote" };
    }
    if (typeof speechController?.configure === "function") {
      await speechController.configure({ providerId: REMOTE_STT_PROVIDER_ID });
      return { status: "configured" };
    }
    if (typeof speechToText?.configure === "function") {
      await speechToText.configure({ providerId: REMOTE_STT_PROVIDER_ID });
      return { status: "configured" };
    }
    return { status: "provider-unavailable" };
  } catch (err) {
    return {
      status: "error",
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function ensureRemoteTts(ctx) {
  const textToSpeech = getHostService(ctx, "textToSpeech");
  if (!textToSpeech) {
    return { status: "missing" };
  }
  try {
    const snapshot = textToSpeech.snapshot?.();
    if (!snapshot || typeof snapshot !== "object") {
      return { status: "provider-unavailable" };
    }
    const providers = listProviderIds(snapshot);
    if (!providers.includes(REMOTE_TTS_PROVIDER_ID)) {
      return { status: "provider-unavailable" };
    }
    const selected = typeof snapshot.selected === "string" ? snapshot.selected : typeof snapshot.defaultProvider === "string" ? snapshot.defaultProvider : void 0;
    if (selected === REMOTE_TTS_PROVIDER_ID) {
      return { status: "already-remote" };
    }
    const settings = getHostService(ctx, "settings");
    const entryId = typeof textToSpeech.entryId === "string" && textToSpeech.entryId ? textToSpeech.entryId : "text-to-speech";
    if (typeof settings?.update === "function") {
      await settings.update(entryId, { defaultProvider: REMOTE_TTS_PROVIDER_ID });
      return { status: "configured" };
    }
    if (typeof textToSpeech.configure === "function") {
      await textToSpeech.configure({ defaultProvider: REMOTE_TTS_PROVIDER_ID });
      return { status: "configured" };
    }
    return { status: "provider-unavailable" };
  } catch (err) {
    return {
      status: "error",
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function ensureRemoteVoiceCapabilities(ctx) {
  const [sttRes, ttsRes] = await Promise.all([ensureRemoteStt(ctx), ensureRemoteTts(ctx)]);
  const voice = await getVoiceStatus(ctx);
  const errors = [];
  if (sttRes.error) errors.push(`STT: ${sttRes.error}`);
  if (ttsRes.error) errors.push(`TTS: ${ttsRes.error}`);
  return {
    stt: sttRes.status,
    tts: ttsRes.status,
    voice,
    errors
  };
}
function bindRemoteVoiceSetup(ctx) {
  if (typeof ctx.inject === "function") {
    ctx.inject(["speechController"], (sttCtx) => {
      void ensureRemoteStt(sttCtx).catch(() => {
      });
    });
    ctx.inject(["textToSpeech"], (ttsCtx) => {
      void ensureRemoteTts(ttsCtx).catch(() => {
      });
    });
  } else {
    void ensureRemoteVoiceCapabilities(ctx).catch(() => {
    });
  }
}

// src/host/diagnostics.ts
async function runDiagnostics(deps) {
  const { ctx, registry, bridge } = deps;
  const checks = [];
  const bridgeStatus = bridge.getStatus();
  const runtimeFile = join10(registry.dataDir, "runtime.json");
  let runtimeMatches = false;
  if (bridgeStatus?.running && existsSync11(runtimeFile)) {
    try {
      const parsed = JSON.parse(readFileSync10(runtimeFile, "utf8"));
      runtimeMatches = parsed.httpUrl === bridgeStatus.httpUrl;
    } catch {
      runtimeMatches = false;
    }
  }
  checks.push({
    id: "bridge",
    title: "\u5E95\u5EA7\u8FDE\u63A5\u5F15\u64CE",
    status: bridgeStatus?.running && runtimeMatches ? "ok" : "error",
    summary: bridgeStatus?.running && runtimeMatches ? "\u672C\u5730\u5E95\u5EA7\u8FD0\u884C\u6B63\u5E38\uFF0C\u72EC\u7ACB APP \u53EF\u81EA\u52A8\u76F4\u8FDE" : "\u5E95\u5EA7\u6865\u63A5\u672A\u5C31\u7EEA\u6216\u8FD0\u884C\u6001\u6587\u4EF6\u4E0D\u4E00\u81F4",
    detail: bridgeStatus?.httpUrl ? `${bridgeStatus.httpUrl} \xB7 ${runtimeFile}` : runtimeFile,
    fixable: true
  });
  const voice = await getVoiceStatus(ctx);
  checks.push({
    id: "voice-stt",
    title: "\u8BED\u97F3\u8F93\u5165 (STT)",
    status: voice.sttAvailable ? "ok" : "warn",
    summary: voice.sttAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${voice.sttProvider || "deepseek-asr"}\uFF09` : "\u5C1A\u672A\u542F\u7528\u8FDC\u7A0B\u8BED\u97F3\u8BC6\u522B\u670D\u52A1",
    fixable: !voice.sttAvailable || !voice.sttIsRemote
  });
  checks.push({
    id: "voice-tts",
    title: "\u8BED\u97F3\u6717\u8BFB (TTS)",
    status: voice.ttsAvailable ? "ok" : "warn",
    summary: voice.ttsAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${voice.ttsProvider || "deepseek-tts"}\uFF09` : "\u5C1A\u672A\u542F\u7528\u8FDC\u7A0B\u8BED\u97F3\u6717\u8BFB\u670D\u52A1",
    fixable: !voice.ttsAvailable || !voice.ttsIsRemote
  });
  const computerUse = getHostService(ctx, "computerUse");
  const cuaAccess = getHostService(ctx, "cuaAccess");
  const cuaAvailable = Boolean(cuaAccess || computerUse?.providerName);
  checks.push({
    id: "cua",
    title: "\u684C\u9762\u64CD\u4F5C\u80FD\u529B (CUA)",
    status: cuaAvailable ? "ok" : "warn",
    summary: cuaAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${computerUse?.providerName ?? "cuaAccess"}\uFF09` : "\u5F53\u524D DSH \u4F1A\u8BDD\u672A\u5F00\u542F CUA \u63D0\u4F9B\u65B9\uFF08\u4EC5\u5F71\u54CD\u9700\u8981\u81EA\u52A8\u64CD\u4F5C\u684C\u9762\u7684\u5E94\u7528\uFF09",
    fixable: false
  });
  const shellBin = deps.shellBinaryPath ?? join10(registry.pluginRoot, "native", "bin", "dsh-app-shell");
  let shellOk = false;
  try {
    accessSync(shellBin, fsConstants.X_OK);
    shellOk = true;
  } catch {
    shellOk = false;
  }
  checks.push({
    id: "native-shell",
    title: "macOS \u539F\u751F\u5916\u58F3",
    status: shellOk ? "ok" : "error",
    summary: shellOk ? "\u539F\u751F\u5916\u58F3\u53EF\u6267\u884C\u6587\u4EF6\u5B8C\u597D" : "\u672A\u627E\u5230\u53EF\u6267\u884C\u7684\u539F\u751F\u5916\u58F3\u4E8C\u8FDB\u5236\uFF08\u8BF7\u8FD0\u884C native/build.sh\uFF09",
    detail: shellBin,
    fixable: false
  });
  const quickEditFiles = [
    join10(registry.pluginRoot, "build-panel.js"),
    join10(registry.pluginRoot, "sdk", "dsh-quick-edit.js"),
    join10(registry.pluginRoot, "sdk", "dsh-ui.js")
  ];
  const missingQuickEdit = quickEditFiles.filter((p) => !existsSync11(p));
  checks.push({
    id: "quick-edit-artifacts",
    title: "\u5708\u9009\u901F\u6539\u4E0E\u72EC\u7ACB\u6784\u5EFA\u6D6E\u7A97\u4EA7\u7269",
    status: missingQuickEdit.length === 0 ? "ok" : "error",
    summary: missingQuickEdit.length === 0 ? "build-panel.js \u4E0E Quick-Edit/UI SDK \u4EA7\u7269\u5B8C\u597D" : `\u7F3A\u5C11 ${missingQuickEdit.length} \u4E2A\u6784\u5EFA\u4EA7\u7269\uFF08\u8BF7\u8FD0\u884C npm run build\uFF09`,
    detail: missingQuickEdit.length > 0 ? missingQuickEdit.join(", ") : void 0,
    fixable: false
  });
  const appIds = registry.listAppIds();
  const missingBundles = [];
  for (const id of appIds) {
    const manifest = registry.readManifest(id);
    if (!manifest) continue;
    const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
    if (!existsSync11(bundlePath)) {
      missingBundles.push(manifest.name || id);
    }
  }
  checks.push({
    id: "apps-integrity",
    title: "\u72EC\u7ACB\u5E94\u7528\u4E0E\u51ED\u636E\u5B8C\u6574\u6027",
    status: missingBundles.length === 0 ? "ok" : "warn",
    summary: appIds.length === 0 ? "\u6682\u65E0\u5DF2\u521B\u5EFA\u7684\u72EC\u7ACB\u5E94\u7528" : missingBundles.length === 0 ? `\u5168\u90E8 ${appIds.length} \u4E2A\u5E94\u7528\u5305\u4E0E\u51ED\u636E\u5B8C\u6574` : `${missingBundles.length} \u4E2A\u5E94\u7528\u5C1A\u672A\u5B89\u88C5\u5230 ~/Applications\uFF08${missingBundles.slice(0, 3).join("\u3001")}\uFF09`,
    fixable: missingBundles.length > 0 && shellOk
  });
  const hasError = checks.some((c) => c.status === "error");
  const hasWarn = checks.some((c) => c.status === "warn");
  return {
    checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
    overall: hasError ? "error" : hasWarn ? "warn" : "ok",
    checks,
    bridgeUrl: bridgeStatus?.httpUrl
  };
}
async function autoFixDiagnostics(deps, checkIds) {
  const { ctx, registry, bridge } = deps;
  const wanted = checkIds && checkIds.length > 0 ? new Set(checkIds) : null;
  const shouldFix = (id) => !wanted || wanted.has(id);
  const fixed = [];
  if (shouldFix("bridge")) {
    try {
      const status = bridge.getStatus();
      const runtimeFile = join10(registry.dataDir, "runtime.json");
      const needsRestart = !status?.running || !existsSync11(runtimeFile);
      if (needsRestart) {
        await bridge.stop();
        await bridge.start();
        fixed.push("bridge");
      }
    } catch {
    }
  }
  if (shouldFix("voice-stt") || shouldFix("voice-tts")) {
    try {
      await ensureRemoteVoiceCapabilities(ctx);
      fixed.push("voice");
    } catch {
    }
  }
  if (shouldFix("apps-integrity")) {
    const appIds = registry.listAppIds();
    let repairedAny = false;
    for (const id of appIds) {
      const manifest = registry.readManifest(id);
      if (!manifest) continue;
      const token = registry.getOrCreateToken(id);
      const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
      if (!existsSync11(bundlePath)) {
        try {
          packageApp(registry.getAppDir(id), manifest, token, {
            applicationsDir: registry.applicationsDir,
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath
          });
          repairedAny = true;
        } catch {
        }
      }
    }
    if (repairedAny) fixed.push("apps-integrity");
  }
  const report = await runDiagnostics(deps);
  return { fixed, report };
}

// src/host/plugin-sync.ts
import { spawnSync as spawnSync5 } from "node:child_process";
import {
  cpSync as cpSync4,
  existsSync as existsSync12,
  mkdirSync as mkdirSync8,
  mkdtempSync as mkdtempSync3,
  readdirSync as readdirSync6,
  readFileSync as readFileSync11,
  realpathSync as realpathSync7,
  rmSync as rmSync7,
  utimesSync as utimesSync3,
  writeFileSync as writeFileSync7
} from "node:fs";
import { tmpdir as tmpdir3 } from "node:os";
import { join as join11, relative as relative6, resolve as resolve10, sep as sep7 } from "node:path";
var UPSTREAM_META_FILENAME = ".app-center-upstream.json";
var PRESERVE_RUNTIME_ENTRIES = /* @__PURE__ */ new Set([
  "data",
  "vault",
  "library",
  ".dsh-feedback",
  ".git",
  "node_modules",
  UPSTREAM_META_FILENAME
]);
var REQUIRED_GITIGNORE_ENTRIES = [
  "data/",
  "vault/",
  "library/",
  "node_modules/",
  "ui/dist/",
  ".dsh-feedback/",
  "prototypes/",
  UPSTREAM_META_FILENAME,
  ".DS_Store",
  "*.log"
];
var IGNORED_DIFF_PREFIXES = [
  "data/",
  "vault/",
  "library/",
  ".dsh-feedback/",
  "node_modules/",
  "ui/dist/",
  "prototypes/"
];
var IGNORED_DIFF_EXACT = /* @__PURE__ */ new Set([
  UPSTREAM_META_FILENAME,
  ".DS_Store"
]);
var MAX_DIFF_CHARS = 2e4;
function runGit(cwd, args, timeoutMs = 15e3) {
  const res = spawnSync5("git", args, {
    cwd,
    encoding: "utf8",
    timeout: timeoutMs,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: "0"
    }
  });
  return {
    ok: res.status === 0,
    status: res.status,
    stdout: (res.stdout || "").trim(),
    stderr: (res.stderr || "").trim()
  };
}
function ensureAppGitignore(appDir) {
  const gitignorePath = join11(appDir, ".gitignore");
  const existingLines = existsSync12(gitignorePath) ? readFileSync11(gitignorePath, "utf8").split(/\r?\n/) : [];
  const existingSet = new Set(existingLines.map((l) => l.trim()).filter(Boolean));
  const missing = REQUIRED_GITIGNORE_ENTRIES.filter((entry) => !existingSet.has(entry));
  if (missing.length === 0 && existsSync12(gitignorePath)) return;
  const nextLines = [...existingLines.filter((l, i, arr) => i < arr.length - 1 || l.trim() !== ""), ...missing];
  writeFileSync7(gitignorePath, nextLines.join("\n") + "\n", "utf8");
}
function ensureAppGitRepo(appDir) {
  mkdirSync8(appDir, { recursive: true });
  if (!existsSync12(join11(appDir, ".git"))) {
    const initMain = runGit(appDir, ["init", "-b", "main"]);
    if (!initMain.ok) {
      const initFallback = runGit(appDir, ["init"]);
      if (!initFallback.ok) return false;
    }
  }
  const hasName = runGit(appDir, ["config", "--get", "user.name"]);
  if (!hasName.ok || !hasName.stdout) {
    runGit(appDir, ["config", "user.name", "DSH App Center"]);
  }
  const hasEmail = runGit(appDir, ["config", "--get", "user.email"]);
  if (!hasEmail.ok || !hasEmail.stdout) {
    runGit(appDir, ["config", "user.email", "app-center@local"]);
  }
  return true;
}
function commitWorkingTree(appDir, message, allowEmpty = false) {
  runGit(appDir, ["add", "-A"]);
  const args = ["commit", "-m", message];
  if (allowEmpty) args.push("--allow-empty");
  const commitRes = runGit(appDir, args);
  if (!commitRes.ok) {
    const head2 = runGit(appDir, ["rev-parse", "HEAD"]);
    if (head2.ok && head2.stdout) return head2.stdout;
    throw new Error(`git commit failed in ${appDir}: ${commitRes.stderr || commitRes.stdout}`);
  }
  const head = runGit(appDir, ["rev-parse", "HEAD"]);
  if (!head.ok || !head.stdout) {
    throw new Error(`git rev-parse HEAD failed in ${appDir}`);
  }
  return head.stdout;
}
function tagUpstreamRef(appDir, version, commitSha) {
  const safeVersion = String(version || "0.0.0").replace(/[^A-Za-z0-9._+-]/g, "-");
  runGit(appDir, ["tag", "-f", `upstream/${safeVersion}`, commitSha]);
}
function readUpstreamMeta(appDir) {
  const metaPath = join11(appDir, UPSTREAM_META_FILENAME);
  if (!existsSync12(metaPath)) return null;
  try {
    const raw = JSON.parse(readFileSync11(metaPath, "utf8"));
    if (!raw || typeof raw.packageName !== "string" || typeof raw.appId !== "string" || typeof raw.upstreamVersion !== "string" || typeof raw.upstreamDir !== "string" || typeof raw.baselineCommit !== "string") {
      return null;
    }
    return {
      packageName: raw.packageName,
      appId: raw.appId,
      upstreamVersion: raw.upstreamVersion,
      upstreamDir: raw.upstreamDir,
      baselineCommit: raw.baselineCommit,
      syncedAt: typeof raw.syncedAt === "string" ? raw.syncedAt : (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch {
    return null;
  }
}
function writeUpstreamMeta(appDir, meta) {
  writeFileSync7(
    join11(appDir, UPSTREAM_META_FILENAME),
    JSON.stringify(meta, null, 2) + "\n",
    "utf8"
  );
}
function isIgnoredDiffPath(filePath) {
  const norm = filePath.replace(/\\/g, "/").replace(/^\.\//, "");
  if (!norm) return true;
  if (IGNORED_DIFF_EXACT.has(norm)) return true;
  if (norm.endsWith(".log") || norm.endsWith("/.DS_Store")) return true;
  for (const prefix of IGNORED_DIFF_PREFIXES) {
    if (norm === prefix.slice(0, -1) || norm.startsWith(prefix)) return true;
  }
  return false;
}
function detectWorkingCopyModifications(appDir, baselineCommit) {
  if (!existsSync12(join11(appDir, ".git"))) {
    return { dirty: true, changedFiles: ["<no-git-repo>"] };
  }
  const verify = runGit(appDir, ["rev-parse", "--verify", `${baselineCommit}^{commit}`]);
  if (!verify.ok) {
    return { dirty: true, changedFiles: ["<missing-baseline-commit>"] };
  }
  const changed = /* @__PURE__ */ new Set();
  const addLines = (out) => {
    for (const raw of out.split(/\r?\n/)) {
      const p = raw.trim();
      if (!p || isIgnoredDiffPath(p)) continue;
      changed.add(p);
    }
  };
  const wtDiff = runGit(appDir, ["diff", "--name-only", baselineCommit]);
  if (wtDiff.ok) addLines(wtDiff.stdout);
  const cachedDiff = runGit(appDir, ["diff", "--cached", "--name-only", baselineCommit]);
  if (cachedDiff.ok) addLines(cachedDiff.stdout);
  const untracked = runGit(appDir, ["ls-files", "--others", "--exclude-standard"]);
  if (untracked.ok) addLines(untracked.stdout);
  const changedFiles = [...changed].sort();
  return { dirty: changedFiles.length > 0, changedFiles };
}
function readUpstreamManifestRaw(upstreamDir, fallbackId, fallbackVersion) {
  const manifestPath = join11(upstreamDir, "app.json");
  if (!existsSync12(manifestPath)) {
    throw new Error(`Upstream app directory "${upstreamDir}" is missing app.json.`);
  }
  const raw = JSON.parse(readFileSync11(manifestPath, "utf8"));
  if (!raw || typeof raw !== "object") {
    throw new Error(`Invalid app.json in "${upstreamDir}".`);
  }
  const id = typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : fallbackId;
  const settings = normalizeAppSettingsSchema(raw.settings);
  const packageName = typeof raw.packageName === "string" && raw.packageName.trim() ? raw.packageName.trim() : void 0;
  const settingsEntry = typeof raw.settingsEntry === "string" && raw.settingsEntry.trim() ? raw.settingsEntry.trim() : void 0;
  return {
    schemaVersion: 2,
    id,
    name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : id,
    description: typeof raw.description === "string" ? raw.description : "",
    version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : fallbackVersion,
    icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
    ...packageName ? { packageName } : {},
    displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" || raw.displayMode === "floating" ? raw.displayMode : void 0,
    hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
    category: typeof raw.category === "string" ? raw.category : void 0,
    highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
    runtime: raw.runtime ?? {
      type: "native-shell",
      entry: "ui/index.html",
      window: { width: 1120, height: 740, showOnLaunch: true }
    },
    capabilities: normalizeCapabilities(raw.capabilities),
    permissions: {
      cuaPolicy: raw.permissions?.cuaPolicy ?? "ask"
    },
    ...normalizeProvidesConfig(raw.provides) ? { provides: normalizeProvidesConfig(raw.provides) } : {},
    ...settings ? { settings } : {},
    ...settingsEntry ? { settingsEntry } : {}
  };
}
function copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, preserveExistingData) {
  mkdirSync8(appDir, { recursive: true });
  if (preserveExistingData) {
    for (const entry of readdirSync6(appDir, { withFileTypes: true })) {
      if (PRESERVE_RUNTIME_ENTRIES.has(entry.name)) continue;
      rmSync7(join11(appDir, entry.name), { recursive: true, force: true });
    }
  }
  for (const entry of readdirSync6(upstreamDir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === UPSTREAM_META_FILENAME) {
      continue;
    }
    if (preserveExistingData && PRESERVE_RUNTIME_ENTRIES.has(entry.name) && existsSync12(join11(appDir, entry.name))) {
      continue;
    }
    const from = join11(upstreamDir, entry.name);
    const to = join11(appDir, entry.name);
    if (entry.isDirectory()) {
      rmSync7(to, { recursive: true, force: true });
      cpSync4(from, to, {
        recursive: true,
        force: true,
        preserveTimestamps: true,
        filter: (src) => {
          const rel = relative6(from, src);
          if (!rel) return true;
          const parts = rel.split(sep7);
          return !parts.includes("node_modules") && !parts.includes(".git");
        }
      });
    } else {
      cpSync4(from, to, { force: true, preserveTimestamps: true });
    }
  }
}
function finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, options) {
  syncSdkFiles(registry.pluginRoot, [join11(appDir, "sdk")]);
  const distDir = join11(appDir, "ui", "dist");
  const prebuiltJsFiles = existsSync12(distDir) ? readdirSync6(distDir).filter((f) => f.endsWith(".js")) : [];
  if (prebuiltJsFiles.length > 0) {
    const nowDate = /* @__PURE__ */ new Date();
    for (const f of prebuiltJsFiles) {
      try {
        utimesSync3(join11(distDir, f), nowDate, nowDate);
      } catch {
      }
    }
  } else {
    runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  }
  ensureAppGitignore(appDir);
  const existing = options.existingManifest ?? null;
  const hasMainView = deriveHasMainView(upstreamManifest);
  const defaultMode = resolveDisplayMode(upstreamManifest, false);
  let displayMode;
  if (!hasMainView) {
    displayMode = defaultMode === "floating" || options.displayMode === "floating" ? "floating" : "app";
  } else if (options.displayMode) {
    displayMode = options.displayMode;
  } else if (existing?.displayMode) {
    displayMode = existing.displayMode;
  } else {
    displayMode = defaultMode;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const finalManifest = {
    ...upstreamManifest,
    id: appId,
    name: options.name?.trim() || existing?.name || upstreamManifest.name,
    version: options.version,
    packageName: options.packageName,
    displayMode,
    hasMainView,
    source: {
      kind: "npm",
      location: options.packageName,
      version: options.version,
      installedAt: existing?.source?.installedAt ?? existing?.createdAt ?? now,
      updatedAt: now
    },
    permissions: {
      cuaPolicy: existing?.permissions?.cuaPolicy ?? upstreamManifest.permissions?.cuaPolicy ?? "ask"
    },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now
  };
  const saved = registry.writeManifest(appId, finalManifest);
  registry.registerDefaultHotkeysForApp(saved);
  if (displayMode === "app" || displayMode === "both") {
    const token = registry.getOrCreateToken(saved.id);
    const bundlePath = getBundlePath(saved.name, saved.id, registry.applicationsDir);
    if (existsSync12(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath);
      } catch {
      }
    }
    packageApp(appDir, saved, token, {
      applicationsDir: registry.applicationsDir,
      dataDir: registry.dataDir,
      pluginRoot: registry.pluginRoot,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign
    });
  }
  return saved;
}
function syncPluginPackage(registry, options) {
  const appId = String(options.appId || "").trim();
  if (!isValidAppId(appId)) {
    throw new Error(`Invalid appId for syncPluginPackage: "${appId}"`);
  }
  const packageName = String(options.packageName || "").trim() || `dsh-app-${appId}`;
  const upstreamDir = resolve10(options.upstreamDir);
  if (!existsSync12(upstreamDir)) {
    throw new Error(`Upstream directory not found: "${upstreamDir}"`);
  }
  const appDir = registry.getAppDir(appId);
  const existingManifest = registry.readManifest(appId);
  registry.ensureDataDirs();
  const samePath = resolve10(upstreamDir) === resolve10(appDir) || existsSync12(appDir) && realpathSync7(upstreamDir) === realpathSync7(appDir);
  if (samePath) {
    ensureAppGitignore(appDir);
    ensureAppGitRepo(appDir);
    if (existingManifest && !existingManifest.packageName) {
      registry.writeManifest(appId, { ...existingManifest, packageName });
    }
    return {
      status: "up-to-date",
      appId,
      version: existingManifest?.version || options.version || "0.1.0"
    };
  }
  const upstreamManifest = readUpstreamManifestRaw(upstreamDir, appId, options.version);
  const targetVersion = (options.version || upstreamManifest.version || "1.0.0").trim();
  if (!existingManifest) {
    copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, false);
    finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
      packageName,
      version: targetVersion,
      name: options.name,
      displayMode: options.displayMode,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign
    });
    ensureAppGitRepo(appDir);
    const baselineCommit = commitWorkingTree(
      appDir,
      `chore(upstream): initial sync ${packageName}@${targetVersion}`,
      true
    );
    tagUpstreamRef(appDir, targetVersion, baselineCommit);
    writeUpstreamMeta(appDir, {
      packageName,
      appId,
      upstreamVersion: targetVersion,
      upstreamDir,
      baselineCommit,
      syncedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    registry.setPendingUpgrade(appId, null);
    options.emitAppsChanged?.(appId, "plugin-installed");
    return {
      status: "installed",
      appId,
      version: targetVersion,
      baselineCommit
    };
  }
  let meta = readUpstreamMeta(appDir);
  if (!meta) {
    ensureAppGitignore(appDir);
    ensureAppGitRepo(appDir);
    const head = runGit(appDir, ["rev-parse", "HEAD"]);
    const baselineCommit = head.ok && head.stdout ? head.stdout : commitWorkingTree(
      appDir,
      `chore(upstream): establish baseline ${packageName}@${existingManifest.version}`,
      true
    );
    tagUpstreamRef(appDir, existingManifest.version, baselineCommit);
    meta = {
      packageName,
      appId,
      upstreamVersion: existingManifest.version,
      upstreamDir,
      baselineCommit,
      syncedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeUpstreamMeta(appDir, meta);
    if (!existingManifest.packageName) {
      registry.writeManifest(appId, { ...existingManifest, packageName });
    }
  }
  if (compareSemver(targetVersion, meta.upstreamVersion) <= 0) {
    if (meta.upstreamDir !== upstreamDir) {
      writeUpstreamMeta(appDir, { ...meta, upstreamDir });
    }
    const pending = registry.getPendingUpgrade(appId);
    if (pending && compareSemver(pending.toVersion, meta.upstreamVersion) <= 0) {
      registry.setPendingUpgrade(appId, null);
    }
    return {
      status: "up-to-date",
      appId,
      version: meta.upstreamVersion,
      baselineCommit: meta.baselineCommit
    };
  }
  const { dirty, changedFiles } = detectWorkingCopyModifications(appDir, meta.baselineCommit);
  const fromVersion = meta.upstreamVersion;
  if (!dirty) {
    copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, true);
    finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
      packageName,
      version: targetVersion,
      existingManifest,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign
    });
    ensureAppGitRepo(appDir);
    const newBaseline = commitWorkingTree(
      appDir,
      `chore(upstream): fast-forward ${packageName} ${fromVersion} -> ${targetVersion}`,
      true
    );
    tagUpstreamRef(appDir, targetVersion, newBaseline);
    writeUpstreamMeta(appDir, {
      packageName,
      appId,
      upstreamVersion: targetVersion,
      upstreamDir,
      baselineCommit: newBaseline,
      syncedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    registry.setPendingUpgrade(appId, null);
    options.emitAppsChanged?.(appId, "upstream-fast-forward");
    return {
      status: "fast-forwarded",
      appId,
      version: targetVersion,
      fromVersion,
      toVersion: targetVersion,
      baselineCommit: newBaseline
    };
  }
  const existingPending = registry.getPendingUpgrade(appId);
  const preserveDismissed = existingPending?.dismissed === true && existingPending.toVersion === targetVersion;
  const pendingUpgrade = {
    fromVersion,
    toVersion: targetVersion,
    packageName,
    upstreamDir,
    baselineCommit: meta.baselineCommit,
    detectedAt: (/* @__PURE__ */ new Date()).toISOString(),
    changedFiles,
    ...preserveDismissed ? { dismissed: true } : {}
  };
  registry.setPendingUpgrade(appId, pendingUpgrade);
  options.emitAppsChanged?.(appId, "pending-upgrade");
  return {
    status: "pending-upgrade",
    appId,
    version: fromVersion,
    fromVersion,
    toVersion: targetVersion,
    baselineCommit: meta.baselineCommit,
    pendingUpgrade
  };
}
function resetAppToUpstream(registry, appId, options) {
  const existingManifest = registry.readManifest(appId);
  if (!existingManifest) {
    throw new Error(`App not found: "${appId}"`);
  }
  const appDir = registry.getAppDir(appId);
  const pending = registry.getPendingUpgrade(appId);
  const meta = readUpstreamMeta(appDir);
  const upstreamDir = pending?.upstreamDir ?? meta?.upstreamDir;
  if (!upstreamDir || !existsSync12(upstreamDir)) {
    throw new Error(`No upstream package source found for app "${appId}".`);
  }
  if (resolve10(upstreamDir) === resolve10(appDir) || existsSync12(appDir) && realpathSync7(upstreamDir) === realpathSync7(appDir)) {
    throw new Error(`Upstream source for "${appId}" points to the working copy itself; cannot reset.`);
  }
  const packageName = pending?.packageName ?? meta?.packageName ?? existingManifest.packageName ?? `dsh-app-${appId}`;
  const upstreamManifest = readUpstreamManifestRaw(upstreamDir, appId, pending?.toVersion ?? existingManifest.version);
  const targetVersion = (pending?.toVersion || upstreamManifest.version || existingManifest.version).trim();
  ensureAppGitignore(appDir);
  ensureAppGitRepo(appDir);
  const branchRes = runGit(appDir, ["rev-parse", "--abbrev-ref", "HEAD"]);
  const originalBranch = branchRes.ok && branchRes.stdout && branchRes.stdout !== "HEAD" ? branchRes.stdout : "main";
  const ts = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
  const backupBranch = `backup/before-upgrade-${ts}`;
  const hasHead = runGit(appDir, ["rev-parse", "--verify", "HEAD"]);
  if (!hasHead.ok) {
    commitWorkingTree(appDir, "chore: initial snapshot before backup", true);
  }
  let createdBackupBranch;
  const checkoutBackup = runGit(appDir, ["checkout", "-b", backupBranch]);
  if (checkoutBackup.ok) {
    commitWorkingTree(
      appDir,
      `backup: preserve local customizations before resetting to ${packageName}@${targetVersion}`,
      true
    );
    createdBackupBranch = backupBranch;
    const backRes = runGit(appDir, ["checkout", originalBranch]);
    if (!backRes.ok) {
      runGit(appDir, ["checkout", "-B", originalBranch]);
    }
  }
  copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, true);
  finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
    packageName,
    version: targetVersion,
    existingManifest,
    shellBinaryPath: options?.shellBinaryPath,
    skipCodesign: options?.skipCodesign
  });
  const newBaseline = commitWorkingTree(
    appDir,
    `chore(upstream): reset ${packageName} to ${targetVersion}`,
    true
  );
  tagUpstreamRef(appDir, targetVersion, newBaseline);
  writeUpstreamMeta(appDir, {
    packageName,
    appId,
    upstreamVersion: targetVersion,
    upstreamDir,
    baselineCommit: newBaseline,
    syncedAt: (/* @__PURE__ */ new Date()).toISOString()
  });
  registry.setPendingUpgrade(appId, null);
  options?.emitAppsChanged?.(appId, "reset-to-upstream");
  return {
    appId,
    ...createdBackupBranch ? { backupBranch: createdBackupBranch } : {},
    version: targetVersion,
    baselineCommit: newBaseline
  };
}
function truncateDiff(text, maxChars = MAX_DIFF_CHARS) {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)}

... [diff truncated at ${maxChars} chars] ...`;
}
function computeUpstreamDiff(appDir, baselineCommit, upstreamDir) {
  let tempBaseDir = "";
  try {
    tempBaseDir = mkdtempSync3(join11(tmpdir3(), "dsh-upstream-base-"));
    const tarOut = spawnSync5("git", ["archive", baselineCommit], {
      cwd: appDir,
      maxBuffer: 50 * 1024 * 1024,
      timeout: 15e3
    });
    if (tarOut.status !== 0 || !tarOut.stdout || tarOut.stdout.length === 0) {
      return { summary: "(unable to archive baseline commit)", diff: "" };
    }
    const extract = spawnSync5("tar", ["-xf", "-", "-C", tempBaseDir], {
      input: tarOut.stdout,
      timeout: 15e3
    });
    if (extract.status !== 0) {
      return { summary: "(unable to extract baseline commit)", diff: "" };
    }
    for (const skip of ["sdk", "ui/dist", "node_modules", "data", "vault", "library", ".gitignore"]) {
      rmSync7(join11(tempBaseDir, skip), { recursive: true, force: true });
    }
    const tempUpstreamCopy = mkdtempSync3(join11(tmpdir3(), "dsh-upstream-new-"));
    try {
      cpSync4(upstreamDir, tempUpstreamCopy, {
        recursive: true,
        force: true,
        filter: (src) => {
          const rel = relative6(upstreamDir, src);
          if (!rel) return true;
          const norm = rel.replace(/\\/g, "/");
          return !norm.startsWith(".git") && !norm.startsWith("node_modules") && !norm.startsWith("sdk") && !norm.startsWith("ui/dist") && !norm.startsWith("data") && norm !== ".gitignore";
        }
      });
      const statRes = spawnSync5(
        "git",
        ["diff", "--no-index", "--stat", "--", tempBaseDir, tempUpstreamCopy],
        { encoding: "utf8", timeout: 15e3 }
      );
      const diffRes = spawnSync5(
        "git",
        ["diff", "--no-index", "--unified=3", "--", tempBaseDir, tempUpstreamCopy],
        { encoding: "utf8", timeout: 15e3, maxBuffer: 10 * 1024 * 1024 }
      );
      const cleanPaths = (s) => s.replaceAll(tempBaseDir, "a").replaceAll(tempUpstreamCopy, "b").trim();
      return {
        summary: cleanPaths(statRes.stdout || ""),
        diff: truncateDiff(cleanPaths(diffRes.stdout || ""))
      };
    } finally {
      rmSync7(tempUpstreamCopy, { recursive: true, force: true });
    }
  } catch (err) {
    return {
      summary: `(diff unavailable: ${err instanceof Error ? err.message : String(err)})`,
      diff: ""
    };
  } finally {
    if (tempBaseDir) {
      rmSync7(tempBaseDir, { recursive: true, force: true });
    }
  }
}
function buildThreeWayUpgradePrompt(registry, appId, pending) {
  const appDir = registry.getAppDir(appId);
  const manifest = registry.readManifest(appId);
  const appName = manifest?.name ?? appId;
  const userStat = runGit(appDir, ["diff", "--stat", pending.baselineCommit]);
  const userDiffRaw = runGit(appDir, ["diff", "--unified=3", pending.baselineCommit]);
  const userDiff = truncateDiff(userDiffRaw.stdout || "(no tracked diff)");
  const upstream = computeUpstreamDiff(appDir, pending.baselineCommit, pending.upstreamDir);
  const lines = [
    `\u8BF7\u5E2E\u6211\u628A\u5E94\u7528\u300C${appName}\u300D(${appId}) \u4ECE\u5B98\u65B9\u7248\u672C v${pending.fromVersion} \u5E73\u6ED1\u5347\u7EA7\u5230 v${pending.toVersion}\uFF0C\u540C\u65F6\u5B8C\u6574\u4FDD\u7559\u6211\u4E4B\u524D\u7684\u81EA\u5B9A\u4E49\u4FEE\u6539\u4E0E\u672C\u5730\u6570\u636E\u3002`,
    "",
    "## \u5347\u7EA7\u80CC\u666F\u4E0E\u8DEF\u5F84",
    `- \u5F53\u524D\u5DE5\u4F5C\u526F\u672C\u76EE\u5F55\uFF1A\`${appDir}\``,
    `- \u65B0\u7248\u5B98\u65B9\u6E90\u7801\u76EE\u5F55\uFF08\u53EA\u8BFB\u53C2\u8003\uFF09\uFF1A\`${pending.upstreamDir}\``,
    `- \u4E0A\u4E00\u6B21\u540C\u6B65\u57FA\u7EBF Commit\uFF1A\`${pending.baselineCommit}\``,
    `- \u7528\u6237\u6539\u52A8\u6587\u4EF6\u5217\u8868\uFF1A${pending.changedFiles.length > 0 ? pending.changedFiles.map((f) => `\`${f}\``).join(", ") : "(\u89C1\u4E0B\u65B9 diff)"}`,
    "",
    "## \u4E09\u65B9\u5408\u5E76\u539F\u5219\uFF08\u5FC5\u987B\u4E25\u683C\u9075\u5B88\uFF09",
    "1. **\u7EDD\u4E0D\u5220\u9664\u6216\u8986\u76D6 `data/`\u3001`vault/`\u3001`library/` \u7B49\u7528\u6237\u8FD0\u884C\u65F6\u6570\u636E\u76EE\u5F55\u3002**",
    "2. **\u4FDD\u7559\u7528\u6237\u7684\u81EA\u5B9A\u4E49\u529F\u80FD\u3001UI \u8C03\u6574\u4E0E\u8BBE\u7F6E\u9879**\uFF0C\u540C\u65F6\u5C06\u5B98\u65B9\u65B0\u7248\u672C\u7684\u529F\u80FD\u6539\u8FDB\u3001Bug \u4FEE\u590D\u3001\u65B0\u589E `app.json` \u5B57\u6BB5\uFF08\u5982 `settings`\u3001`provides.actions`\uFF09\u548C\u7248\u672C\u53F7 `version` \u5408\u5E76\u8FDB\u6765\u3002",
    "3. \u82E5\u7528\u6237\u4FEE\u6539\u4E0E\u5B98\u65B9\u66F4\u65B0\u5728\u540C\u4E00\u4EE3\u7801\u5904\u51B2\u7A81\uFF0C\u4F18\u5148\u4FDD\u7559\u7528\u6237\u610F\u56FE\u5E76\u878D\u5408\u5B98\u65B9\u4FEE\u590D\uFF1B\u5982\u9047\u65E0\u6CD5\u81EA\u52A8\u5224\u65AD\u7684\u4EA7\u54C1\u53D6\u820D\uFF0C\u7B80\u660E\u8BE2\u95EE\u7528\u6237\u3002",
    "4. \u5408\u5E76\u5B8C\u6210\u540E\uFF1A",
    "   - \u786E\u8BA4 `app.json` \u4E2D `version` \u5DF2\u66F4\u65B0\u4E3A `" + pending.toVersion + "`\uFF1B",
    "   - \u82E5\u5B58\u5728 `scripts/build.mjs`\uFF0C\u8FD0\u884C\u6784\u5EFA\u4E0E\u7C7B\u578B\u68C0\u67E5\u786E\u8BA4\u65E0\u62A5\u9519\uFF1B",
    `   - \u5728\u5DE5\u4F5C\u526F\u672C\u4E2D\u63D0\u4EA4 Git \u8BB0\u5F55\uFF0C\u521B\u5EFA/\u66F4\u65B0 tag \`upstream/${pending.toVersion}\`\uFF0C\u5E76\u5C06\u65B0\u7684 HEAD commit SHA \u4E0E \`"upstreamVersion": "${pending.toVersion}"\` \u5199\u5165 \`${UPSTREAM_META_FILENAME}\`\uFF1B`,
    `   - \u540C\u6B65\u6E05\u7406 \`~/.dsh/app-center/state.json\` \u4E2D \`pendingUpgrades["${appId}"]\`\uFF08\u6216\u5728\u6784\u5EFA\u5B8C\u6210\u540E\u63D0\u793A\u7528\u6237\u5237\u65B0\u786E\u8BA4\uFF09\u3002`,
    "",
    "## 1. \u7528\u6237\u81EA\u5B9A\u4E49\u53D8\u66F4\uFF08baselineCommit -> \u5F53\u524D\u5DE5\u4F5C\u526F\u672C\uFF09",
    ...userStat.stdout ? ["```text", userStat.stdout, "```"] : [],
    "```diff",
    userDiff,
    "```",
    "",
    `## 2. \u5B98\u65B9\u65B0\u7248\u53D8\u66F4\uFF08v${pending.fromVersion} -> v${pending.toVersion}\uFF09`,
    ...upstream.summary ? ["```text", upstream.summary, "```"] : [],
    "```diff",
    upstream.diff || `(\u8BF7\u76F4\u63A5\u5BF9\u6BD4\u9605\u8BFB ${pending.upstreamDir} \u4E2D\u7684\u6587\u4EF6)`,
    "```"
  ];
  return lines.join("\n");
}
function resolveAppPackageName(manifest) {
  const explicit = typeof manifest.packageName === "string" ? manifest.packageName.trim() : "";
  return explicit || `dsh-app-${manifest.id}`;
}
function ensureAppBundleScaffolding(appDir, manifest) {
  const packageName = resolveAppPackageName(manifest);
  mkdirSync8(appDir, { recursive: true });
  const pkgPath = join11(appDir, "package.json");
  let pkg = {};
  if (existsSync12(pkgPath)) {
    try {
      const parsed = JSON.parse(readFileSync11(pkgPath, "utf8"));
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        pkg = parsed;
      }
    } catch {
      pkg = {};
    }
  }
  const existingExports = pkg.exports && typeof pkg.exports === "object" && !Array.isArray(pkg.exports) ? pkg.exports : {};
  const mergedPkg = {
    ...pkg,
    name: typeof pkg.name === "string" && pkg.name.startsWith("dsh-app-") ? pkg.name : packageName,
    version: manifest.version || (typeof pkg.version === "string" ? pkg.version : "0.1.0"),
    type: "module",
    description: manifest.description || (typeof pkg.description === "string" ? pkg.description : manifest.name),
    exports: {
      ".": "./plugin-host.js",
      "./client": "./plugin-client.js",
      "./icon": `./${manifest.icon || "icon.svg"}`,
      "./locale/*.json": "./locale/*.json",
      "./package.json": "./package.json",
      ...existingExports
    },
    dsh: {
      manifestVersion: 1,
      bundle: {
        patch: "./cordis.patch.yml",
        platforms: ["darwin"]
      },
      client: {
        platform: "web",
        immediately: true,
        inject: [
          "@deepseek-ai/dsh-client-ui-slots",
          "@deepseek-ai/dsh-client-locale",
          "@deepseek-ai/dsh-typert-registry"
        ]
      },
      ...pkg.dsh && typeof pkg.dsh === "object" && !Array.isArray(pkg.dsh) ? pkg.dsh : {}
    }
  };
  writeFileSync7(pkgPath, JSON.stringify(mergedPkg, null, 2) + "\n", "utf8");
  const patchPath = join11(appDir, "cordis.patch.yml");
  if (!existsSync12(patchPath)) {
    const patchContent = [
      "- insert:",
      `    - id: app-${manifest.id}`,
      `      name: ${packageName}`,
      ""
    ].join("\n");
    writeFileSync7(patchPath, patchContent, "utf8");
  }
  const hostEntryPath = join11(appDir, "plugin-host.js");
  if (!existsSync12(hostEntryPath)) {
    const hostEntry = [
      "import { defineAppPluginHost } from 'dsh-app-center/app-plugin'",
      "",
      "export default defineAppPluginHost({",
      `  packageName: ${JSON.stringify(packageName)},`,
      `  appId: ${JSON.stringify(manifest.id)},`,
      "  appDir: new URL('.', import.meta.url),",
      `  version: ${JSON.stringify(manifest.version || "0.1.0")},`,
      `  name: ${JSON.stringify(manifest.name)},`,
      "})",
      ""
    ].join("\n");
    writeFileSync7(hostEntryPath, hostEntry, "utf8");
  }
  const clientEntryPath = join11(appDir, "plugin-client.js");
  if (!existsSync12(clientEntryPath)) {
    const clientEntry = [
      "window.__ModuleLoader__.load({",
      `  id: ${JSON.stringify(packageName)},`,
      "  factory() {",
      "    return {",
      "      inject: ['slots', 'locale'],",
      "      apply(ctx) {",
      "        if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') return;",
      "        ctx.inject?.(['appCenterClient'], (acCtx) => {",
      "          const client = acCtx.get?.('appCenterClient') ?? acCtx.appCenterClient;",
      "          if (typeof client?.registerAppPluginBundleConfig === 'function') {",
      "            acCtx.effect(() => client.registerAppPluginBundleConfig({",
      `              packageName: ${JSON.stringify(packageName)},`,
      `              appId: ${JSON.stringify(manifest.id)},`,
      `              title: ${JSON.stringify(manifest.name)},`,
      "            }));",
      "          }",
      "        });",
      "      },",
      "    };",
      "  },",
      "});",
      ""
    ].join("\n");
    writeFileSync7(clientEntryPath, clientEntry, "utf8");
  }
  const localeDir = join11(appDir, "locale");
  mkdirSync8(localeDir, { recursive: true });
  const zhPath = join11(localeDir, "zh.json");
  if (!existsSync12(zhPath)) {
    writeFileSync7(
      zhPath,
      JSON.stringify(
        {
          meta: {
            title: manifest.name,
            description: manifest.description || manifest.name
          }
        },
        null,
        2
      ) + "\n",
      "utf8"
    );
  }
  const enPath = join11(localeDir, "en.json");
  if (!existsSync12(enPath)) {
    writeFileSync7(
      enPath,
      JSON.stringify(
        {
          meta: {
            title: manifest.name,
            description: manifest.description || manifest.name
          }
        },
        null,
        2
      ) + "\n",
      "utf8"
    );
  }
  return { packageName };
}
async function listRegisteredBundleNames(pm) {
  const names = /* @__PURE__ */ new Set();
  const fn = pm.listBundles ?? pm.list;
  if (typeof fn !== "function") return names;
  try {
    const raw = await fn.call(pm);
    const items = Array.isArray(raw) ? raw : raw && typeof raw === "object" && Array.isArray(raw.bundles) ? raw.bundles : raw && typeof raw === "object" && Array.isArray(raw.items) ? raw.items : [];
    for (const item of items) {
      if (typeof item === "string") {
        names.add(item);
      } else if (item && typeof item === "object") {
        const rec = item;
        if (typeof rec.name === "string") names.add(rec.name);
        if (typeof rec.packageName === "string") names.add(rec.packageName);
        if (typeof rec.package === "string") names.add(rec.package);
        if (typeof rec.id === "string") names.add(rec.id);
      }
    }
  } catch {
  }
  return names;
}
async function registerLocalAppBundleWithDsh(ctx, appDir, manifest) {
  const { packageName } = ensureAppBundleScaffolding(appDir, manifest);
  const pm = getHostService(ctx, "pluginManager");
  if (!pm || typeof pm.installBundle !== "function") {
    return { registered: false, packageName, reason: "pluginManager-unavailable" };
  }
  const existing = await listRegisteredBundleNames(pm);
  if (existing.has(packageName)) {
    return { registered: true, packageName, reason: "already-registered" };
  }
  try {
    await pm.installBundle(`link:${resolve10(appDir)}`);
    return { registered: true, packageName };
  } catch (err) {
    console.warn(`[dsh-app-center] pluginManager.installBundle failed for ${packageName}:`, err);
    return {
      registered: false,
      packageName,
      reason: err instanceof Error ? err.message : String(err)
    };
  }
}
async function unregisterAppBundleFromDsh(ctx, packageName) {
  const pkg = typeof packageName === "string" ? packageName.trim() : "";
  if (!pkg) return { removed: false, reason: "no-package-name" };
  const pm = getHostService(ctx, "pluginManager");
  if (!pm || typeof pm.removeBundle !== "function") {
    return { removed: false, reason: "pluginManager-unavailable" };
  }
  try {
    const existing = await listRegisteredBundleNames(pm);
    if (existing.size > 0 && !existing.has(pkg)) {
      return { removed: false, reason: "not-registered" };
    }
    await pm.removeBundle(pkg);
    return { removed: true };
  } catch (err) {
    console.warn(`[dsh-app-center] pluginManager.removeBundle failed for ${pkg}:`, err);
    return {
      removed: false,
      reason: err instanceof Error ? err.message : String(err)
    };
  }
}

// src/host/services.ts
var execFileAsync3 = promisify3(execFile3);
var AppCenterEventHub = class {
  subscribers = /* @__PURE__ */ new Set();
  hasSubscribers() {
    return this.subscribers.size > 0;
  }
  subscriberCount() {
    return this.subscribers.size;
  }
  push(event) {
    for (const sub of [...this.subscribers]) {
      if (sub.closed) continue;
      if (sub.queue.length >= 256) {
        sub.queue.shift();
      }
      sub.queue.push(event);
      if (sub.notify) {
        const wake = sub.notify;
        sub.notify = void 0;
        wake();
      }
    }
  }
  async *subscribe(signal) {
    if (signal?.aborted) return;
    const sub = { queue: [], closed: false };
    this.subscribers.add(sub);
    const onAbort = () => {
      sub.closed = true;
      if (sub.notify) {
        const wake = sub.notify;
        sub.notify = void 0;
        wake();
      }
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    try {
      while (!sub.closed && !signal?.aborted) {
        if (sub.queue.length > 0) {
          const item = sub.queue.shift();
          yield item;
          continue;
        }
        await new Promise((resolve14) => {
          sub.notify = resolve14;
        });
      }
    } finally {
      sub.closed = true;
      this.subscribers.delete(sub);
      signal?.removeEventListener("abort", onAbort);
    }
  }
  dispose() {
    for (const sub of [...this.subscribers]) {
      sub.closed = true;
      if (sub.notify) {
        const wake = sub.notify;
        sub.notify = void 0;
        wake();
      }
    }
    this.subscribers.clear();
  }
};
function assertOwnerRemote(ctx, action) {
  const invocation = ctx.invocation;
  if (invocation && invocation.peer?.principal?.kind !== "owner") {
    throw new RemoteError3(
      "app-center/forbidden",
      `Forbidden: owner principal required for ${action}.`,
      { reason: "owner-required" }
    );
  }
}
function emitCordisEvent(ctx, event, ...args) {
  const emitter = ctx.emit;
  if (typeof emitter === "function") {
    try {
      emitter.call(ctx, event, ...args);
    } catch {
    }
  }
}
function extractTimelineProjection(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const direct = obj.timeline ?? obj.values?.timeline;
  if (direct && typeof direct === "object" && Array.isArray(direct.trees)) {
    return direct;
  }
  if (Array.isArray(obj.trees)) {
    return obj;
  }
  return null;
}
var MAX_QUICK_EDIT_SCREENSHOT_BYTES = 6 * 1024 * 1024;
function saveFeedbackScreenshotDataUrl(appDir, dataUrl) {
  const trimmed = dataUrl.trim();
  const match = /^data:(image\/(?:png|jpeg|jpg));base64,([A-Za-z0-9+/=\s]+)$/i.exec(trimmed);
  if (!match) return null;
  const rawMime = match[1].toLowerCase();
  const mediaType = rawMime === "image/png" ? "image/png" : "image/jpeg";
  const cleanB64 = match[2].replace(/\s+/g, "");
  if (!cleanB64) return null;
  const buffer = Buffer.from(cleanB64, "base64");
  if (buffer.length === 0 || buffer.length > MAX_QUICK_EDIT_SCREENSHOT_BYTES) {
    return null;
  }
  const realAppDir = existsSync13(appDir) ? realpathSync8(appDir) : resolve11(appDir);
  const feedbackDir = resolve11(realAppDir, ".dsh-feedback");
  if (feedbackDir !== realAppDir && !feedbackDir.startsWith(realAppDir + sep8)) {
    return null;
  }
  mkdirSync9(feedbackDir, { recursive: true });
  const ext = mediaType === "image/jpeg" ? "jpg" : "png";
  const filename = `quick-edit-${Date.now()}.${ext}`;
  const targetPath = resolve11(feedbackDir, filename);
  if (!targetPath.startsWith(feedbackDir + sep8)) {
    return null;
  }
  writeFileSync8(targetPath, buffer);
  return { path: targetPath, mediaType, buffer };
}
function sanitizeIterateRegion(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const out = {};
  if (typeof raw.x === "number" && Number.isFinite(raw.x)) out.x = raw.x;
  if (typeof raw.y === "number" && Number.isFinite(raw.y)) out.y = raw.y;
  if (typeof raw.w === "number" && Number.isFinite(raw.w)) out.w = raw.w;
  if (typeof raw.h === "number" && Number.isFinite(raw.h)) out.h = raw.h;
  if (typeof raw.viewportWidth === "number" && Number.isFinite(raw.viewportWidth)) {
    out.viewportWidth = raw.viewportWidth;
  }
  if (typeof raw.viewportHeight === "number" && Number.isFinite(raw.viewportHeight)) {
    out.viewportHeight = raw.viewportHeight;
  }
  return Object.keys(out).length > 0 ? out : void 0;
}
function resolveCreationPresetId(ctx, mode) {
  const desired = presetIdForMode(mode);
  const presets = getHostService(
    ctx,
    "agentPresets"
  );
  if (presets) {
    if (typeof presets.has === "function" && !presets.has(desired)) return "ptc";
    if (typeof presets.get === "function" && !presets.get(desired)) return "ptc";
  }
  return desired;
}
async function runLifecycleHooks(hooks, fn) {
  for (const hook of [...hooks]) {
    try {
      await fn(hook);
    } catch {
    }
  }
}
async function syncHotkeysToHelper(deps, hotkeys, localConflicts = []) {
  if (!deps.helperManager) return localConflicts;
  const synced = await deps.helperManager.syncHotkeys(hotkeys);
  return [...localConflicts, ...synced.conflicts];
}
async function reconcileDiskAppsAndNotify(deps) {
  const reconciled = await deps.capabilities.reconcileDiscoveredApps({ emitEvent: true });
  if (!reconciled.changed) return false;
  const appIdHint = reconciled.addedAppIds[0] ?? reconciled.removedAppIds[0];
  emitCordisEvent(deps.ctx, "app-center/apps-changed", {
    ...appIdHint ? { appId: appIdHint } : {},
    reason: "disk-discovered"
  });
  deps.events.push({
    type: "apps-changed",
    ...appIdHint ? { appId: appIdHint } : {},
    reason: "disk-discovered",
    timestamp: Date.now()
  });
  if (reconciled.hotkeysChanged) {
    deps.events.push({
      type: "hotkeys-changed",
      hotkeys: reconciled.hotkeys,
      conflicts: reconciled.conflicts,
      timestamp: Date.now()
    });
    if (deps.helperManager) {
      const hm = deps.helperManager;
      void hm.getStatus().then((status) => {
        if (status.running) {
          void hm.syncHotkeys(reconciled.hotkeys).catch(() => {
          });
        }
      }).catch(() => {
      });
    }
  }
  return true;
}
var _dismissPendingUpgrade_dec, _resetAppToUpstream_dec, _startUpgradeApp_dec, _updateAppSettings_dec, _getAppSettings_dec, _pickLocalInstallPath_dec, _installBuiltinApp_dec, _listBuiltinApps_dec, _updateInstalledApp_dec, _checkAppUpdate_dec, _cancelInstallStaging_dec, _confirmInstallApp_dec, _inspectInstallSource_dec, _updateCapabilities_dec, _updateAppMeta_dec, _deleteApp_dec, _repackApp_dec, _quitApp_dec, _launchApp_dec, _getApp_dec, _listApps_dec, _a, _init;
var AppCenterAppsService = class extends (_a = TypertRemoteService, _listApps_dec = [Remote], _getApp_dec = [Remote], _launchApp_dec = [Remote], _quitApp_dec = [Remote], _repackApp_dec = [Remote], _deleteApp_dec = [Remote], _updateAppMeta_dec = [Remote], _updateCapabilities_dec = [Remote], _inspectInstallSource_dec = [Remote], _confirmInstallApp_dec = [Remote], _cancelInstallStaging_dec = [Remote], _checkAppUpdate_dec = [Remote], _updateInstalledApp_dec = [Remote], _listBuiltinApps_dec = [Remote], _installBuiltinApp_dec = [Remote], _pickLocalInstallPath_dec = [Remote], _getAppSettings_dec = [Remote], _updateAppSettings_dec = [Remote], _startUpgradeApp_dec = [Remote], _resetAppToUpstream_dec = [Remote], _dismissPendingUpgrade_dec = [Remote], _a) {
  constructor(ctx, deps) {
    super(ctx, "appCenterApps", { namespace: "appCenterApps" });
    __runInitializers(_init, 5, this);
    __publicField(this, "deps");
    this.deps = deps;
  }
  bridgeHttpUrl() {
    return this.deps.bridge.getStatus()?.httpUrl;
  }
  emitAppsChanged(appId, reason) {
    emitCordisEvent(this.deps.ctx, "app-center/apps-changed", { appId, reason });
    this.deps.events.push({
      type: "apps-changed",
      ...appId ? { appId } : {},
      ...reason ? { reason } : {},
      timestamp: Date.now()
    });
  }
  async listApps(_signal) {
    await reconcileDiskAppsAndNotify(this.deps);
    const apps = await this.deps.registry.listAppSummaries(this.deps.ctx, this.bridgeHttpUrl());
    return { apps };
  }
  async getApp(request, _signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl());
    if (!detail) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    return detail;
  }
  async launchApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/launchApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    let bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir);
    const bundleInstalled = existsSync13(bundlePath);
    const displayMode = resolveDisplayMode(manifest, bundleInstalled);
    if (displayMode === "floating") {
      await this.deps.bridge.openAppFloating(appId);
      return { bundlePath, launched: true, mode: "floating" };
    }
    if (displayMode === "sidebar" && !bundleInstalled) {
      return { bundlePath, launched: false, mode: "sidebar" };
    }
    if (!bundleInstalled) {
      const appDir = this.deps.registry.getAppDir(appId);
      const token = this.deps.registry.getOrCreateToken(appId);
      const packed = packageApp(appDir, manifest, token, {
        applicationsDir: this.deps.registry.applicationsDir,
        dataDir: this.deps.registry.dataDir,
        pluginRoot: this.deps.registry.pluginRoot,
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign
      });
      bundlePath = packed.bundlePath;
    }
    const result = (this.deps.launchBundle ?? launchBundle)(bundlePath);
    emitCordisEvent(this.deps.ctx, "app-center/app-launched", {
      appId,
      bundlePath: result.bundlePath,
      mode: displayMode
    });
    await runLifecycleHooks(
      this.deps.lifecycleHooks,
      (h) => h.afterLaunch?.({ appId, bundlePath: result.bundlePath })
    );
    return { ...result, mode: displayMode };
  }
  async quitApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/quitApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir);
    const quitFn = this.deps.quitRunningApp ?? quitRunningApp;
    const res = quitFn(manifest.id, bundlePath);
    return {
      quitAttempted: Boolean(res?.quitAttempted ?? true),
      signaledPids: Array.isArray(res?.signaledPids) ? res.signaledPids : []
    };
  }
  async repackApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/repackApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const relaunch = request?.relaunch === true;
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const appDir = this.deps.registry.getAppDir(appId);
    const token = this.deps.registry.getOrCreateToken(appId);
    const existingBundlePath = getBundlePath(
      manifest.name,
      manifest.id,
      this.deps.registry.applicationsDir
    );
    if (relaunch) {
      const quitFn = this.deps.quitRunningApp ?? quitRunningApp;
      try {
        quitFn(manifest.id, existingBundlePath);
      } catch {
      }
    }
    const packed = packageApp(appDir, manifest, token, {
      applicationsDir: this.deps.registry.applicationsDir,
      dataDir: this.deps.registry.dataDir,
      pluginRoot: this.deps.registry.pluginRoot,
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign
    });
    let relaunched = false;
    if (relaunch) {
      const launchFn = this.deps.launchBundle ?? launchBundle;
      launchFn(packed.bundlePath);
      relaunched = true;
    }
    await this.deps.capabilities.syncApp(appId);
    this.emitAppsChanged(appId, "repack");
    return {
      bundlePath: packed.bundlePath,
      signed: packed.signed,
      ...relaunch ? { relaunched } : {}
    };
  }
  async deleteApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/deleteApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const removeFiles = request?.removeFiles === true;
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir);
    if (existsSync13(bundlePath)) {
      uninstallBundle(bundlePath, this.deps.registry.applicationsDir);
    }
    await this.deps.capabilities.unregisterApp(appId);
    if (manifest.source?.kind === "npm" && manifest.packageName) {
      await unregisterAppBundleFromDsh(this.deps.ctx, manifest.packageName);
    }
    this.deps.registry.deleteAppRecord(appId, { removeFiles });
    const hotkeys = this.deps.registry.listHotkeys();
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys);
    this.deps.events.push({
      type: "hotkeys-changed",
      hotkeys,
      conflicts,
      timestamp: Date.now()
    });
    this.emitAppsChanged(appId, "delete");
    await runLifecycleHooks(
      this.deps.lifecycleHooks,
      (h) => h.afterDelete?.({ appId, removeFiles })
    );
    return { deleted: true };
  }
  async updateAppMeta(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/updateAppMeta");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const displayMode = request.displayMode === "sidebar" || request.displayMode === "app" || request.displayMode === "both" || request.displayMode === "floating" ? request.displayMode : void 0;
    this.deps.registry.updateAppMeta(
      {
        appId,
        name: typeof request.name === "string" ? request.name : void 0,
        description: typeof request.description === "string" ? request.description : void 0,
        iconSvg: typeof request.iconSvg === "string" ? request.iconSvg : void 0,
        iconDataUrl: typeof request.iconDataUrl === "string" ? request.iconDataUrl : void 0,
        displayMode
      },
      {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
        quitRunningApp: this.deps.quitRunningApp
      }
    );
    await this.deps.capabilities.syncApp(appId);
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl());
    if (!detail) {
      throw new RemoteError3("app-center/not-found", `App not found after update: "${appId}"`, { appId });
    }
    this.emitAppsChanged(appId, "update-meta");
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) => h.afterUpdate?.({ appId }));
    return { app: detail.app };
  }
  async updateCapabilities(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/updateCapabilities");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const capabilities = request?.capabilities ?? {};
    const cuaPolicy = request?.cuaPolicy === "ask" || request?.cuaPolicy === "allow_always" || request?.cuaPolicy === "deny" ? request.cuaPolicy : void 0;
    this.deps.registry.updateCapabilities(appId, capabilities, cuaPolicy);
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl());
    if (!detail) {
      throw new RemoteError3("app-center/not-found", `App not found after update: "${appId}"`, { appId });
    }
    this.emitAppsChanged(appId, "update-capabilities");
    return { app: detail.app };
  }
  async inspectInstallSource(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/inspectInstallSource");
    for (const provider of this.deps.installSourceProviders) {
      if (provider.matches(request)) {
        return await provider.inspect(request);
      }
    }
    const sourceType = request?.sourceType;
    if (sourceType !== "github" && sourceType !== "npm" && sourceType !== "archive" && sourceType !== "local") {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid sourceType: expected "github", "npm", "archive", or "local".',
        { field: "sourceType" }
      );
    }
    const location = typeof request?.location === "string" ? request.location.trim() : "";
    if (!location) {
      throw new RemoteError3("app-center/bad-request", "location is required.", { field: "location" });
    }
    return await this.deps.installer.inspectInstallSource({
      sourceType,
      location,
      ref: typeof request.ref === "string" ? request.ref : void 0,
      subpath: typeof request.subpath === "string" ? request.subpath : void 0
    });
  }
  async confirmInstallApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/confirmInstallApp");
    const stagingId = typeof request?.stagingId === "string" ? request.stagingId.trim() : "";
    if (!stagingId) {
      throw new RemoteError3("app-center/bad-request", "stagingId is required.", { field: "stagingId" });
    }
    const displayMode = request.displayMode === "app" || request.displayMode === "both" || request.displayMode === "floating" ? request.displayMode : "sidebar";
    const installed = this.deps.installer.confirmInstallApp(
      {
        stagingId,
        candidateIndex: typeof request.candidateIndex === "number" ? request.candidateIndex : void 0,
        appId: typeof request.appId === "string" ? request.appId : void 0,
        name: typeof request.name === "string" ? request.name : void 0,
        displayMode,
        overwrite: request.overwrite === true
      },
      {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign
      }
    );
    await this.deps.capabilities.syncApp(installed.appId);
    const detail = await this.deps.registry.getAppDetail(
      installed.appId,
      this.deps.ctx,
      this.bridgeHttpUrl()
    );
    if (!detail) {
      throw new RemoteError3(
        "app-center/internal",
        `Installed app "${installed.appId}" could not be loaded.`,
        {}
      );
    }
    const hotkeys = this.deps.registry.listHotkeys();
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys);
    this.deps.events.push({ type: "hotkeys-changed", hotkeys, conflicts, timestamp: Date.now() });
    this.emitAppsChanged(installed.appId, "install");
    await runLifecycleHooks(
      this.deps.lifecycleHooks,
      (h) => h.afterInstall?.({ appId: installed.appId, source: "external" })
    );
    return { app: detail.app };
  }
  async cancelInstallStaging(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/cancelInstallStaging");
    const stagingId = typeof request?.stagingId === "string" ? request.stagingId.trim() : "";
    const canceled = stagingId ? this.deps.installer.cancelStaging(stagingId) : false;
    return { canceled };
  }
  async checkAppUpdate(request, _signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    return await this.deps.installer.checkAppUpdate(appId);
  }
  async updateInstalledApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/updateInstalledApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const updated = await this.deps.installer.updateInstalledApp(appId, {
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign
    });
    await this.deps.capabilities.syncApp(updated.appId);
    const detail = await this.deps.registry.getAppDetail(
      updated.appId,
      this.deps.ctx,
      this.bridgeHttpUrl()
    );
    if (!detail) {
      throw new RemoteError3(
        "app-center/internal",
        `Updated app "${updated.appId}" could not be loaded.`,
        {}
      );
    }
    this.emitAppsChanged(updated.appId, "update");
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) => h.afterUpdate?.({ appId: updated.appId }));
    return { app: detail.app };
  }
  async listBuiltinApps(_signal) {
    return { builtins: listBuiltinApps(this.deps.registry) };
  }
  async installBuiltinApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/installBuiltinApp");
    const builtinId = typeof request?.builtinId === "string" ? request.builtinId.trim() : "";
    if (!builtinId) {
      throw new RemoteError3("app-center/bad-request", "builtinId is required.", { field: "builtinId" });
    }
    const displayMode = request.displayMode === "sidebar" || request.displayMode === "app" || request.displayMode === "both" || request.displayMode === "floating" ? request.displayMode : void 0;
    const overwrite = request.overwrite === true;
    const preferLocal = request.preferLocal === true;
    const preferRemote = request.preferRemote === true;
    const loadedBuiltin = readBuiltinAppManifest(this.deps.registry.pluginRoot, builtinId);
    const packageName = loadedBuiltin?.manifest.packageName?.trim();
    const targetAppId = loadedBuiltin?.manifest.id || builtinId;
    const existingBeforeInstall = this.deps.registry.readManifest(targetAppId);
    const resolvedFallbackMode = displayMode ?? (overwrite && existingBeforeInstall?.displayMode ? existingBeforeInstall.displayMode : loadedBuiltin ? resolveDisplayMode(loadedBuiltin.manifest, false) : "sidebar");
    let installedAppId = null;
    let installedSource = "builtin";
    if (!preferLocal && packageName) {
      const pm = getHostService(this.deps.ctx, "pluginManager");
      if (pm && typeof pm.installBundle === "function") {
        const beforeManifest = existingBeforeInstall;
        const beforeUpdatedAt = beforeManifest?.updatedAt;
        const beforeVersion = beforeManifest?.version;
        const wasAlreadyNpm = beforeManifest?.source?.kind === "npm";
        try {
          await pm.installBundle(packageName);
          const deadline = Date.now() + 6e3;
          while (Date.now() < deadline) {
            const synced = this.deps.registry.readManifest(targetAppId);
            if (synced && (!beforeManifest || synced.updatedAt !== beforeUpdatedAt || synced.version !== beforeVersion || !wasAlreadyNpm && synced.source?.kind === "npm")) {
              installedAppId = targetAppId;
              installedSource = "pluginManager";
              break;
            }
            await new Promise((r) => setTimeout(r, 120));
          }
          if (installedAppId && displayMode) {
            const current = this.deps.registry.readManifest(installedAppId);
            if (current && current.displayMode !== displayMode) {
              this.deps.registry.updateAppMeta(
                { appId: installedAppId, displayMode },
                {
                  shellBinaryPath: this.deps.shellBinaryPath,
                  skipCodesign: this.deps.skipCodesign,
                  quitRunningApp: this.deps.quitRunningApp
                }
              );
            }
          }
        } catch (err) {
          console.warn(
            `[dsh-app-center] Tier-1 pluginManager.installBundle("${packageName}") failed, falling back:`,
            err
          );
        }
      }
    }
    const localDistDir = loadedBuiltin ? join12(loadedBuiltin.dir, "ui", "dist") : "";
    const hasLocalPrebuiltDist = Boolean(localDistDir) && existsSync13(localDistDir) && readdirSync7(localDistDir).some((f) => f.endsWith(".js"));
    if (!installedAppId && !preferLocal && packageName && process.env.DSH_APP_CENTER_DISABLE_REMOTE_INSTALL !== "1" && (preferRemote || !hasLocalPrebuiltDist)) {
      let stagingId = null;
      try {
        const preview = await this.deps.installer.inspectInstallSource({
          sourceType: "npm",
          location: packageName
        });
        stagingId = preview.stagingId;
        const matchIdx = Math.max(
          0,
          preview.candidates.findIndex((c) => c.id === targetAppId)
        );
        const confirmed = this.deps.installer.confirmInstallApp(
          {
            stagingId: preview.stagingId,
            candidateIndex: matchIdx,
            appId: targetAppId,
            displayMode: resolvedFallbackMode,
            overwrite
          },
          {
            shellBinaryPath: this.deps.shellBinaryPath,
            skipCodesign: this.deps.skipCodesign
          }
        );
        installedAppId = confirmed.appId;
        installedSource = "npm";
        stagingId = null;
      } catch (err) {
        if (stagingId) {
          try {
            this.deps.installer.cancelStaging(stagingId);
          } catch {
          }
        }
        console.warn(
          `[dsh-app-center] Tier-2 npm tarball install for "${packageName}" failed, falling back to local source:`,
          err
        );
      }
    }
    if (!installedAppId) {
      const installed = installBuiltinApp(this.deps.registry, builtinId, {
        displayMode,
        overwrite,
        preserveDisplayMode: overwrite && !displayMode,
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign
      });
      installedAppId = installed.appId;
      installedSource = "builtin";
    }
    await this.deps.capabilities.syncApp(installedAppId);
    const detail = await this.deps.registry.getAppDetail(
      installedAppId,
      this.deps.ctx,
      this.bridgeHttpUrl()
    );
    if (!detail) {
      throw new RemoteError3(
        "app-center/internal",
        `Built-in app "${installedAppId}" could not be loaded.`,
        {}
      );
    }
    const hotkeys = this.deps.registry.listHotkeys();
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys);
    this.deps.events.push({ type: "hotkeys-changed", hotkeys, conflicts, timestamp: Date.now() });
    this.emitAppsChanged(installedAppId, "install-builtin");
    await runLifecycleHooks(
      this.deps.lifecycleHooks,
      (h) => h.afterInstall?.({ appId: installedAppId, source: installedSource })
    );
    return { app: detail.app };
  }
  async pickLocalInstallPath(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/pickLocalInstallPath");
    const kind = request?.kind === "archive" ? "archive" : request?.kind === "file" ? "file" : "directory";
    const pickFn = this.deps.pickLocalInstallPath ?? pickLocalInstallPathMacOS;
    const picked = await pickFn(kind);
    return { path: picked };
  }
  async getAppSettings(request, _signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    try {
      const settings = this.deps.registry.getAppSettings(appId);
      return {
        appId,
        schema: settings.schema,
        values: settings.values,
        ...settings.settingsEntry ? { settingsEntry: settings.settingsEntry } : {}
      };
    } catch {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
  }
  async updateAppSettings(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/updateAppSettings");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const patch = request?.values && typeof request.values === "object" && !Array.isArray(request.values) ? request.values : null;
    if (!patch) {
      throw new RemoteError3("app-center/bad-request", "values object is required.", {
        field: "values"
      });
    }
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const { values, changedKeys } = this.deps.registry.updateAppSettings(appId, patch);
    if (changedKeys.length > 0) {
      this.deps.bridge.broadcastToApp(appId, {
        type: "settings:changed",
        appId,
        values,
        changedKeys,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    return { appId, values };
  }
  async startUpgradeApp(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/startUpgradeApp");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const pending = this.deps.registry.getPendingUpgrade(appId);
    if (!pending) {
      throw new RemoteError3(
        "app-center/bad-request",
        `App "${appId}" has no pending upstream upgrade.`,
        { field: "appId" }
      );
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    if (!controller) {
      throw new RemoteError3("app-center/unavailable", "DSH sessionController is unavailable.", {
        service: "sessionController"
      });
    }
    const mode = request.mode === "ordinary" || request.mode === "professional" ? request.mode : manifest.mode ?? this.deps.registry.getMode() ?? "ordinary";
    const presetId = resolveCreationPresetId(this.deps.ctx, mode);
    const appDir = this.deps.registry.getAppDir(appId);
    const created = await controller.create({
      cwd: appDir,
      agentPreset: presetId
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw new RemoteError3("app-center/internal", "DSH failed to create an upgrade merge session.", {});
    }
    const upgradeTitle = `\u5E73\u6ED1\u5347\u7EA7 ${manifest.name} (v${pending.fromVersion} \u2192 v${pending.toVersion})`;
    const upgradePrompt = buildThreeWayUpgradePrompt(this.deps.registry, appId, pending);
    this.deps.registry.tagSession(sessionId, appId, "build", presetId, {
      title: upgradeTitle,
      initialPrompt: `\u5E73\u6ED1\u5347\u7EA7 ${manifest.name} \u81F3 v${pending.toVersion}`
    });
    if (typeof controller.rename === "function") {
      void Promise.resolve(controller.rename({ sessionId, title: upgradeTitle })).catch(() => {
      });
    }
    const promptSignal = new AbortController().signal;
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID4(),
          content: [{ type: "text", text: upgradePrompt }],
          mode: "queue"
        },
        promptSignal
      )
    ).catch(() => {
    });
    emitCordisEvent(this.deps.ctx, "app-center/build-activity", { sessionId, appId });
    this.deps.events.push({ type: "build-activity", sessionId, appId, timestamp: Date.now() });
    return {
      sessionId,
      presetId,
      appId,
      fromVersion: pending.fromVersion,
      toVersion: pending.toVersion
    };
  }
  async resetAppToUpstream(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/resetAppToUpstream");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    let resetRes;
    try {
      resetRes = resetAppToUpstream(this.deps.registry, appId, {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
        emitAppsChanged: (id, reason) => this.emitAppsChanged(id, reason)
      });
    } catch (err) {
      throw new RemoteError3(
        "app-center/bad-request",
        err instanceof Error ? err.message : String(err),
        { field: "appId" }
      );
    }
    await this.deps.capabilities.syncApp(appId);
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl());
    if (!detail) {
      throw new RemoteError3("app-center/internal", `Reset app "${appId}" could not be loaded.`, {});
    }
    return {
      app: detail.app,
      ...resetRes.backupBranch ? { backupBranch: resetRes.backupBranch } : {},
      version: resetRes.version
    };
  }
  async dismissPendingUpgrade(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterApps/dismissPendingUpgrade");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    this.deps.registry.dismissPendingUpgrade(appId);
    this.emitAppsChanged(appId, "dismiss-upgrade");
    return { ok: true, appId };
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "listApps", _listApps_dec, AppCenterAppsService);
__decorateElement(_init, 1, "getApp", _getApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "launchApp", _launchApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "quitApp", _quitApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "repackApp", _repackApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "deleteApp", _deleteApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "updateAppMeta", _updateAppMeta_dec, AppCenterAppsService);
__decorateElement(_init, 1, "updateCapabilities", _updateCapabilities_dec, AppCenterAppsService);
__decorateElement(_init, 1, "inspectInstallSource", _inspectInstallSource_dec, AppCenterAppsService);
__decorateElement(_init, 1, "confirmInstallApp", _confirmInstallApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "cancelInstallStaging", _cancelInstallStaging_dec, AppCenterAppsService);
__decorateElement(_init, 1, "checkAppUpdate", _checkAppUpdate_dec, AppCenterAppsService);
__decorateElement(_init, 1, "updateInstalledApp", _updateInstalledApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "listBuiltinApps", _listBuiltinApps_dec, AppCenterAppsService);
__decorateElement(_init, 1, "installBuiltinApp", _installBuiltinApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "pickLocalInstallPath", _pickLocalInstallPath_dec, AppCenterAppsService);
__decorateElement(_init, 1, "getAppSettings", _getAppSettings_dec, AppCenterAppsService);
__decorateElement(_init, 1, "updateAppSettings", _updateAppSettings_dec, AppCenterAppsService);
__decorateElement(_init, 1, "startUpgradeApp", _startUpgradeApp_dec, AppCenterAppsService);
__decorateElement(_init, 1, "resetAppToUpstream", _resetAppToUpstream_dec, AppCenterAppsService);
__decorateElement(_init, 1, "dismissPendingUpgrade", _dismissPendingUpgrade_dec, AppCenterAppsService);
__decoratorMetadata(_init, AppCenterAppsService);
var _updatePolicy_dec, _getPolicy_dec, _invokeCapability_dec, _getCapabilitySchema_dec, _listCapabilities_dec, _listCatalog_dec, _a2, _init2;
var AppCenterCapabilitiesService = class extends (_a2 = TypertRemoteService, _listCatalog_dec = [Remote], _listCapabilities_dec = [Remote], _getCapabilitySchema_dec = [Remote], _invokeCapability_dec = [Remote], _getPolicy_dec = [Remote], _updatePolicy_dec = [Remote], _a2) {
  constructor(ctx, deps) {
    super(ctx, "appCenterCapabilities", { namespace: "appCenterCapabilities" });
    __runInitializers(_init2, 5, this);
    __publicField(this, "deps");
    this.deps = deps;
  }
  async listCatalog(request, _signal) {
    const includeDisabled = request?.includeDisabled === true;
    if (includeDisabled) {
      assertOwnerRemote(this.ctx, "appCenterCapabilities/listCatalog(includeDisabled)");
    }
    await reconcileDiskAppsAndNotify(this.deps);
    return { apps: this.deps.capabilities.listCatalog({ includeDisabled }) };
  }
  async listCapabilities(request, _signal) {
    const appId = typeof request?.appId === "string" && request.appId.trim() ? request.appId.trim() : void 0;
    const includeDisabled = request?.includeDisabled === true;
    if (includeDisabled) {
      assertOwnerRemote(this.ctx, "appCenterCapabilities/listCapabilities(includeDisabled)");
    }
    await reconcileDiskAppsAndNotify(this.deps);
    return {
      capabilities: this.deps.capabilities.listCapabilities({ appId, includeDisabled })
    };
  }
  async getCapabilitySchema(request, _signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const action = typeof request?.action === "string" ? request.action.trim() : "";
    if (!appId || !action) {
      throw new RemoteError3("app-center/bad-request", "appId and action are required.", {});
    }
    const capability = this.deps.capabilities.getCapabilitySchema(appId, action, {
      includeDisabled: true
    });
    if (!capability) {
      throw new RemoteError3(
        "app-center/not-found",
        `Capability "${appId}/${action}" not found.`,
        { appId, action }
      );
    }
    if (!capability.exposure.allowPlugins) {
      assertOwnerRemote(this.ctx, `appCenterCapabilities/getCapabilitySchema(${appId}/${action})`);
    }
    return { capability };
  }
  async invokeCapability(request, signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const action = typeof request?.action === "string" ? request.action.trim() : "";
    if (!appId || !action) {
      throw new RemoteError3("app-center/bad-request", "appId and action are required.", {});
    }
    const cap = this.deps.capabilities.getCapabilitySchema(appId, action, {
      includeDisabled: true
    });
    if (!cap) {
      throw new RemoteError3(
        "app-center/not-found",
        `Capability "${appId}/${action}" not found.`,
        { appId, action }
      );
    }
    if (!cap.exposure.allowPlugins) {
      throw new RemoteError3(
        "app-center/forbidden",
        `Capability "${appId}/${action}" is not enabled for DSH plugins.`,
        { reason: "plugins-disabled" }
      );
    }
    if (!cap.readOnly) {
      assertOwnerRemote(this.ctx, `appCenterCapabilities/invokeCapability(${appId}/${action})`);
    }
    return await this.deps.capabilities.invokeCapability(
      appId,
      action,
      request.input,
      request.options,
      signal
    );
  }
  async getPolicy(request, _signal) {
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const policy = this.deps.capabilities.getPolicy(appId);
    return { appId, policy };
  }
  async updatePolicy(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterCapabilities/updatePolicy");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    const policy = await this.deps.capabilities.updatePolicy({
      appId,
      ...request.actions !== void 0 ? { actions: request.actions } : {},
      ...request.allowCallOtherApps !== void 0 ? { allowCallOtherApps: request.allowCallOtherApps } : {},
      ...request.callOtherAppsScope !== void 0 ? { callOtherAppsScope: request.callOtherAppsScope } : {},
      ...request.allowedTargets !== void 0 ? { allowedTargets: request.allowedTargets } : {},
      ...request.allowDshDelegation !== void 0 ? { allowDshDelegation: request.allowDshDelegation } : {}
    });
    return { appId, policy };
  }
};
_init2 = __decoratorStart(_a2);
__decorateElement(_init2, 1, "listCatalog", _listCatalog_dec, AppCenterCapabilitiesService);
__decorateElement(_init2, 1, "listCapabilities", _listCapabilities_dec, AppCenterCapabilitiesService);
__decorateElement(_init2, 1, "getCapabilitySchema", _getCapabilitySchema_dec, AppCenterCapabilitiesService);
__decorateElement(_init2, 1, "invokeCapability", _invokeCapability_dec, AppCenterCapabilitiesService);
__decorateElement(_init2, 1, "getPolicy", _getPolicy_dec, AppCenterCapabilitiesService);
__decorateElement(_init2, 1, "updatePolicy", _updatePolicy_dec, AppCenterCapabilitiesService);
__decoratorMetadata(_init2, AppCenterCapabilitiesService);
var _listHiddenSessionIds_dec, _selectSessionModel_dec, _getModelCatalog_dec, _readVisualFile_dec, _getCreationPromptStatus_dec, _openBuildPanel_dec, _startIterate_dec, _deleteHubSession_dec, _updateHubSession_dec, _listHubSessions_dec, _startHubChat_dec, _startCreate_dec, _a3, _init3;
var AppCenterBuildsService = class extends (_a3 = TypertRemoteService, _startCreate_dec = [Remote], _startHubChat_dec = [Remote], _listHubSessions_dec = [Remote], _updateHubSession_dec = [Remote], _deleteHubSession_dec = [Remote], _startIterate_dec = [Remote], _openBuildPanel_dec = [Remote], _getCreationPromptStatus_dec = [Remote], _readVisualFile_dec = [Remote], _getModelCatalog_dec = [Remote], _selectSessionModel_dec = [Remote], _listHiddenSessionIds_dec = [Remote], _a3) {
  constructor(ctx, deps) {
    super(ctx, "appCenterBuilds", { namespace: "appCenterBuilds" });
    __runInitializers(_init3, 5, this);
    __publicField(this, "deps");
    this.deps = deps;
  }
  async startCreate(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/startCreate");
    const idea = typeof request?.idea === "string" ? request.idea.trim() : "";
    if (!idea) {
      throw new RemoteError3(
        "app-center/bad-request",
        "Please provide an idea describing the app you want to create.",
        { field: "idea" }
      );
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    if (!controller) {
      throw new RemoteError3("app-center/unavailable", "DSH sessionController is unavailable.", {
        service: "sessionController"
      });
    }
    const mode = request.mode === "ordinary" || request.mode === "professional" ? request.mode : this.deps.registry.getMode() ?? "ordinary";
    const name2 = typeof request.name === "string" ? request.name.trim() : void 0;
    const skipSelfVerify = request.skipSelfVerify === true;
    const selectedModel = parseModelSelection(request.model);
    const draft = this.deps.registry.createDraftApp({ idea, name: name2, mode });
    const presetId = resolveCreationPresetId(this.deps.ctx, mode);
    const created = await controller.create({
      cwd: draft.appDir,
      agentPreset: presetId
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw new RemoteError3("app-center/internal", "DSH failed to create a creation session.", {});
    }
    if (selectedModel && typeof controller.selectModel === "function") {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
        });
      } catch {
      }
    }
    const sessionTitle = `\u65B0\u5EFA ${draft.manifest.name}`;
    this.deps.registry.tagSession(sessionId, draft.appId, "build", presetId, {
      title: sessionTitle,
      initialPrompt: idea
    });
    if (typeof controller.rename === "function") {
      void Promise.resolve(controller.rename({ sessionId, title: sessionTitle })).catch(() => {
      });
    }
    const initialText = buildCreateInitialPrompt({
      idea,
      mode,
      appId: draft.appId,
      appDir: draft.appDir,
      pluginRoot: this.deps.registry.pluginRoot,
      skipSelfVerify
    });
    const promptSignal = new AbortController().signal;
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID4(),
          content: [{ type: "text", text: initialText }],
          mode: "queue"
        },
        promptSignal
      )
    ).catch(() => {
    });
    emitCordisEvent(this.deps.ctx, "app-center/apps-changed", { appId: draft.appId, reason: "create" });
    emitCordisEvent(this.deps.ctx, "app-center/build-activity", { sessionId, appId: draft.appId });
    const now = Date.now();
    this.deps.events.push({ type: "apps-changed", appId: draft.appId, reason: "create", timestamp: now });
    this.deps.events.push({ type: "build-activity", sessionId, appId: draft.appId, timestamp: now });
    return {
      appId: draft.appId,
      appDir: draft.appDir,
      sessionId,
      presetId
    };
  }
  async startHubChat(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/startHubChat");
    const prompt = typeof request?.prompt === "string" ? request.prompt.trim() : "";
    if (!prompt) {
      throw new RemoteError3(
        "app-center/bad-request",
        "Please enter a message for the App Center Hub Agent.",
        { field: "prompt" }
      );
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    if (!controller) {
      throw new RemoteError3("app-center/unavailable", "DSH sessionController is unavailable.", {
        service: "sessionController"
      });
    }
    const mode = request.mode === "ordinary" || request.mode === "professional" ? request.mode : this.deps.registry.getMode() ?? "ordinary";
    const skipSelfVerify = request.skipSelfVerify === true;
    const selectedModel = parseModelSelection(request.model);
    const mentionedAppIds = Array.isArray(request.mentionedAppIds) ? Array.from(
      new Set(
        request.mentionedAppIds.filter((x) => typeof x === "string" && x.trim().length > 0).map((x) => x.trim())
      )
    ) : [];
    this.deps.registry.ensureDataDirs();
    const presetId = resolveCreationPresetId(this.deps.ctx, mode);
    const hubCwd = this.deps.registry.appsDir;
    const created = await controller.create({
      cwd: hubCwd,
      agentPreset: presetId
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw new RemoteError3("app-center/internal", "DSH failed to create a hub session.", {});
    }
    if (selectedModel && typeof controller.selectModel === "function") {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
        });
      } catch {
      }
    }
    const installedBriefs = [];
    for (const id of this.deps.registry.listAppIds()) {
      const manifest = this.deps.registry.readManifest(id);
      if (!manifest) continue;
      const policy = this.deps.registry.resolveAppCapabilityPolicy(id, manifest);
      const callableActions = (manifest.provides?.actions ?? []).filter((act) => {
        const flags = policy.actions[act.name];
        return flags?.allowOtherApps === true || flags?.allowDsh === true;
      }).map((act) => ({
        name: act.name,
        title: act.title,
        description: act.description,
        mode: act.mode,
        readOnly: act.readOnly,
        inputSchema: act.inputSchema
      }));
      installedBriefs.push({
        id: manifest.id,
        name: manifest.name,
        description: manifest.description,
        appDir: this.deps.registry.getAppDir(manifest.id),
        displayMode: resolveDisplayMode(manifest, false),
        callableActions
      });
    }
    const cleanFirstLine = prompt.split(/\r?\n/)[0]?.trim() || "APP \u4E2D\u5FC3\u5BF9\u8BDD";
    const sessionTitle = cleanFirstLine.length > 36 ? `${cleanFirstLine.slice(0, 35)}\u2026` : cleanFirstLine;
    this.deps.registry.tagSession(sessionId, APP_CENTER_HUB_APP_ID, "build", presetId, {
      title: sessionTitle,
      initialPrompt: prompt,
      hidden: false
    });
    if (typeof controller.rename === "function") {
      void Promise.resolve(controller.rename({ sessionId, title: sessionTitle })).catch(() => {
      });
    }
    const initialText = buildHubInitialPrompt({
      prompt,
      mode,
      appsDir: this.deps.registry.appsDir,
      pluginRoot: this.deps.registry.pluginRoot,
      installedApps: installedBriefs,
      mentionedAppIds,
      skipSelfVerify
    });
    const promptSignal = new AbortController().signal;
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID4(),
          content: [{ type: "text", text: initialText }],
          mode: "queue"
        },
        promptSignal
      )
    ).catch(() => {
    });
    emitCordisEvent(this.deps.ctx, "app-center/build-activity", {
      sessionId,
      appId: APP_CENTER_HUB_APP_ID
    });
    this.deps.events.push({
      type: "build-activity",
      sessionId,
      appId: APP_CENTER_HUB_APP_ID,
      timestamp: Date.now()
    });
    return {
      sessionId,
      presetId,
      cwd: hubCwd,
      title: sessionTitle,
      appId: APP_CENTER_HUB_APP_ID
    };
  }
  async listHubSessions(signal) {
    const effectiveSignal = signal ?? new AbortController().signal;
    const hostSessions = await this.deps.registry.discoverAllHostSessions(
      this.deps.ctx,
      effectiveSignal
    );
    const sessions = await this.deps.registry.listHubSessions(this.deps.ctx, hostSessions);
    return { sessions };
  }
  async updateHubSession(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/updateHubSession");
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : "";
    if (!sessionId) {
      throw new RemoteError3("app-center/bad-request", "sessionId is required.", { field: "sessionId" });
    }
    const existingTag = this.deps.registry.getSessionTag(sessionId);
    if (!existingTag) {
      this.deps.registry.tagSession(sessionId, APP_CENTER_HUB_APP_ID, "build", void 0, {
        ...typeof request.title === "string" ? { title: request.title } : {},
        ...typeof request.pinned === "boolean" ? { pinned: request.pinned } : {},
        hidden: false
      });
    } else {
      this.deps.registry.updateSessionTag(sessionId, {
        ...typeof request.title === "string" ? { title: request.title } : {},
        ...typeof request.pinned === "boolean" ? { pinned: request.pinned } : {}
      });
    }
    if (typeof request.title === "string" && request.title.trim()) {
      const controller = getHostService(this.deps.ctx, "sessionController");
      if (typeof controller?.rename === "function") {
        void Promise.resolve(
          controller.rename({ sessionId, title: request.title.trim() })
        ).catch(() => {
        });
      }
    }
    const sessions = await this.deps.registry.listHubSessions(this.deps.ctx);
    const session = sessions.find((s) => s.id === sessionId) ?? null;
    this.deps.events.push({ type: "state-invalidated", reason: "hub-session", timestamp: Date.now() });
    return { session };
  }
  async deleteHubSession(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/deleteHubSession");
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : "";
    if (!sessionId) {
      throw new RemoteError3("app-center/bad-request", "sessionId is required.", { field: "sessionId" });
    }
    const deleted = this.deps.registry.dismissHubSession(sessionId);
    this.deps.events.push({ type: "state-invalidated", reason: "hub-session", timestamp: Date.now() });
    return { deleted };
  }
  async startIterate(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/startIterate");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    if (!controller) {
      throw new RemoteError3("app-center/unavailable", "DSH sessionController is unavailable.", {
        service: "sessionController"
      });
    }
    const mode = manifest.mode ?? this.deps.registry.getMode() ?? "ordinary";
    const presetId = resolveCreationPresetId(this.deps.ctx, mode);
    const appDir = this.deps.registry.getAppDir(appId);
    const created = await controller.create({
      cwd: appDir,
      agentPreset: presetId
    });
    const sessionId = created.sessionId ?? created.id;
    if (!sessionId) {
      throw new RemoteError3("app-center/internal", "DSH failed to create an iteration session.", {});
    }
    const instruction = typeof request.instruction === "string" ? request.instruction.trim() : void 0;
    const skipSelfVerify = request.skipSelfVerify === true;
    const selectedModel = parseModelSelection(request.model);
    if (selectedModel && typeof controller.selectModel === "function") {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
        });
      } catch {
      }
    }
    const iterTitle = instruction ? instruction.split(/\r?\n/)[0].slice(0, 36) : `\u8FED\u4EE3 ${manifest.name}`;
    this.deps.registry.tagSession(sessionId, appId, "build", presetId, {
      title: iterTitle,
      initialPrompt: instruction
    });
    if (typeof controller.rename === "function") {
      void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {
      });
    }
    const savedScreenshot = typeof request.screenshotDataUrl === "string" && request.screenshotDataUrl.trim() ? saveFeedbackScreenshotDataUrl(appDir, request.screenshotDataUrl) : null;
    const sanitizedRegion = sanitizeIterateRegion(request.region);
    const sanitizedDomHint = typeof request.domHint === "string" && request.domHint.trim() ? request.domHint.trim().slice(0, 180) : void 0;
    const hasVisualFeedback = Boolean(
      savedScreenshot || sanitizedRegion || sanitizedDomHint || request.hasAnnotations === true
    );
    const promptText = buildIterateInitialPrompt({
      manifest,
      appDir,
      pluginRoot: this.deps.registry.pluginRoot,
      instruction,
      skipSelfVerify,
      ...hasVisualFeedback ? {
        feedback: {
          ...savedScreenshot ? { annotationImagePath: savedScreenshot.path } : {},
          ...sanitizedRegion ? { region: sanitizedRegion } : {},
          ...sanitizedDomHint ? { domHint: sanitizedDomHint } : {},
          hasAnnotations: request.hasAnnotations === true || Boolean(savedScreenshot)
        }
      } : {}
    });
    const textOnlyContent = [
      { type: "text", text: promptText }
    ];
    const content = [
      ...textOnlyContent
    ];
    if (savedScreenshot) {
      content.push({
        type: "image",
        mediaType: savedScreenshot.mediaType,
        data: savedScreenshot.buffer.toString("base64"),
        name: savedScreenshot.mediaType === "image/jpeg" ? "quick-edit-annotation.jpg" : "quick-edit-annotation.png"
      });
    }
    const wantsBuildPanel = request.openBuildPanel === true;
    if (wantsBuildPanel) {
      this.deps.bridge.claimPendingBuildPanelSession(sessionId, appId);
    }
    const promptSignal = new AbortController().signal;
    let imageFallbackUsed = false;
    if (content.length > 1 || wantsBuildPanel) {
      try {
        await controller.prompt(
          {
            sessionId,
            requestId: randomUUID4(),
            content,
            mode: "queue"
          },
          promptSignal
        );
      } catch (primaryErr) {
        if (content.length > 1) {
          imageFallbackUsed = true;
          try {
            await controller.prompt(
              {
                sessionId,
                requestId: randomUUID4(),
                content: textOnlyContent,
                mode: "queue"
              },
              promptSignal
            );
          } catch (fallbackErr) {
            if (wantsBuildPanel) {
              this.deps.bridge.releasePendingBuildPanelSession(sessionId);
            }
            throw new RemoteError3(
              "app-center/internal",
              fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr),
              {}
            );
          }
        } else {
          if (wantsBuildPanel) {
            this.deps.bridge.releasePendingBuildPanelSession(sessionId);
          }
          throw new RemoteError3(
            "app-center/internal",
            primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
            {}
          );
        }
      }
    } else {
      void Promise.resolve(
        controller.prompt(
          {
            sessionId,
            requestId: randomUUID4(),
            content: textOnlyContent,
            mode: "queue"
          },
          promptSignal
        )
      ).catch(() => {
      });
    }
    let buildPanelOpened;
    if (wantsBuildPanel) {
      const openFn = this.deps.openBuildPanel ?? ((id, sid, name2) => this.deps.bridge.openBuildPanel(id, sid, name2));
      buildPanelOpened = Boolean(openFn(appId, sessionId, manifest.name));
      if (!buildPanelOpened) {
        this.deps.bridge.releasePendingBuildPanelSession(sessionId);
      }
    }
    emitCordisEvent(this.deps.ctx, "app-center/build-activity", { sessionId, appId });
    this.deps.events.push({ type: "build-activity", sessionId, appId, timestamp: Date.now() });
    return {
      sessionId,
      presetId,
      ...buildPanelOpened !== void 0 ? { buildPanelOpened } : {},
      ...imageFallbackUsed ? { imageFallbackUsed } : {}
    };
  }
  async openBuildPanel(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/openBuildPanel");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : "";
    if (!appId || !sessionId) {
      throw new RemoteError3("app-center/bad-request", "appId and sessionId are required.", {});
    }
    const manifest = this.deps.registry.readManifest(appId);
    if (!manifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
    }
    const openFn = this.deps.openBuildPanel ?? ((id, sid, name2) => this.deps.bridge.openBuildPanel(id, sid, name2));
    const opened = Boolean(openFn(appId, sessionId, manifest.name));
    return { opened };
  }
  async getCreationPromptStatus(request, signal) {
    const effectiveSignal = signal ?? new AbortController().signal;
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : "";
    if (!sessionId) {
      throw new RemoteError3("app-center/bad-request", "sessionId is required.", { field: "sessionId" });
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    let running = false;
    let lastError;
    let lastAssistantText;
    let messages = [];
    let timeline = null;
    let pendingInput = [];
    if (controller) {
      try {
        const st = await controller.state({ sessionId }, effectiveSignal);
        running = Boolean(st?.running ?? st?.busy ?? st?.active);
        if (typeof st?.lastError === "string") lastError = st.lastError;
        else if (typeof st?.error === "string") lastError = st.error;
        if (Array.isArray(st?.pendingInput)) {
          pendingInput = st.pendingInput.filter(
            (item) => item === "approval" || item === "question" || item === "other"
          );
        }
      } catch {
      }
      if (controller.projections) {
        try {
          const proj = await controller.projections({ sessionId }, effectiveSignal);
          timeline = extractTimelineProjection(proj);
        } catch {
        }
      }
      const extracted = await readSessionMessages(controller, sessionId, effectiveSignal, 60);
      messages = extracted.messages;
      if (extracted.lastAssistantText) {
        lastAssistantText = extracted.lastAssistantText;
      }
    }
    if (running && this.deps.liveActivity) {
      messages = appendLiveStreamDraft(messages, this.deps.liveActivity.getLiveStreamMessage(sessionId));
    }
    const activeSubagents = await this.deps.registry.countActiveSubagents(
      sessionId,
      this.deps.ctx,
      effectiveSignal
    );
    const liveActivity = this.deps.liveActivity ? this.deps.liveActivity.snapshot(sessionId, { running, activeSubagents, pendingInput }) : {
      phase: pendingInput.includes("approval") ? "approval" : pendingInput.includes("question") ? "question" : !running ? "idle" : activeSubagents > 0 ? "subagent" : "thinking",
      activeSubagents
    };
    await reconcileDiskAppsAndNotify(this.deps);
    const tag = this.deps.registry.getSessionTag(sessionId);
    let bundleInstalled;
    let appName;
    if (tag?.appId === APP_CENTER_HUB_APP_ID) {
      appName = tag.title || "APP \u4E2D\u5FC3\u52A9\u624B";
    } else if (tag?.appId) {
      const manifest = this.deps.registry.readManifest(tag.appId);
      if (manifest) {
        appName = manifest.name;
        bundleInstalled = existsSync13(
          getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir)
        );
      }
    }
    return {
      running,
      timeline,
      lastError,
      lastAssistantText,
      messages,
      appId: tag?.appId,
      appName,
      title: tag?.title,
      initialPrompt: tag?.initialPrompt,
      bundleInstalled,
      pendingInput,
      liveActivity
    };
  }
  async readVisualFile(request, signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/readVisualFile");
    const effectiveSignal = signal ?? new AbortController().signal;
    const visualPath = typeof request?.visualPath === "string" ? request.visualPath : "";
    let appId = typeof request?.appId === "string" ? request.appId.trim() : void 0;
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : void 0;
    let sessionCwd;
    if (sessionId) {
      const tag = this.deps.registry.getSessionTag(sessionId);
      if (tag && !appId) appId = tag.appId;
      const sessions = await this.deps.registry.discoverAllHostSessions(
        this.deps.ctx,
        effectiveSignal
      );
      const found = sessions.find((s) => (s.id ?? s.sessionId) === sessionId);
      sessionCwd = found?.cwd ?? found?.header?.cwd;
    }
    const appDir = appId === APP_CENTER_HUB_APP_ID ? this.deps.registry.appsDir : appId ? this.deps.registry.getAppDir(appId) : void 0;
    return readVisualHtmlFile({
      visualPath,
      sessionCwd,
      appDir,
      dataDir: this.deps.registry.dataDir
    });
  }
  async getModelCatalog(_signal) {
    return await resolveHostModelCatalog(this.deps.ctx);
  }
  async selectSessionModel(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterBuilds/selectSessionModel");
    const sessionId = typeof request?.sessionId === "string" ? request.sessionId.trim() : "";
    const selected = parseModelSelection(request);
    if (!sessionId || !selected) {
      throw new RemoteError3(
        "app-center/bad-request",
        "sessionId, provider, and model are required.",
        {}
      );
    }
    const controller = getHostService(this.deps.ctx, "sessionController");
    if (typeof controller?.selectModel !== "function") {
      throw new RemoteError3(
        "app-center/unavailable",
        "DSH sessionController.selectModel is unavailable.",
        { service: "sessionController" }
      );
    }
    await controller.selectModel({
      sessionId,
      provider: selected.provider,
      model: selected.model,
      ...selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}
    });
    return { ok: true };
  }
  async listHiddenSessionIds(_signal) {
    return { sessionIds: this.deps.registry.listHiddenSessionIds() };
  }
};
_init3 = __decoratorStart(_a3);
__decorateElement(_init3, 1, "startCreate", _startCreate_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "startHubChat", _startHubChat_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "listHubSessions", _listHubSessions_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "updateHubSession", _updateHubSession_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "deleteHubSession", _deleteHubSession_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "startIterate", _startIterate_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "openBuildPanel", _openBuildPanel_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "getCreationPromptStatus", _getCreationPromptStatus_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "readVisualFile", _readVisualFile_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "getModelCatalog", _getModelCatalog_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "selectSessionModel", _selectSessionModel_dec, AppCenterBuildsService);
__decorateElement(_init3, 1, "listHiddenSessionIds", _listHiddenSessionIds_dec, AppCenterBuildsService);
__decoratorMetadata(_init3, AppCenterBuildsService);
var _planHotkeyWorkflow_dec, _openHelperPermission_dec, _testHotkey_dec, _closeAppFloating_dec, _openAppFloating_dec, _removeHotkey_dec, _setHotkey_dec, _listHotkeys_dec, _ensureHelperInstalled_dec, _getHelperStatus_dec, _a4, _init4;
var AppCenterHelperService = class extends (_a4 = TypertRemoteService, _getHelperStatus_dec = [Remote], _ensureHelperInstalled_dec = [Remote], _listHotkeys_dec = [Remote], _setHotkey_dec = [Remote], _removeHotkey_dec = [Remote], _openAppFloating_dec = [Remote], _closeAppFloating_dec = [Remote], _testHotkey_dec = [Remote], _openHelperPermission_dec = [Remote], _planHotkeyWorkflow_dec = [Remote], _a4) {
  constructor(ctx, deps) {
    super(ctx, "appCenterHelper", { namespace: "appCenterHelper" });
    __runInitializers(_init4, 5, this);
    __publicField(this, "deps");
    this.deps = deps;
  }
  async getHelperStatus(_signal) {
    if (!this.deps.helperManager) {
      throw new RemoteError3("app-center/unavailable", "HelperManager is not available.", {
        service: "helperManager"
      });
    }
    return await this.deps.helperManager.getStatus();
  }
  async ensureHelperInstalled(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/ensureHelperInstalled");
    if (!this.deps.helperManager) {
      throw new RemoteError3("app-center/unavailable", "HelperManager is not available.", {
        service: "helperManager"
      });
    }
    const status = await this.deps.helperManager.getStatus({
      ensure: true,
      relaunch: request?.relaunch === true
    });
    if (status.running) {
      await this.deps.helperManager.syncHotkeys(this.deps.registry.listHotkeys());
    }
    this.deps.events.push({ type: "state-invalidated", reason: "helper-installed", timestamp: Date.now() });
    return status;
  }
  async listHotkeys(_signal) {
    const hotkeys = this.deps.registry.listHotkeys();
    const conflicts = this.deps.helperManager?.getLastHotkeyConflicts() ?? [];
    return { hotkeys, conflicts };
  }
  async setHotkey(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/setHotkey");
    const rawBinding = request?.binding;
    if (!rawBinding || typeof rawBinding !== "object") {
      throw new RemoteError3("app-center/bad-request", "binding object is required.", {
        field: "binding"
      });
    }
    const saved = this.deps.registry.setHotkey(rawBinding);
    const conflicts = await syncHotkeysToHelper(this.deps, saved.hotkeys, saved.conflicts);
    this.deps.events.push({
      type: "hotkeys-changed",
      hotkeys: saved.hotkeys,
      conflicts,
      timestamp: Date.now()
    });
    return {
      binding: saved.binding,
      hotkeys: saved.hotkeys,
      conflicts
    };
  }
  async removeHotkey(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/removeHotkey");
    const id = typeof request?.id === "string" ? request.id.trim() : "";
    if (!id) {
      throw new RemoteError3("app-center/bad-request", "id is required.", { field: "id" });
    }
    const res = this.deps.registry.removeHotkey(id);
    const conflicts = await syncHotkeysToHelper(this.deps, res.hotkeys);
    this.deps.events.push({
      type: "hotkeys-changed",
      hotkeys: res.hotkeys,
      conflicts,
      timestamp: Date.now()
    });
    return {
      removed: res.removed,
      hotkeys: res.hotkeys,
      conflicts
    };
  }
  async openAppFloating(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/openAppFloating");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    return await this.deps.bridge.openAppFloating(appId, {
      mode: request.mode === "capsule" || request.mode === "panel" || request.mode === "spotlight" ? request.mode : void 0,
      width: typeof request.width === "number" ? request.width : void 0,
      height: typeof request.height === "number" ? request.height : void 0,
      x: typeof request.x === "number" ? request.x : void 0,
      y: typeof request.y === "number" ? request.y : void 0,
      entry: typeof request.entry === "string" ? request.entry : void 0
    });
  }
  async closeAppFloating(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/closeAppFloating");
    const appId = typeof request?.appId === "string" ? request.appId.trim() : "";
    if (!appId) {
      throw new RemoteError3("app-center/bad-request", "appId is required.", { field: "appId" });
    }
    return await this.deps.bridge.closeAppFloating(appId);
  }
  async testHotkey(request, signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/testHotkey");
    const id = typeof request?.id === "string" ? request.id.trim() : "";
    if (!id) {
      throw new RemoteError3("app-center/bad-request", "id is required.", { field: "id" });
    }
    const hotkeys = this.deps.registry.listHotkeys();
    const binding = hotkeys.find((h) => h.id === id);
    if (!binding) {
      throw new RemoteError3("app-center/not-found", `Hotkey binding not found: "${id}"`, {});
    }
    const res = await this.deps.bridge.executeHotkeyBinding({ ...binding, enabled: true }, signal);
    return {
      ok: res.ok,
      action: res.action,
      ...res.runId ? { runId: res.runId } : {},
      ...res.skipped ? { skipped: true } : {},
      ...res.error ? { error: res.error } : {}
    };
  }
  async openHelperPermission(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/openHelperPermission");
    const permission = request?.permission;
    if (permission !== "microphone" && permission !== "screen-recording" && permission !== "accessibility") {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid permission: expected "microphone", "screen-recording", or "accessibility".',
        { field: "permission" }
      );
    }
    if (this.deps.helperManager) {
      try {
        return await this.deps.helperManager.openPermissionSettings(permission);
      } catch {
      }
    }
    const paneUrl = permission === "microphone" ? "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone" : permission === "screen-recording" ? "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture" : "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility";
    if (process.platform === "darwin" && process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL !== "1") {
      await execFileAsync3("/usr/bin/open", [paneUrl]).catch(() => {
      });
    }
    return { ok: true, permission };
  }
  async planHotkeyWorkflow(request, signal) {
    assertOwnerRemote(this.ctx, "appCenterHelper/planHotkeyWorkflow");
    const instruction = typeof request?.instruction === "string" ? request.instruction.trim() : "";
    if (!instruction) {
      throw new RemoteError3("app-center/bad-request", "instruction is required.", {
        field: "instruction"
      });
    }
    const rawAppId = typeof request?.appId === "string" ? request.appId.trim() : "";
    const scope = request?.scope === "system" || rawAppId === SYSTEM_HOTKEY_APP_ID || !rawAppId ? "system" : "app";
    const ownerAppId = scope === "system" ? SYSTEM_HOTKEY_APP_ID : rawAppId;
    const ownerManifest = scope === "app" ? this.deps.registry.readManifest(ownerAppId) : null;
    if (scope === "app" && !ownerManifest) {
      throw new RemoteError3("app-center/not-found", `App not found: "${ownerAppId}"`, {
        appId: ownerAppId
      });
    }
    const validInputSet = new Set(ALL_HOTKEY_INPUT_SOURCES);
    const inputsHint = Array.isArray(request?.inputsHint) ? [...new Set(request.inputsHint.filter((x) => validInputSet.has(x)))] : [];
    const installedApps = this.deps.registry.listAppIds().map((id) => this.deps.registry.readManifest(id)).filter((m) => Boolean(m)).map((m) => ({
      appId: m.id,
      name: m.name,
      description: m.description,
      hasFloating: Boolean(m.runtime?.floating?.enabled)
    }));
    const installedAppMap = new Map(installedApps.map((a) => [a.appId, a]));
    const callableCaps = scope === "system" ? this.deps.capabilities.listExposedCapabilities().filter((c) => c.exposure.allowOtherApps !== false) : this.deps.capabilities.listCapabilitiesForApp(ownerAppId);
    const allowedCapMap = /* @__PURE__ */ new Map();
    for (const cap of callableCaps) {
      allowedCapMap.set(`${cap.appId}::${cap.action}`, cap);
    }
    const sanitizeInputs = (raw) => {
      if (!Array.isArray(raw)) return [...inputsHint];
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      for (const item of raw) {
        if (typeof item !== "string") continue;
        const trimmed = item.trim();
        if (!validInputSet.has(trimmed) || seen.has(trimmed)) continue;
        seen.add(trimmed);
        out.push(trimmed);
      }
      if (!request?.existingBinding) {
        for (const hint of inputsHint) {
          if (!seen.has(hint)) {
            seen.add(hint);
            out.push(hint);
          }
        }
      }
      return out;
    };
    const sanitizeSteps = (rawSteps) => {
      if (!Array.isArray(rawSteps)) return [];
      const steps = [];
      for (const item of rawSteps) {
        if (!item || typeof item !== "object" || Array.isArray(item)) continue;
        const rec = item;
        const rawKind = typeof rec.kind === "string" ? rec.kind.trim() : "";
        const kind = rawKind === "ai-prompt" || rawKind === "delegate-dsh" || rawKind === "clipboard-write" || rawKind === "open-app" || rawKind === "toggle-floating" || rawKind === "app-capability" ? rawKind : "app-capability";
        if (kind === "app-capability") {
          const stepAppId = typeof rec.appId === "string" ? rec.appId.trim() : "";
          const stepAction = typeof rec.action === "string" ? rec.action.trim() : "";
          const allowed = allowedCapMap.get(`${stepAppId}::${stepAction}`);
          if (!allowed) continue;
          const input = rec.input && typeof rec.input === "object" && !Array.isArray(rec.input) ? rec.input : {};
          const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim().slice(0, 60) : allowed.title || `${allowed.appName} \xB7 ${allowed.action}`;
          steps.push({
            kind: "app-capability",
            appId: allowed.appId,
            action: allowed.action,
            input,
            label
          });
          continue;
        }
        if (kind === "ai-prompt") {
          const prompt = typeof rec.prompt === "string" ? rec.prompt.trim() : "";
          if (!prompt) continue;
          const systemPrompt2 = typeof rec.systemPrompt === "string" && rec.systemPrompt.trim() ? rec.systemPrompt.trim() : void 0;
          const role = rec.role === "auxiliary" ? "auxiliary" : "primary";
          const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim().slice(0, 60) : "AI \u5904\u7406";
          steps.push({
            kind: "ai-prompt",
            prompt,
            ...systemPrompt2 ? { systemPrompt: systemPrompt2 } : {},
            ...typeof rec.includeImages === "boolean" ? { includeImages: rec.includeImages } : { includeImages: true },
            ...typeof rec.showResult === "boolean" ? { showResult: rec.showResult } : { showResult: true },
            role,
            label
          });
          continue;
        }
        if (kind === "delegate-dsh") {
          const prompt = typeof rec.prompt === "string" ? rec.prompt.trim() : "";
          if (!prompt) continue;
          const title = typeof rec.title === "string" && rec.title.trim() ? rec.title.trim().slice(0, 60) : void 0;
          const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim().slice(0, 60) : "\u4EA4\u7ED9 DSH \u5904\u7406";
          steps.push({
            kind: "delegate-dsh",
            prompt,
            ...title ? { title } : {},
            ...typeof rec.includeImages === "boolean" ? { includeImages: rec.includeImages } : { includeImages: true },
            label
          });
          continue;
        }
        if (kind === "clipboard-write") {
          const text = typeof rec.text === "string" && rec.text.trim() ? rec.text : "{{prev.text}}";
          const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim().slice(0, 60) : "\u590D\u5236\u5230\u526A\u8D34\u677F";
          steps.push({
            kind: "clipboard-write",
            text,
            label
          });
          continue;
        }
        if (kind === "open-app" || kind === "toggle-floating") {
          const targetId = typeof rec.appId === "string" ? rec.appId.trim() : "";
          const appInfo = installedAppMap.get(targetId);
          if (!appInfo) continue;
          const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim().slice(0, 60) : kind === "open-app" ? `\u6253\u5F00 ${appInfo.name}` : `\u5207\u6362 ${appInfo.name} \u60AC\u6D6E\u7A97`;
          steps.push({
            kind,
            appId: appInfo.appId,
            label
          });
        }
      }
      return steps.slice(0, 8);
    };
    const capCatalogForPrompt = callableCaps.map((c) => ({
      appId: c.appId,
      appName: c.appName,
      action: c.action,
      ...c.title ? { title: c.title } : {},
      description: c.description,
      mode: c.mode,
      inputSchema: c.inputSchema,
      ...c.outputSchema ? { outputSchema: c.outputSchema } : {}
    }));
    const systemPrompt = [
      "You design macOS global hotkey workflows for DeepSeek Harness (DSH) App Center.",
      "Return ONLY a valid JSON object with exact shape:",
      "{",
      '  "label": string,            // concise natural title <= 20 chars in the user language',
      '  "summary": string,          // clear 1-sentence summary in the user language',
      '  "action": "workflow" | "toggle-floating" | "focus-app",',
      '  "inputs": Array<"prompt" | "screenshot-screen" | "screenshot-region" | "clipboard" | "selection" | "voice">,',
      '  "steps": Array<Step>',
      "}",
      "",
      "Available Pre-Input Collectors (`inputs`, composable array):",
      '- "prompt": Open Spotlight floating input box (supports typing & voice)',
      '- "screenshot-screen": Capture full display containing mouse cursor',
      '- "screenshot-region": Interactive user region screenshot selection',
      '- "clipboard": Read current system clipboard (text / image / files)',
      '- "selection": Capture currently selected text across macOS',
      '- "voice": Open Spotlight floating input and start voice recording immediately',
      "",
      "Available Step Kinds (`steps`):",
      '1. {"kind":"ai-prompt","label":string,"prompt":string,"systemPrompt"?:string,"includeImages"?:boolean,"showResult"?:boolean,"role"?:"primary"|"auxiliary"}',
      "   Direct multimodal LLM call (fast, streams to floating Spotlight result card). Supports templates: {{input.text}}, {{input.selection}}, {{input.clipboard}}, {{input.files}}, {{prev.text}}, {{prev.<field>}}, {{steps[i].<field>}}.",
      '2. {"kind":"app-capability","label":string,"appId":string,"action":string,"input":object}',
      "   Use ONLY exact (appId, action) pairs from Available Capabilities below. Never invent app capabilities.",
      '3. {"kind":"delegate-dsh","label":string,"prompt":string,"title"?:string,"includeImages"?:boolean}',
      "   Creates a visible DSH main agent session (for deep research, coding, debugging, multi-step computer/repo tasks) and focuses DSH.",
      '4. {"kind":"clipboard-write","label":string,"text":string}',
      '   Writes text (e.g. "{{prev.text}}") to the macOS clipboard.',
      '5. {"kind":"open-app","label":string,"appId":string}',
      "   Opens/focuses an installed app from Installed Apps.",
      '6. {"kind":"toggle-floating","label":string,"appId":string}',
      "   Toggles an installed app\u2019s floating capsule/panel.",
      "",
      "Rules:",
      "- Always honor inputsHint if provided, and automatically add any missing collectors needed by the request.",
      '- Prefer action="workflow" whenever inputs or steps are used.',
      '- Keep label <= 20 characters, crisp and natural (e.g. "\u5212\u8BCD\u7FFB\u8BD1", "\u622A\u5C4F\u95EE AI", "\u4EA4\u7ED9 DSH \u6392\u67E5").',
      "- If existingBinding is provided, apply the user modification instruction cleanly on top of it."
    ].join("\n");
    const userPromptParts = [
      scope === "system" ? "Scope: System Universal Hotkey (can orchestrate ALL installed apps, direct AI, clipboard, and DSH delegation)" : `Scope: App Hotkey for ${ownerManifest.name} (${ownerManifest.id})`,
      `User Request: ${instruction}`,
      ...inputsHint.length > 0 ? [`User Pre-selected Input Sources (inputsHint): ${JSON.stringify(inputsHint)}`] : [],
      ...request?.existingBinding ? ["", "Existing Binding to Modify:", JSON.stringify(request.existingBinding, null, 2)] : [],
      "",
      "Installed Apps:",
      JSON.stringify(installedApps, null, 2),
      "",
      "Available Capabilities:",
      JSON.stringify(capCatalogForPrompt, null, 2)
    ];
    try {
      const llmRes = await this.deps.bridge.completeLlmDirect({
        role: "auxiliary",
        json: true,
        system: systemPrompt,
        prompt: userPromptParts.join("\n"),
        signal
      });
      const parsed = llmRes?.parsedJson && typeof llmRes.parsedJson === "object" && !Array.isArray(llmRes.parsedJson) ? llmRes.parsedJson : null;
      if (parsed) {
        const steps = sanitizeSteps(parsed.steps);
        const inputs = sanitizeInputs(parsed.inputs);
        const rawAction = parsed.action;
        const action = steps.length > 0 || inputs.length > 0 ? "workflow" : rawAction === "toggle-floating" || rawAction === "focus-app" || rawAction === "workflow" ? rawAction : "workflow";
        if (steps.length > 0 || action === "toggle-floating" || action === "focus-app") {
          const label = typeof parsed.label === "string" && parsed.label.trim() ? parsed.label.trim().slice(0, 20) : instruction.slice(0, 20);
          const summary = typeof parsed.summary === "string" && parsed.summary.trim() ? parsed.summary.trim().slice(0, 240) : steps.map((s) => s.label || s.kind || `${s.appId}/${s.action}`).join(" \u2192 ") || label;
          return { label, summary, action, inputs, steps, usedAi: true };
        }
      }
    } catch {
    }
    const lowerInstr = instruction.toLowerCase();
    const inferredInputs = [...inputsHint];
    const addInput = (src) => {
      if (!inferredInputs.includes(src)) inferredInputs.push(src);
    };
    if (/框选|选区|区域截屏|区域截图|region|area\s*shot/.test(lowerInstr)) {
      addInput("screenshot-region");
    } else if (/截屏|截图|当前屏幕|屏幕|screenshot|screen\s*capture/.test(lowerInstr)) {
      addInput("screenshot-screen");
    }
    if (/剪贴板|粘贴板|剪切板|clipboard/.test(lowerInstr)) {
      addInput("clipboard");
    }
    if (/划词|选中|选定|高亮文本|selection|selected/.test(lowerInstr)) {
      addInput("selection");
    }
    if (/语音|口述|说话|录音|voice|speak|dictat/.test(lowerInstr)) {
      addInput("voice");
    }
    if (/浮窗|输入|问\s*ai|提问|询问|对话|prompt|ask/.test(lowerInstr) && !inferredInputs.includes("voice")) {
      addInput("prompt");
    }
    const wantsDelegate = /交给\s*dsh|转入\s*dsh|深度研究|复现|排查|delegate|deep\s*research|debug\s*in\s*dsh/.test(
      lowerInstr
    );
    const wantsCopyResult = /复制到剪贴板|写入剪贴板|自动复制|拷贝结果|copy\s*(to\s*)?clipboard/.test(
      lowerInstr
    );
    const wantsAi = /翻译|总结|解释|润色|改写|提炼|分析|问答|问\s*ai|回答|translate|summarize|explain|polish|analy[sz]e|ask/.test(
      lowerInstr
    );
    const rawTokens = lowerInstr.split(/[\s,，。；;、/|+→\-:：()（）]+/).map((t) => t.trim()).filter((t) => t.length >= 2);
    const scoreCap = (cap) => {
      const hay = `${cap.appId} ${cap.appName} ${cap.action} ${cap.title ?? ""} ${cap.description}`.toLowerCase();
      let score = 0;
      for (const tok of rawTokens) {
        if (hay.includes(tok)) score += 3;
      }
      if (/搜索|查找|检索|search|find|query/.test(lowerInstr) && /search|find|query|搜索|检索/.test(hay)) {
        score += 5;
      }
      if (/打开|跳转|查看|定位|open|show|view/.test(lowerInstr) && /open|show|view|打开|定位/.test(hay)) {
        score += 5;
      }
      if (scope === "app" && cap.appId === ownerAppId) score += 1;
      return score;
    };
    const rankedCaps = [...callableCaps].map((cap) => ({ cap, score: scoreCap(cap) })).sort((a, b) => b.score - a.score);
    const strongCapMatches = rankedCaps.filter((r) => r.score >= 5).map((r) => r.cap);
    const buildContextTemplate = () => {
      const chunks = [];
      if (inferredInputs.includes("prompt") || inferredInputs.includes("voice")) {
        chunks.push("{{input.text}}");
      }
      if (inferredInputs.includes("selection")) {
        chunks.push("\u3010\u9009\u4E2D\u6587\u672C\u3011\n{{input.selection}}");
      }
      if (inferredInputs.includes("clipboard")) {
        chunks.push("\u3010\u526A\u8D34\u677F\u3011\n{{input.clipboard}}");
      }
      return chunks.join("\n\n");
    };
    const fallbackSteps = [];
    if (wantsDelegate) {
      const ctxPart = buildContextTemplate();
      fallbackSteps.push({
        kind: "delegate-dsh",
        label: "\u4EA4\u7ED9 DSH \u5904\u7406",
        title: instruction.slice(0, 20),
        prompt: ctxPart ? `${instruction}

${ctxPart}` : instruction,
        includeImages: true
      });
    } else if (strongCapMatches.length > 0 && !wantsAi) {
      const selected = strongCapMatches.slice(0, 2);
      if (selected.length === 2 && selected[0].mode === "ui-rpc" && selected[1].mode === "headless") {
        selected.reverse();
      }
      for (let index = 0; index < selected.length; index += 1) {
        const cap = selected[index];
        const input = {};
        const props = cap.inputSchema && typeof cap.inputSchema.properties === "object" && cap.inputSchema.properties ? cap.inputSchema.properties : {};
        if (index === 0 && "query" in props) {
          input.query = inferredInputs.includes("prompt") || inferredInputs.includes("voice") ? "{{input.text}}" : inferredInputs.includes("selection") ? "{{input.selection}}" : inferredInputs.includes("clipboard") ? "{{input.clipboard}}" : instruction;
        }
        if (index > 0 && "path" in props) {
          input.path = "{{prev.notes[0].path}}";
        }
        fallbackSteps.push({
          kind: "app-capability",
          appId: cap.appId,
          action: cap.action,
          input,
          label: cap.title || `${cap.appName} \xB7 ${cap.action}`
        });
      }
    } else if (wantsAi || inferredInputs.length > 0 || callableCaps.length === 0) {
      const ctxPart = buildContextTemplate();
      fallbackSteps.push({
        kind: "ai-prompt",
        label: "AI \u5904\u7406",
        prompt: ctxPart ? `${instruction}

${ctxPart}` : instruction,
        includeImages: true,
        showResult: !wantsCopyResult || inferredInputs.includes("prompt") || inferredInputs.includes("voice"),
        role: "primary"
      });
    } else {
      const firstCap = callableCaps[0];
      const input = {};
      const props = firstCap.inputSchema && typeof firstCap.inputSchema.properties === "object" && firstCap.inputSchema.properties ? firstCap.inputSchema.properties : {};
      if ("query" in props) input.query = instruction;
      fallbackSteps.push({
        kind: "app-capability",
        appId: firstCap.appId,
        action: firstCap.action,
        input,
        label: firstCap.title || `${firstCap.appName} \xB7 ${firstCap.action}`
      });
    }
    if (wantsCopyResult && !fallbackSteps.some((s) => s.kind === "clipboard-write")) {
      fallbackSteps.push({
        kind: "clipboard-write",
        label: "\u590D\u5236\u5230\u526A\u8D34\u677F",
        text: "{{prev.text}}"
      });
    }
    const conciseLabel = instruction.length > 20 ? `${instruction.slice(0, 19).trimEnd()}\u2026` : instruction;
    return {
      label: conciseLabel,
      summary: fallbackSteps.map((s) => s.label || s.kind || `${s.appId}/${s.action}`).join(" \u2192 "),
      action: "workflow",
      inputs: inferredInputs,
      steps: fallbackSteps,
      usedAi: false
    };
  }
};
_init4 = __decoratorStart(_a4);
__decorateElement(_init4, 1, "getHelperStatus", _getHelperStatus_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "ensureHelperInstalled", _ensureHelperInstalled_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "listHotkeys", _listHotkeys_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "setHotkey", _setHotkey_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "removeHotkey", _removeHotkey_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "openAppFloating", _openAppFloating_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "closeAppFloating", _closeAppFloating_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "testHotkey", _testHotkey_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "openHelperPermission", _openHelperPermission_dec, AppCenterHelperService);
__decorateElement(_init4, 1, "planHotkeyWorkflow", _planHotkeyWorkflow_dec, AppCenterHelperService);
__decoratorMetadata(_init4, AppCenterHelperService);
var _watchEvents_dec, _consumePendingNav_dec, _autoFixDiagnostics_dec, _runDiagnostics_dec, _openPathInFinder_dec, _syncVoiceRemote_dec, _resolveApproval_dec, _setDefaultCuaPolicy_dec, _setLlmMaxConcurrency_dec, _setAppModels_dec, _setPluginScopes_dec, _completeOnboarding_dec, _setMode_dec, _getState_dec, _a5, _init5;
var AppCenterSettingsService = class extends (_a5 = TypertRemoteService, _getState_dec = [Remote], _setMode_dec = [Remote], _completeOnboarding_dec = [Remote], _setPluginScopes_dec = [Remote], _setAppModels_dec = [Remote], _setLlmMaxConcurrency_dec = [Remote], _setDefaultCuaPolicy_dec = [Remote], _resolveApproval_dec = [Remote], _syncVoiceRemote_dec = [Remote], _openPathInFinder_dec = [Remote], _runDiagnostics_dec = [Remote], _autoFixDiagnostics_dec = [Remote], _consumePendingNav_dec = [Remote], _watchEvents_dec = [Remote({ mode: "stream" })], _a5) {
  constructor(ctx, deps) {
    super(ctx, "appCenterSettings", { namespace: "appCenterSettings" });
    __runInitializers(_init5, 5, this);
    __publicField(this, "deps");
    this.deps = deps;
  }
  async getState(signal) {
    const effectiveSignal = signal ?? new AbortController().signal;
    await reconcileDiskAppsAndNotify(this.deps);
    const bridgeHttpUrl = this.deps.bridge.getStatus()?.httpUrl;
    const hostSessions = await this.deps.registry.discoverAllHostSessions(
      this.deps.ctx,
      effectiveSignal
    );
    const [apps, activeBuilds, hubSessions, voice, appModelsRes, helperStatus] = await Promise.all([
      this.deps.registry.listAppSummaries(this.deps.ctx, bridgeHttpUrl),
      this.deps.registry.listActiveBuilds(this.deps.ctx, hostSessions, this.deps.liveActivity),
      this.deps.registry.listHubSessions(this.deps.ctx, hostSessions),
      getVoiceStatus(this.deps.ctx),
      resolveAppModelsState(this.deps.ctx, this.deps.registry),
      this.deps.helperManager ? this.deps.helperManager.getStatus() : Promise.resolve(void 0)
    ]);
    return {
      mode: this.deps.registry.getMode(),
      onboardingCompletedVersion: this.deps.registry.getOnboardingCompletedVersion(),
      currentOnboardingVersion: CURRENT_ONBOARDING_VERSION,
      pluginScopes: this.deps.registry.getPluginScopes(),
      appModels: appModelsRes.state,
      llmMaxConcurrency: this.deps.registry.getLlmMaxConcurrency(),
      llmQueue: this.deps.bridge.getLlmQueueStats(),
      builtinApps: listBuiltinApps(this.deps.registry),
      hotkeys: this.deps.registry.listHotkeys(),
      ...helperStatus ? { helper: helperStatus } : {},
      bridge: this.deps.bridge.getStatus(),
      apps,
      activeBuilds,
      hubSessions,
      pendingApprovals: this.deps.permissions.listPendingApprovals(),
      pendingNav: this.deps.registry.peekPendingNav(),
      speechAvailable: voice.sttAvailable,
      voice,
      paths: {
        appsDir: this.deps.registry.appsDir,
        applicationsDir: this.deps.registry.applicationsDir
      },
      defaultCuaPolicy: this.deps.registry.getDefaultCuaPolicy(),
      exposedCapabilities: this.deps.capabilities.listExposedCapabilities()
    };
  }
  async setMode(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/setMode");
    const mode = request?.mode;
    if (mode !== "ordinary" && mode !== "professional") {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid mode: expected "ordinary" or "professional".',
        { field: "mode" }
      );
    }
    const saved = this.deps.registry.setMode(mode);
    this.deps.events.push({ type: "state-invalidated", reason: "mode", timestamp: Date.now() });
    return { mode: saved };
  }
  async completeOnboarding(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/completeOnboarding");
    const mode = request?.mode;
    if (mode !== "ordinary" && mode !== "professional") {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid mode: expected "ordinary" or "professional".',
        { field: "mode" }
      );
    }
    const version = typeof request.version === "number" && Number.isFinite(request.version) && request.version >= 1 ? Math.floor(request.version) : CURRENT_ONBOARDING_VERSION;
    const scopes = normalizePluginScopes(
      request.pluginScopes && typeof request.pluginScopes === "object" ? request.pluginScopes : this.deps.registry.getPluginScopes()
    );
    const saved = this.deps.registry.completeOnboarding({ version, mode, pluginScopes: scopes });
    this.deps.onPluginScopesChanged?.(saved.pluginScopes);
    emitCordisEvent(this.deps.ctx, "app-center/plugin-scopes-changed", saved.pluginScopes);
    const now = Date.now();
    this.deps.events.push({
      type: "plugin-scopes-changed",
      pluginScopes: saved.pluginScopes,
      timestamp: now
    });
    this.deps.events.push({ type: "state-invalidated", reason: "onboarding", timestamp: now });
    return saved;
  }
  async setPluginScopes(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/setPluginScopes");
    const patch = request?.pluginScopes && typeof request.pluginScopes === "object" ? request.pluginScopes : {};
    const scopes = this.deps.registry.setPluginScopes(patch);
    this.deps.onPluginScopesChanged?.(scopes);
    emitCordisEvent(this.deps.ctx, "app-center/plugin-scopes-changed", scopes);
    this.deps.events.push({
      type: "plugin-scopes-changed",
      pluginScopes: scopes,
      timestamp: Date.now()
    });
    return { pluginScopes: scopes };
  }
  async setAppModels(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/setAppModels");
    const patch = {};
    if (request && "primary" in request) {
      patch.primary = request.primary === null ? null : parseModelSelection(request.primary) ?? null;
    }
    if (request && "auxiliary" in request) {
      patch.auxiliary = request.auxiliary === null ? null : parseModelSelection(request.auxiliary) ?? null;
    }
    this.deps.registry.setAppModelsConfig(patch);
    const { state: appModels } = await resolveAppModelsState(this.deps.ctx, this.deps.registry);
    this.deps.events.push({ type: "state-invalidated", reason: "app-models", timestamp: Date.now() });
    return { appModels };
  }
  async setLlmMaxConcurrency(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/setLlmMaxConcurrency");
    const rawVal = Number(request?.maxConcurrency);
    if (!Number.isFinite(rawVal)) {
      throw new RemoteError3("app-center/bad-request", "maxConcurrency must be a finite number.", {
        field: "maxConcurrency"
      });
    }
    const saved = this.deps.registry.setLlmMaxConcurrency(rawVal);
    const llmQueue = this.deps.bridge.setLlmMaxConcurrency(saved);
    this.deps.events.push({
      type: "state-invalidated",
      reason: "llm-concurrency",
      timestamp: Date.now()
    });
    return { llmMaxConcurrency: saved, llmQueue };
  }
  async setDefaultCuaPolicy(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/setDefaultCuaPolicy");
    const policy = request?.policy;
    if (policy !== "ask" && policy !== "deny") {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid policy: expected "ask" or "deny".',
        { field: "policy" }
      );
    }
    const saved = this.deps.registry.setDefaultCuaPolicy(policy);
    this.deps.events.push({ type: "state-invalidated", reason: "cua-policy", timestamp: Date.now() });
    return { defaultCuaPolicy: saved };
  }
  async resolveApproval(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/resolveApproval");
    const approvalId = typeof request?.approvalId === "string" ? request.approvalId.trim() : "";
    const decision = request?.decision;
    if (decision !== "allow_once" && decision !== "allow_always" && decision !== "deny") {
      throw new RemoteError3("app-center/bad-request", "Invalid approval decision.", {
        field: "decision"
      });
    }
    const resolved = this.deps.permissions.resolveApproval(approvalId, decision);
    if (!resolved) {
      throw new RemoteError3(
        "app-center/not-found",
        `Approval "${approvalId}" not found or already expired.`,
        { approvalId }
      );
    }
    return { ok: true };
  }
  async syncVoiceRemote(_signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/syncVoiceRemote");
    const result = await ensureRemoteVoiceCapabilities(this.deps.ctx);
    this.deps.events.push({ type: "state-invalidated", reason: "voice", timestamp: Date.now() });
    return { voice: result.voice };
  }
  async openPathInFinder(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/openPathInFinder");
    const target = request?.target;
    let resolvedPath = "";
    let reveal = false;
    if (target === "appsDir") {
      this.deps.registry.ensureDataDirs();
      resolvedPath = this.deps.registry.appsDir;
    } else if (target === "applicationsDir") {
      mkdirSync9(this.deps.registry.applicationsDir, { recursive: true });
      resolvedPath = this.deps.registry.applicationsDir;
    } else if (target === "appDir" || target === "bundle") {
      const appId = typeof request.appId === "string" ? request.appId.trim() : "";
      const manifest = this.deps.registry.readManifest(appId);
      if (!manifest) {
        throw new RemoteError3("app-center/not-found", `App not found: "${appId}"`, { appId });
      }
      if (target === "appDir") {
        resolvedPath = this.deps.registry.getAppDir(appId);
        if (!existsSync13(resolvedPath)) {
          throw new RemoteError3("app-center/not-found", `App directory not found: "${appId}"`, {
            appId
          });
        }
      } else {
        resolvedPath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir);
        if (!existsSync13(resolvedPath)) {
          throw new RemoteError3(
            "app-center/not-found",
            `App bundle is not installed yet for "${manifest.name}".`,
            { appId }
          );
        }
        reveal = true;
      }
    } else {
      throw new RemoteError3(
        "app-center/bad-request",
        'Invalid target: expected "appsDir", "applicationsDir", "appDir", or "bundle".',
        { field: "target" }
      );
    }
    if (this.deps.openInFinder) {
      await this.deps.openInFinder(resolvedPath, reveal);
    } else {
      const openArgs = reveal ? ["-R", resolvedPath] : [resolvedPath];
      await execFileAsync3("/usr/bin/open", openArgs);
    }
    return { opened: true, path: resolvedPath };
  }
  async runDiagnostics(_signal) {
    return await runDiagnostics({
      ctx: this.deps.ctx,
      registry: this.deps.registry,
      bridge: this.deps.bridge,
      shellBinaryPath: this.deps.shellBinaryPath
    });
  }
  async autoFixDiagnostics(request, _signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/autoFixDiagnostics");
    const checkIds = Array.isArray(request?.checkIds) ? request.checkIds.filter((x) => typeof x === "string") : void 0;
    return await autoFixDiagnostics(
      {
        ctx: this.deps.ctx,
        registry: this.deps.registry,
        bridge: this.deps.bridge,
        shellBinaryPath: this.deps.shellBinaryPath
      },
      checkIds
    );
  }
  async consumePendingNav(_signal) {
    assertOwnerRemote(this.ctx, "appCenterSettings/consumePendingNav");
    const nav = this.deps.registry.consumePendingNav();
    return { nav };
  }
  async *watchEvents(signal) {
    const fiberSignal = this.ctx.fiber?.signal;
    const combinedSignal = signal && fiberSignal ? AbortSignal.any([signal, fiberSignal]) : signal ?? fiberSignal;
    yield* this.deps.events.subscribe(combinedSignal);
  }
};
_init5 = __decoratorStart(_a5);
__decorateElement(_init5, 1, "getState", _getState_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "setMode", _setMode_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "completeOnboarding", _completeOnboarding_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "setPluginScopes", _setPluginScopes_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "setAppModels", _setAppModels_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "setLlmMaxConcurrency", _setLlmMaxConcurrency_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "setDefaultCuaPolicy", _setDefaultCuaPolicy_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "resolveApproval", _resolveApproval_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "syncVoiceRemote", _syncVoiceRemote_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "openPathInFinder", _openPathInFinder_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "runDiagnostics", _runDiagnostics_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "autoFixDiagnostics", _autoFixDiagnostics_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "consumePendingNav", _consumePendingNav_dec, AppCenterSettingsService);
__decorateElement(_init5, 1, "watchEvents", _watchEvents_dec, AppCenterSettingsService);
__decoratorMetadata(_init5, AppCenterSettingsService);
var AppCenterService = class extends Service {
  apps;
  builds;
  helper;
  settings;
  capabilitiesService;
  capabilities;
  events;
  deps;
  constructor(ctx, deps, domains) {
    super(ctx, "appCenter");
    this.deps = deps;
    this.apps = domains.apps;
    this.builds = domains.builds;
    this.helper = domains.helper;
    this.settings = domains.settings;
    this.capabilitiesService = domains.capabilitiesService;
    this.capabilities = deps.capabilities;
    this.events = deps.events;
  }
  completeLlm(options) {
    return this.deps.bridge.completeLlmDirect(options);
  }
  streamLlm(options, onChunk) {
    return this.deps.bridge.streamLlmDirect(options, onChunk);
  }
  registerInstallSourceProvider(provider) {
    this.deps.installSourceProviders.push(provider);
    return () => {
      const idx = this.deps.installSourceProviders.indexOf(provider);
      if (idx >= 0) this.deps.installSourceProviders.splice(idx, 1);
    };
  }
  registerLifecycleHook(hook) {
    this.deps.lifecycleHooks.push(hook);
    return () => {
      const idx = this.deps.lifecycleHooks.indexOf(hook);
      if (idx >= 0) this.deps.lifecycleHooks.splice(idx, 1);
    };
  }
  registerScreenshotAction(spec) {
    return this.deps.bridge.registerHostScreenshotAction(spec);
  }
  async registerAppPlugin(spec) {
    const result = syncPluginPackage(this.deps.registry, {
      packageName: spec.packageName,
      appId: spec.appId,
      upstreamDir: spec.upstreamDir,
      version: spec.version,
      name: spec.name,
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign,
      emitAppsChanged: (appId, reason) => {
        emitCordisEvent(this.deps.ctx, "app-center/apps-changed", { appId, reason });
        this.deps.events.push({
          type: "apps-changed",
          appId,
          reason,
          timestamp: Date.now()
        });
      }
    });
    await this.deps.capabilities.syncApp(spec.appId);
    const hotkeys = this.deps.registry.listHotkeys();
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys);
    this.deps.events.push({
      type: "hotkeys-changed",
      hotkeys,
      conflicts,
      timestamp: Date.now()
    });
    return result;
  }
};

// src/host/app-plugin.ts
import { resolve as resolve12 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
function resolveUpstreamDir(appDir) {
  if (appDir instanceof URL) {
    return resolve12(fileURLToPath2(appDir));
  }
  const str = String(appDir || "").trim();
  if (str.startsWith("file://")) {
    return resolve12(fileURLToPath2(new URL(str)));
  }
  return resolve12(str);
}
function defineAppPluginHost(options) {
  const packageName = String(options.packageName || "").trim();
  const appId = String(options.appId || "").trim();
  const version = String(options.version || "1.0.0").trim();
  const upstreamDir = resolveUpstreamDir(options.appDir);
  const displayName = typeof options.name === "string" && options.name.trim() ? options.name.trim() : void 0;
  const triggerRegister = (targetCtx) => {
    const appCenter = typeof targetCtx.get === "function" ? targetCtx.get("appCenter") : targetCtx.appCenter;
    if (!appCenter || typeof appCenter.registerAppPlugin !== "function") return;
    void Promise.resolve(
      appCenter.registerAppPlugin({
        packageName,
        appId,
        upstreamDir,
        version,
        ...displayName ? { name: displayName } : {}
      })
    ).catch((err) => {
      console.error(`[${packageName}] failed to sync app plugin "${appId}":`, err);
    });
  };
  return {
    name: packageName || `dsh-app-${appId}`,
    inject: ["appCenter"],
    apply(ctx) {
      if (process.platform !== "darwin") return;
      const hostCtx = ctx;
      if (typeof ctx.inject === "function") {
        ctx.inject(["appCenter"], (acCtx) => {
          triggerRegister(acCtx);
        });
        return;
      }
      triggerRegister(hostCtx);
    }
  };
}

// src/host/index.ts
function isManagedByTypertLoader(ctx) {
  const loader = ctx.get?.("loader");
  if (loader && typeof loader.entries === "function") {
    for (const entry of loader.entries()) {
      if (entry?.options?.name === "@deepseek-ai/dsh-typert-loader" && !entry.disabled) {
        return true;
      }
    }
  }
  const root = ctx[Context2.root];
  if (root?.registry && typeof root.registry.values === "function") {
    for (const runtime of root.registry.values()) {
      const rec = runtime;
      const pluginName = rec?.name ?? rec?.plugin?.name;
      if (pluginName === "@deepseek-ai/dsh-typert-loader" || pluginName === "typert-loader") {
        return true;
      }
    }
  }
  return false;
}
function normalizeForPrefixCheck(p) {
  const abs = resolve13(p);
  try {
    return existsSync14(abs) ? realpathSync9(abs) : abs;
  } catch {
    return abs;
  }
}
function isAppCenterAgent(registry, agent) {
  if (!agent || typeof agent !== "object") return false;
  const rec = agent;
  const sessionObj = rec.session && typeof rec.session === "object" ? rec.session : void 0;
  const configObj = rec.config && typeof rec.config === "object" ? rec.config : void 0;
  const headerObj = sessionObj?.header && typeof sessionObj.header === "object" ? sessionObj.header : void 0;
  const presetCandidates = [
    rec.preset,
    rec.agentPreset,
    rec.presetId,
    sessionObj?.agentPreset,
    sessionObj?.preset,
    configObj?.agentPreset,
    configObj?.preset,
    headerObj?.agentPreset
  ];
  for (const p of presetCandidates) {
    if (p === PRESET_ORDINARY_ID || p === PRESET_PROFESSIONAL_ID) {
      return true;
    }
  }
  const sessionIdCandidates = [rec.id, rec.sessionId, sessionObj?.id];
  for (const sid of sessionIdCandidates) {
    if (typeof sid === "string" && sid) {
      const tag = registry.getSessionTag(sid);
      if (tag) return tag.delegated !== true;
    }
  }
  const appsDirReal = normalizeForPrefixCheck(registry.appsDir);
  const cwdCandidates = [rec.cwd, sessionObj?.cwd, headerObj?.cwd];
  for (const cwd of cwdCandidates) {
    if (typeof cwd === "string" && cwd.trim()) {
      const realCwd = normalizeForPrefixCheck(cwd);
      if (realCwd === appsDirReal || realCwd.startsWith(appsDirReal + sep9)) {
        return true;
      }
    }
  }
  return false;
}
function isAppCenterPtcContext(registry, ptcCtx) {
  if (!ptcCtx || typeof ptcCtx !== "object") return false;
  const sids = [
    ptcCtx.sessionId,
    ptcCtx.spec?.sessionId,
    ptcCtx.spec?.sandboxPolicy?.sessionId,
    ptcCtx.spec?.stateOwner?.sessionId,
    ptcCtx.spec?.stateOwner?.session?.id
  ];
  for (const sid of sids) {
    if (typeof sid === "string" && sid) {
      const tag = registry.getSessionTag(sid);
      if (tag) return tag.delegated !== true;
    }
  }
  const appsDirReal = normalizeForPrefixCheck(registry.appsDir);
  const paths = [ptcCtx.spec?.cwd, ptcCtx.spec?.sandboxPolicy?.workspaceRoot];
  for (const p of paths) {
    if (typeof p === "string" && p.trim()) {
      const realP = normalizeForPrefixCheck(p);
      if (realP === appsDirReal || realP.startsWith(appsDirReal + sep9)) {
        return true;
      }
    }
  }
  return false;
}
var name = "dsh-app-center";
function createNativeApprovalPrompter(pluginRoot) {
  const shellBin = join13(pluginRoot, "native", "bin", "dsh-app-shell");
  return (request, onDecision) => {
    if (process.platform !== "darwin" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || !existsSync14(shellBin)) {
      return void 0;
    }
    const payload = {
      approvalId: request.approvalId,
      appId: request.appId,
      appName: request.appName,
      capability: request.capability,
      action: request.action,
      summary: request.summary,
      timeoutMs: Math.max(5e3, request.expiresAt - Date.now())
    };
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    const child = spawn4(shellBin, ["--approval-dialog", "--approval-payload", encoded], {
      stdio: ["ignore", "pipe", "ignore"]
    });
    let out = "";
    child.stdout?.on("data", (chunk) => {
      out += typeof chunk === "string" ? chunk : chunk.toString("utf8");
    });
    child.once("exit", () => {
      try {
        const parsed = JSON.parse(out.trim());
        if (parsed.decision === "allow_once" || parsed.decision === "allow_always" || parsed.decision === "deny") {
          onDecision(parsed.decision);
        }
      } catch {
      }
    });
    return () => {
      try {
        if (!child.killed) child.kill("SIGTERM");
      } catch {
      }
    };
  };
}
function createLifecycleAbortController(ctx) {
  const controller = new AbortController();
  const fiberSignal = ctx.fiber?.signal;
  if (fiberSignal?.aborted) {
    controller.abort(fiberSignal.reason);
    return { controller, detach: () => {
    } };
  }
  const onAbort = () => {
    if (!controller.signal.aborted) {
      controller.abort(fiberSignal?.reason);
    }
  };
  fiberSignal?.addEventListener("abort", onAbort, { once: true });
  return {
    controller,
    detach: () => {
      fiberSignal?.removeEventListener("abort", onAbort);
    }
  };
}
function emitCordisEvent2(ctx, event, ...args) {
  const emitter = ctx.emit;
  if (typeof emitter === "function") {
    try {
      emitter.call(ctx, event, ...args);
    } catch {
    }
  }
}
function mountAppCenterServices(ctx, options = {}) {
  const hostCtx = ctx;
  const registry = options.registry ?? new AppRegistry();
  const installer = options.installer ?? new AppInstaller(registry);
  const helperManager = options.helperManager ?? new HelperManager({
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot
  });
  const liveActivity = options.liveActivity ?? new LiveActivityTracker();
  const disposeActivity = liveActivity.attach(hostCtx);
  const events = new AppCenterEventHub();
  const permissions = options.permissions ?? new PermissionManager(registry, {
    externalPrompter: createNativeApprovalPrompter(registry.pluginRoot)
  });
  const bridge = options.bridge ?? new CapabilityBridge(hostCtx, registry, permissions, {
    liveActivity,
    helperManager,
    onPendingNav: (nav) => {
      emitCordisEvent2(hostCtx, "app-center/pending-nav", nav);
      events.push({ type: "pending-nav", nav, timestamp: Date.now() });
    },
    onHotkeyTriggered: (payload) => {
      emitCordisEvent2(hostCtx, "app-center/hotkey-triggered", payload);
    },
    onHiddenSessionsChanged: (sessionIds) => {
      emitCordisEvent2(hostCtx, "app-center/hidden-sessions-changed", sessionIds);
      events.push({ type: "hidden-sessions-changed", sessionIds, timestamp: Date.now() });
    },
    onOpenSession: (payload) => {
      emitCordisEvent2(hostCtx, "app-center/open-session", payload);
      events.push({
        type: "open-session",
        sessionId: payload.sessionId,
        ...payload.appId ? { appId: payload.appId } : {},
        ...payload.title ? { title: payload.title } : {},
        ...payload.cwd ? { cwd: payload.cwd } : {},
        timestamp: Date.now()
      });
    },
    onDelegatedSessionCreated: (session) => {
      emitCordisEvent2(hostCtx, "app-center/delegated-session-created", session);
      events.push({
        type: "delegated-session-created",
        session,
        timestamp: Date.now()
      });
    }
  });
  const capabilities = new AppCapabilitiesManager({
    ctx: hostCtx,
    registry,
    bridge,
    delegateSessionForApp: (appId, opts) => bridge.delegateSessionForApp(appId, opts),
    hasActiveEventSubscribers: () => events.hasSubscribers(),
    emitNavigateApp: (appId, reason) => {
      emitCordisEvent2(hostCtx, "app-center/navigate-app", { appId, reason });
      events.push({ type: "navigate-app", appId, reason, timestamp: Date.now() });
    },
    onCapabilitiesChanged: (appId, caps) => {
      emitCordisEvent2(hostCtx, "app-center/capabilities-changed", { appId, capabilities: caps });
      events.push({
        type: "capabilities-changed",
        ...appId ? { appId } : {},
        capabilities: caps,
        timestamp: Date.now()
      });
    },
    launchBundle: options.launchBundle,
    shellBinaryPath: options.shellBinaryPath,
    skipCodesign: options.skipCodesign,
    wakeTimeoutMs: options.wakeTimeoutMs
  });
  bridge.setCapabilitiesProvider(capabilities);
  const unsubApprovalChange = permissions.onChange((pendingApprovals) => {
    events.push({ type: "approvals-changed", pendingApprovals, timestamp: Date.now() });
  });
  const unsubApprovalReq = permissions.onApprovalRequested((req) => {
    emitCordisEvent2(hostCtx, "app-center/approval-requested", req);
  });
  const deps = {
    ctx: hostCtx,
    registry,
    permissions,
    bridge,
    capabilities,
    events,
    helperManager,
    installer,
    liveActivity,
    shellBinaryPath: options.shellBinaryPath,
    skipCodesign: options.skipCodesign,
    onPluginScopesChanged: options.onPluginScopesChanged,
    openInFinder: options.openInFinder,
    pickLocalInstallPath: options.pickLocalInstallPath,
    quitRunningApp: options.quitRunningApp,
    launchBundle: options.launchBundle,
    openBuildPanel: options.openBuildPanel,
    installSourceProviders: [],
    lifecycleHooks: []
  };
  const apps = new AppCenterAppsService(ctx, deps);
  const builds = new AppCenterBuildsService(ctx, deps);
  const helper = new AppCenterHelperService(ctx, deps);
  const settings = new AppCenterSettingsService(ctx, deps);
  const capabilitiesService = new AppCenterCapabilitiesService(ctx, deps);
  const appCenter = new AppCenterService(ctx, deps, {
    apps,
    builds,
    helper,
    settings,
    capabilitiesService
  });
  ctx.inject(["typert"], (typertCtx) => {
    const typert = typertCtx.get("typert");
    if (!typert || typeof typert.register !== "function") return;
    if (isManagedByTypertLoader(typertCtx)) return;
    if (typeof typert.getPackage === "function" && typert.getPackage(TYPERT.package, "host")) {
      return;
    }
    typert.register(TYPERT);
  });
  const startupLifecycle = createLifecycleAbortController(ctx);
  void (async () => {
    if (startupLifecycle.controller.signal.aborted) return;
    await capabilities.syncAll();
  })().catch((err) => {
    if (!startupLifecycle.controller.signal.aborted) {
      console.error("[dsh-app-center] failed to sync per-app capabilities:", err);
    }
  });
  let disposePromise = null;
  const dispose = () => {
    if (disposePromise) return disposePromise;
    disposePromise = (async () => {
      startupLifecycle.detach();
      if (!startupLifecycle.controller.signal.aborted) {
        startupLifecycle.controller.abort();
      }
      unsubApprovalChange();
      unsubApprovalReq();
      events.dispose();
      disposeActivity();
      installer.dispose();
      helperManager.dispose();
      permissions.dispose();
      await capabilities.dispose();
      await bridge.stop();
    })();
    return disposePromise;
  };
  return {
    registry,
    installer,
    helperManager,
    permissions,
    bridge,
    capabilities,
    events,
    liveActivity,
    apps,
    builds,
    helper,
    settings,
    capabilitiesService,
    appCenter,
    dispose
  };
}
function apply(ctx) {
  if (process.platform !== "darwin") {
    return;
  }
  const hostCtx = ctx;
  let activeBetterAskSvc = null;
  let activeBetterPtcSvc = null;
  const applyBetterAskScope = (registry, svc, scopes) => {
    if (!svc?.setSessionScopeFilter) return;
    if (scopes.betterAsk === "all") {
      svc.setSessionScopeFilter(null);
    } else {
      svc.setSessionScopeFilter((agent) => isAppCenterAgent(registry, agent));
    }
  };
  const applyBetterPtcScope = (registry, svc, scopes) => {
    if (!svc?.setScopeFilter) return;
    if (scopes.betterPtc === "all") {
      svc.setScopeFilter(null);
    } else {
      svc.setScopeFilter((ptcCtx) => isAppCenterPtcContext(registry, ptcCtx));
    }
  };
  const runtime = mountAppCenterServices(ctx, {
    onPluginScopesChanged: (scopes) => {
      applyBetterAskScope(runtime.registry, activeBetterAskSvc, scopes);
      applyBetterPtcScope(runtime.registry, activeBetterPtcSvc, scopes);
    }
  });
  const visualHookDisposers = [];
  const bindVisualPresetsAndScope = (targetCtx) => {
    const askSvc = getHostService(targetCtx, "betterAskUser");
    if (!askSvc) return;
    activeBetterAskSvc = askSvc;
    applyBetterAskScope(runtime.registry, askSvc, runtime.registry.getPluginScopes());
    if (askSvc.requireVisualForPreset) {
      const d1 = askSvc.requireVisualForPreset(PRESET_ORDINARY_ID, {
        required: true,
        descriptionHint: "App Center ordinary creation mode: save lightweight interactive HTML prototype files under prototypes/*.html and attach visualPath on questions or options."
      });
      const d2 = askSvc.requireVisualForPreset(PRESET_PROFESSIONAL_ID, {
        required: true,
        descriptionHint: "App Center professional creation mode: save lightweight HTML prototype files under prototypes/*.html and attach visualPath when confirming UI/layout options."
      });
      if (typeof d1 === "function") visualHookDisposers.push(d1);
      if (typeof d2 === "function") visualHookDisposers.push(d2);
    }
  };
  const bindBetterPtcScope = (targetCtx) => {
    const ptcSvc = getHostService(targetCtx, "betterPtc");
    if (!ptcSvc) return;
    activeBetterPtcSvc = ptcSvc;
    applyBetterPtcScope(runtime.registry, ptcSvc, runtime.registry.getPluginScopes());
  };
  ctx.inject(["betterAskUser"], (askCtx) => {
    bindVisualPresetsAndScope(askCtx);
    askCtx.effect(() => () => {
      if (activeBetterAskSvc) {
        try {
          activeBetterAskSvc.setSessionScopeFilter?.(null);
        } catch {
        }
        activeBetterAskSvc = null;
      }
      for (const dispose of visualHookDisposers.splice(0)) {
        try {
          dispose();
        } catch {
        }
      }
    }, "app-center:betterAskUser-scope");
  });
  ctx.inject(["betterPtc"], (ptcCtx) => {
    bindBetterPtcScope(ptcCtx);
    ptcCtx.effect(() => () => {
      if (activeBetterPtcSvc) {
        try {
          activeBetterPtcSvc.setScopeFilter?.(null);
        } catch {
        }
        activeBetterPtcSvc = null;
      }
    }, "app-center:betterPtc-scope");
  });
  bindRemoteVoiceSetup(hostCtx);
  const bootstrapLifecycle = createLifecycleAbortController(ctx);
  const bootstrapSignal = bootstrapLifecycle.controller.signal;
  void (async () => {
    if (bootstrapSignal.aborted) return;
    const status = await runtime.bridge.start(bootstrapSignal);
    if (!status?.running || bootstrapSignal.aborted) return;
    const { hotkeys } = runtime.registry.syncAllAppDefaultHotkeys();
    if (process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || bootstrapSignal.aborted) return;
    const rt = await runtime.helperManager.ensureRunning({ signal: bootstrapSignal }).catch(() => null);
    if (rt && hotkeys.length > 0 && !bootstrapSignal.aborted) {
      await runtime.helperManager.syncHotkeys(hotkeys, { signal: bootstrapSignal }).catch(() => {
      });
    }
  })().catch((err) => {
    if (!bootstrapSignal.aborted) {
      console.error("[dsh-app-center] failed to start capability bridge:", err);
    }
  });
  ctx.effect(() => async () => {
    bootstrapLifecycle.detach();
    if (!bootstrapLifecycle.controller.signal.aborted) {
      bootstrapLifecycle.controller.abort();
    }
    try {
      activeBetterAskSvc?.setSessionScopeFilter?.(null);
    } catch {
    }
    try {
      activeBetterPtcSvc?.setScopeFilter?.(null);
    } catch {
    }
    activeBetterAskSvc = null;
    activeBetterPtcSvc = null;
    for (const dispose of visualHookDisposers.splice(0)) {
      try {
        dispose();
      } catch {
      }
    }
    await runtime.dispose();
  }, "app-center:lifecycle");
}
function packageAppById(appId, options) {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot
  });
  const manifest = registry.readManifest(appId);
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`);
  }
  const appDir = registry.getAppDir(appId);
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  const appToken = registry.getOrCreateToken(appId);
  if (options?.relaunch) {
    const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
    quitRunningApp(manifest.id, existingBundlePath);
  }
  const packed = packageApp(appDir, manifest, appToken, {
    applicationsDir: registry.applicationsDir,
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot,
    shellBinaryPath: options?.shellBinaryPath
  });
  if (options?.relaunch) {
    launchBundle(packed.bundlePath);
    return { ...packed, relaunched: true, built: buildRes.ran };
  }
  return { ...packed, built: buildRes.ran };
}
function reloadAppUiById(appId, options) {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot
  });
  const manifest = registry.readManifest(appId);
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`);
  }
  const appDir = registry.getAppDir(appId);
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  syncSdkFiles(registry.pluginRoot, [join13(appDir, "sdk")]);
  const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
  const res = reloadRunningAppUi(manifest.id, bundlePath);
  return { appId: manifest.id, bundlePath, ...res, built: buildRes.ran };
}
export {
  AppCapabilitiesManager,
  AppCenterAppsService,
  AppCenterBuildsService,
  AppCenterCapabilitiesService,
  AppCenterEventHub,
  AppCenterHelperService,
  AppCenterService,
  AppCenterSettingsService,
  AppInstaller,
  AppRegistry,
  AsyncConcurrencyQueue,
  CapabilityBridge,
  DELEGATE_TO_DSH_TOOL_NAME,
  HELPER_BUNDLE_ID,
  HelperManager,
  LiveActivityTracker,
  PermissionManager,
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  SDK_SYNC_FILES,
  TYPERT,
  TYPERT_REMOTE,
  UPSTREAM_META_FILENAME,
  apply,
  assertSafePublicUrl,
  autoFixDiagnostics,
  bindRemoteVoiceSetup,
  buildHelperInfoPlist,
  buildInfoPlist,
  buildThreeWayUpgradePrompt,
  compareSemver,
  defineAppPluginHost,
  detectWorkingCopyModifications,
  ensureAppBundleScaffolding,
  ensureAppGitRepo,
  ensureAppGitignore,
  ensureRemoteStt,
  ensureRemoteTts,
  ensureRemoteVoiceCapabilities,
  extractArchiveSafely,
  extractSanitizedToolDetail,
  findRunningAppPids,
  getBundleIdentifier,
  getBundlePath,
  getVoiceStatus,
  injectEmbedBootstrapScript,
  installBuiltinApp,
  isAppCenterAgent,
  isAppCenterPtcContext,
  isPrivateOrReservedIp,
  jsonSchemaToZod,
  launchBundle,
  listBuiltinApps,
  mountAppCenterServices,
  name,
  netFetchProxy,
  normalizeSvgForIcon,
  packageApp,
  packageAppById,
  parseGitHubLocation,
  parseNpmSpec,
  parseStrictJsonOutput,
  pickLocalInstallPathMacOS,
  quitRunningApp,
  readBuiltinAppManifest,
  readUpstreamMeta,
  readVisualHtmlFile,
  registerLocalAppBundleWithDsh,
  reloadAppUiById,
  reloadRunningAppUi,
  resetAppToUpstream,
  resolveAppModelsState,
  resolveDefaultAppModels,
  resolveJailedFile,
  resolveWorkflowTemplate,
  runAppBuildIfPresent,
  runDiagnostics,
  sanitizeJsonSchema,
  syncPluginPackage,
  syncSdkFiles,
  toDshToolJsonSchema,
  uninstallBundle,
  unregisterAppBundleFromDsh,
  validateArchiveEntries
};
