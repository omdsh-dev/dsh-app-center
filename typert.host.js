/* Built from src/shared/typert-host-entry.ts by scripts/build.mjs — do not edit directly. */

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
var SmartRecommendationCategorySchema = z.enum(["compose", "modify", "build"]);
var SmartRecommendationIconKindSchema = z.enum([
  "layers",
  "zap",
  "pencil",
  "inbox",
  "mic",
  "compass",
  "book",
  "timer",
  "folder",
  "sparkles"
]);
var SmartRecommendationDtoSchema = z.object({
  id: z.string(),
  category: SmartRecommendationCategorySchema,
  iconKind: SmartRecommendationIconKindSchema,
  title: z.string(),
  description: z.string(),
  badge: z.string(),
  actionLabel: z.string().optional(),
  prompt: z.string(),
  appIds: z.array(z.string())
});
var GenerateSmartRecommendationsRequestSchema = z.object({
  locale: z.enum(["zh", "en"]).optional(),
  refresh: z.boolean().optional(),
  recentHint: z.string().optional(),
  excludeTitles: z.array(z.string()).optional()
});
var GenerateSmartRecommendationsResultSchema = z.object({
  items: z.array(SmartRecommendationDtoSchema),
  usedAi: z.boolean(),
  generatedAt: z.string()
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
    "appCenterApps/generateSmartRecommendations": unaryWithRequest(
      "appCenterApps",
      "generateSmartRecommendations",
      "Generate personalized AI-powered smart recommendation cards tailored to installed apps and recent hub context.",
      GenerateSmartRecommendationsRequestSchema,
      GenerateSmartRecommendationsResultSchema,
      { acceptsUndefined: true }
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
export {
  TYPERT,
  TYPERT as default
};
