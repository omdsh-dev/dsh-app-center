/**
 * Zod v4 schemas with `.describe()` metadata for all dsh-app-center domain types,
 * Typert Remote method inputs/outputs, and real-time stream events.
 */
import { z } from 'zod'

export function toJsonSchema(schema: z.ZodType): Record<string, unknown> {
  return z.toJSONSchema(schema, { unrepresentable: 'any' }) as Record<string, unknown>
}

/* ---------------- Core Domain Schemas ---------------- */

export const UserModeSchema = z
  .enum(['ordinary', 'professional'])
  .describe('App Center user experience mode (ordinary or professional).')

export const AppCapabilityKeySchema = z
  .enum(['agent', 'stt', 'tts', 'cua', 'schedule', 'mcp', 'skills', 'workspace'])
  .describe('One capability key declared by an App Center application.')

export const AppCapabilitiesSchema = z
  .object({
    agent: z.boolean().describe('Access to DSH Agent sessions and direct LLM calls.'),
    stt: z.boolean().describe('Access to speech-to-text transcription and Helper recording.'),
    tts: z.boolean().describe('Access to text-to-speech synthesis.'),
    cua: z.boolean().describe('Access to Computer Use Automation (high-risk, policy-gated).'),
    schedule: z.boolean().describe('Access to scheduled jobs.'),
    mcp: z.boolean().describe('Access to MCP servers.'),
    skills: z.boolean().describe('Access to installed DSH skills.'),
    workspace: z.boolean().describe('Access to jailed workspace filesystem helpers.'),
  })
  .describe('Full capability flags for an App Center application.')

export const PartialAppCapabilitiesSchema = AppCapabilitiesSchema.partial().describe(
  'Partial capability flags patch.',
)

export const CuaPolicySchema = z
  .enum(['ask', 'allow_always', 'deny'])
  .describe('Per-app Computer Use approval policy.')

export const DefaultCuaPolicySchema = z
  .enum(['ask', 'deny'])
  .describe('Global default Computer Use approval policy.')

export const AppFormFactorSchema = z
  .enum(['window', 'floating', 'tray'])
  .describe('Primary UI form factor of the app.')

export const AppDisplayModeSchema = z
  .enum(['sidebar', 'app', 'both', 'floating'])
  .describe('Where the app is presented: DSH sidebar, standalone .app, both, or floating/hotkey-only.')

export const AppSourceKindSchema = z
  .enum(['created', 'builtin', 'github', 'npm', 'archive', 'local'])
  .describe('Origin kind of an installed application.')

export const InstallSourceTypeSchema = z
  .enum(['github', 'npm', 'archive', 'local'])
  .describe('External installation source kind.')

export const PluginScopeModeSchema = z
  .enum(['all', 'app-center-only'])
  .describe('Activation scope for bundled companion plugins.')

export const PluginScopesSchema = z
  .object({
    betterPtc: PluginScopeModeSchema.describe('Scope for dsh-better-ptc.'),
    betterAsk: PluginScopeModeSchema.describe('Scope for dsh-better-ask-user.'),
    visualChat: PluginScopeModeSchema.optional().describe('Legacy visual chat scope.'),
  })
  .describe('Dynamic scope configuration for companion plugins.')

export const HotkeyScopeSchema = z
  .enum(['system', 'app'])
  .describe('Hotkey tier: system-wide universal shortcut or app-scoped shortcut.')

export const HotkeyInputSourceSchema = z
  .enum([
    'prompt',
    'screenshot-screen',
    'screenshot-region',
    'clipboard',
    'selection',
    'voice',
  ])
  .describe('Pre-input collector executed before a global hotkey workflow.')

export const HotkeyWorkflowStepKindSchema = z
  .enum([
    'app-capability',
    'ai-prompt',
    'delegate-dsh',
    'clipboard-write',
    'open-app',
    'toggle-floating',
  ])
  .describe('Execution kind of one composable hotkey workflow step.')

export const HelperPermissionKindSchema = z
  .enum(['microphone', 'screen-recording', 'accessibility'])
  .describe('Unified macOS TCC permission hosted by DSH App Center Helper.app.')

export const GlobalHotkeyActionSchema = z
  .enum(['toggle-floating', 'focus-app', 'workflow', 'custom'])
  .describe('Action triggered by a centralized global shortcut.')

export const HotkeyWorkflowStepSchema = z
  .object({
    kind: HotkeyWorkflowStepKindSchema.optional().describe(
      'Step execution kind (defaults to app-capability when omitted).',
    ),
    appId: z.string().min(1).optional().describe('Target app identifier.'),
    action: z.string().min(1).optional().describe('Target capability action name.'),
    input: z
      .record(z.string(), z.unknown())
      .optional()
      .describe('Optional JSON input object; supports {{input.*}}, {{prev.*}}, and {{steps[i].*}} templates.'),
    prompt: z
      .string()
      .optional()
      .describe('Prompt template for ai-prompt or delegate-dsh steps.'),
    systemPrompt: z
      .string()
      .optional()
      .describe('Optional system prompt for ai-prompt steps.'),
    includeImages: z
      .boolean()
      .optional()
      .describe('Include collected images in ai-prompt or delegate-dsh (default true).'),
    showResult: z
      .boolean()
      .optional()
      .describe('Stream ai-prompt result to the floating runner UI (default true).'),
    role: z
      .enum(['primary', 'auxiliary'])
      .optional()
      .describe('Model role for ai-prompt steps (default primary).'),
    title: z
      .string()
      .optional()
      .describe('Optional visible DSH session title for delegate-dsh steps.'),
    text: z
      .string()
      .optional()
      .describe('Text template to write for clipboard-write steps.'),
    label: z.string().optional().describe('Human-readable label for this workflow step.'),
  })
  .describe('One composable step in a global hotkey workflow.')

export const HotkeyPreCaptureModeSchema = z
  .enum(['region', 'screen'])
  .describe('Optional native screenshot capture executed before opening the app floating window.')

export const GlobalHotkeyBindingSchema = z
  .object({
    id: z.string().min(1).describe('Stable hotkey binding identifier.'),
    scope: HotkeyScopeSchema.optional().describe(
      'Hotkey scope tier (defaults to system when appId is __system__, else app).',
    ),
    appId: z.string().min(1).describe('Owning app identifier, or __system__ for universal hotkeys.'),
    shortcut: z.string().min(1).describe('Accelerator chord, e.g. CommandOrControl+Shift+Space.'),
    action: GlobalHotkeyActionSchema,
    label: z.string().describe('Human-readable label for Settings UI.'),
    enabled: z.boolean().describe('Whether this shortcut is actively registered in Helper.'),
    preCapture: HotkeyPreCaptureModeSchema.optional(),
    builtin: z
      .boolean()
      .optional()
      .describe('True for app.json default hotkeys (cannot be deleted, only disabled/rebound/reset).'),
    defaultShortcut: z
      .string()
      .optional()
      .describe('Original default shortcut declared in app.json for reset.'),
    prompt: z
      .string()
      .optional()
      .describe('Optional natural-language prompt describing a user-created workflow shortcut.'),
    inputs: z
      .array(HotkeyInputSourceSchema)
      .optional()
      .describe('Composable pre-input collectors executed before workflow steps.'),
    steps: z
      .array(HotkeyWorkflowStepSchema)
      .optional()
      .describe('Sequential mixed workflow steps when action is workflow.'),
  })
  .describe('One centralized global hotkey binding managed by DSH App Center Helper.')

export const HotkeyConflictInfoSchema = z
  .object({
    id: z.string().describe('Conflicting binding identifier.'),
    shortcut: z.string().describe('Conflicting accelerator chord.'),
    error: z.string().describe('Human-readable conflict description.'),
  })
  .describe('Conflict reported while validating or registering a global shortcut.')

export const HelperStatusInfoSchema = z
  .object({
    installed: z.boolean().describe('Whether DSH App Center Helper.app is installed.'),
    running: z.boolean().describe('Whether the Helper process is currently alive.'),
    pid: z.number().optional().describe('Helper process PID.'),
    port: z.number().optional().describe('Helper local HTTP control port.'),
    bundlePath: z.string().describe('Filesystem path of DSH App Center Helper.app.'),
    binarySha: z.string().optional().describe('SHA-256 of the installed Helper binary.'),
    micPermission: z
      .enum(['authorized', 'denied', 'notDetermined', 'unknown'])
      .optional()
      .describe('macOS microphone TCC permission state of Helper.'),
    screenRecordingGranted: z
      .boolean()
      .optional()
      .describe('Whether Helper has macOS Screen Recording permission.'),
    accessibilityTrusted: z
      .boolean()
      .optional()
      .describe('Whether Helper is trusted for macOS Accessibility.'),
    hotkeys: z.array(z.string()).optional().describe('Currently registered shortcut IDs.'),
    floatingPanels: z.array(z.string()).optional().describe('App IDs with open floating panels.'),
    hotkeyConflicts: z.array(HotkeyConflictInfoSchema).optional(),
    error: z.string().optional(),
  })
  .describe('Runtime status of the single persistent DSH App Center Helper.app.')

export const AppSourceMetadataSchema = z
  .object({
    kind: AppSourceKindSchema,
    location: z.string().optional(),
    ref: z.string().optional(),
    subpath: z.string().optional(),
    version: z.string().optional(),
    builtinId: z.string().optional(),
    installedAt: z.string().optional(),
    updatedAt: z.string().optional(),
  })
  .describe('Provenance metadata describing where an app came from.')

export const AppProvidedActionModeSchema = z
  .enum(['headless', 'ui-rpc'])
  .describe('Execution mode: isolated Node headless script or live UI WebSocket RPC.')

export const AppProvidedActionWakeModeSchema = z
  .enum(['auto', 'sidebar', 'floating', 'app', 'none'])
  .describe('How App Center wakes an offline ui-rpc app before dispatching.')

export const AppProvidedActionUiContextSchema = z
  .enum(['screenshot', 'file', 'text'])
  .describe('Contextual UI surface where this capability can be presented as a quick action.')

export const AppProvidedActionScreenshotMetaSchema = z
  .object({
    label: z.string().optional().describe('Short label shown on the screenshot quick-action bar.'),
    description: z.string().optional().describe('Tooltip or subtitle explaining the screenshot quick action.'),
    imageParam: z.string().optional().describe('Target input property name receiving imagePath or imageDataUrl.'),
    textParam: z.string().optional().describe('Target input property name receiving prompt or ocrText.'),
    category: z.string().optional().describe('Optional grouping category for the screenshot quick action.'),
  })
  .describe('Presentation and parameter mapping metadata for screenshot quick actions.')

export const ActionExposureFlagsSchema = z
  .object({
    allowOtherApps: z.boolean().describe('Allow other App Center APPs to discover and invoke this capability.'),
    allowDsh: z.boolean().describe('Register this capability as an independent DSH Agent tool (default false).'),
    allowPlugins: z.boolean().describe('Expose this capability to other DSH plugins via appCenterCapabilities.'),
  })
  .describe('Per-capability exposure policy flags.')

export const ActionExposurePatchSchema = ActionExposureFlagsSchema.partial().describe(
  'Partial update to a capability action’s exposure flags.',
)

export const CallOtherAppsScopeSchema = z
  .enum(['all', 'selected'])
  .describe('Whether an APP may call all enabled target APPs or only selected target APPs/actions.')

export const AppAllowedTargetSchema = z
  .object({
    appId: z.string().min(1).describe('Allowed target app identifier.'),
    actions: z
      .array(z.string().min(1))
      .optional()
      .describe('Optional specific action allowlist; omit or leave empty to cover the whole target app.'),
  })
  .describe('One target entry in a 2-level caller allowlist.')

export const ResolvedAppCapabilityPolicySchema = z
  .object({
    appId: z.string().min(1).describe('Target app identifier.'),
    actions: z.record(z.string(), ActionExposureFlagsSchema).describe('Resolved exposure flags per declared action.'),
    allowCallOtherApps: z.boolean().describe('Whether this app is allowed to invoke capabilities exposed by other apps.'),
    callOtherAppsScope: CallOtherAppsScopeSchema,
    allowedTargets: z.array(AppAllowedTargetSchema).describe('Target allowlist when callOtherAppsScope is selected.'),
    allowDshDelegation: z.boolean().describe('Whether this app is allowed to delegate heavy research tasks to DSH main sessions.'),
  })
  .describe('Complete resolved capability exposure & outbound delegation policy for one app.')

export const AppProvidedActionSchema = z
  .object({
    name: z.string().min(1).describe('Action method name exposed by this app.'),
    title: z.string().optional().describe('Optional human-readable friendly label.'),
    description: z.string().describe('Human and agent-readable description of what the action does.'),
    mode: AppProvidedActionModeSchema,
    handler: z
      .string()
      .optional()
      .describe('Relative path inside appDir to the headless Node script (required for headless).'),
    wakeMode: AppProvidedActionWakeModeSchema.optional(),
    timeoutMs: z.number().int().positive().max(60_000).optional().describe('Timeout in milliseconds.'),
    inputSchema: z.record(z.string(), z.unknown()).describe('JSON Schema for the action input.'),
    outputSchema: z
      .record(z.string(), z.unknown())
      .optional()
      .describe('Optional JSON Schema for the action output.'),
    readOnly: z.boolean().optional().describe('Whether the action is side-effect free.'),
    allowOtherApps: z.boolean().optional().describe('Default exposure to other App Center apps (default true).'),
    allowDsh: z.boolean().optional().describe('Default exposure as a DSH Agent tool (default false).'),
    allowPlugins: z.boolean().optional().describe('Default exposure to other DSH plugins (default true).'),
    exposeToSelfRuntime: z
      .boolean()
      .optional()
      .describe('Expose this capability as a scoped tool ONLY inside this app’s own runtime sessions (default false).'),
    runtimeToolName: z
      .string()
      .regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/)
      .optional()
      .describe('Optional clean tool name when exposed to this app’s own runtime sessions.'),
    uiContexts: z
      .array(AppProvidedActionUiContextSchema)
      .optional()
      .describe('UI surfaces where this capability is exposed as a quick action.'),
    screenshotMeta: AppProvidedActionScreenshotMetaSchema.optional(),
  })
  .describe('One capability action declared in app.json provides.actions.')

export const AppProvidesConfigSchema = z
  .object({
    actions: z.array(AppProvidedActionSchema).describe('Exposed capability actions.'),
  })
  .describe('Per-APP capability exposure configuration.')

export const ExposedCapabilityInfoSchema = z
  .object({
    appId: z.string().describe('Owning app identifier.'),
    appName: z.string().describe('Owning app display name.'),
    action: z.string().describe('Action name.'),
    title: z.string().optional().describe('Friendly display title.'),
    description: z.string().describe('Action description.'),
    mode: AppProvidedActionModeSchema,
    wakeMode: AppProvidedActionWakeModeSchema.optional(),
    timeoutMs: z.number().optional(),
    readOnly: z.boolean(),
    inputSchema: z.record(z.string(), z.unknown()),
    outputSchema: z.record(z.string(), z.unknown()).optional(),
    exposure: ActionExposureFlagsSchema,
    dshSkillName: z
      .string()
      .optional()
      .describe('Dynamic DSH Skill name (dsh-app-<appId>) exposing this app’s capabilities.'),
    dshToolName: z
      .string()
      .optional()
      .describe('Universal DSH tool name (app_center_call) when allowDsh is enabled.'),
    exposeToSelfRuntime: z
      .boolean()
      .optional()
      .describe('True when exposed as a scoped tool to the owning app’s own runtime sessions.'),
    runtimeToolName: z
      .string()
      .optional()
      .describe('Scoped self-runtime tool name when exposeToSelfRuntime is enabled.'),
    uiContexts: z
      .array(AppProvidedActionUiContextSchema)
      .optional()
      .describe('Contextual UI surfaces where this capability is presented.'),
    screenshotMeta: AppProvidedActionScreenshotMetaSchema.optional(),
    online: z.boolean().describe('True when ready to accept calls without waking.'),
  })
  .describe('Runtime descriptor for one capability action exposed by an installed app.')

export const AppCapabilityCatalogEntrySchema = z
  .object({
    appId: z.string().describe('Installed app identifier.'),
    appName: z.string().describe('Installed app display name.'),
    description: z.string().describe('Installed app description.'),
    version: z.string().describe('Installed app version.'),
    iconSvg: z.string().optional(),
    iconDataUrl: z.string().optional(),
    online: z.boolean().describe('Whether the app UI Bridge WS is currently connected.'),
    capabilities: z.array(ExposedCapabilityInfoSchema).describe('Exposed capabilities for this app.'),
  })
  .describe('One app entry in the unified capability catalog.')

export const DelegatedSessionInfoSchema = z
  .object({
    sessionId: z.string().describe('Visible DSH main session identifier.'),
    appId: z.string().describe('Originating App Center app identifier.'),
    appName: z.string().describe('Originating app display name.'),
    title: z.string().describe('Human-readable delegated session title.'),
    cwd: z.string().describe('Workspace directory where DSH executes the delegated task.'),
    preset: z.string().describe('DSH agent preset used for the delegated session.'),
    prompt: z.string().optional().describe('Initial task prompt sent to DSH.'),
    running: z.boolean().optional().describe('Whether the delegated DSH session is currently running.'),
    createdAt: z.string().describe('ISO-8601 creation timestamp.'),
    updatedAt: z.string().optional().describe('ISO-8601 last-update timestamp.'),
  })
  .describe('Metadata for a visible DSH main session delegated by an App Center app.')

export const CapabilityInvokeOptionsSchema = z
  .object({
    autoWake: z
      .boolean()
      .optional()
      .describe('Automatically wake/navigate to offline ui-rpc apps (default true).'),
    timeoutMs: z
      .number()
      .int()
      .positive()
      .max(60_000)
      .optional()
      .describe('Per-invocation timeout override in milliseconds.'),
  })
  .describe('Options controlling per-APP capability invocation.')

export const CapabilityInvokeResultSchema = z
  .object({
    ok: z.boolean().describe('Whether the capability invocation succeeded.'),
    appId: z.string().describe('Target app identifier.'),
    action: z.string().describe('Target action name.'),
    mode: AppProvidedActionModeSchema,
    woke: z.boolean().optional().describe('True if App Center woke the app UI for this call.'),
    durationMs: z.number().describe('Wall-clock duration in milliseconds.'),
    result: z.unknown().optional().describe('Structured result returned by the action.'),
    error: z.string().optional().describe('Error message if ok is false.'),
  })
  .describe('Result returned from invoking an exposed app capability.')

export const ModelSelectionChoiceSchema = z
  .object({
    provider: z.string().min(1).describe('LLM provider identifier.'),
    model: z.string().min(1).describe('Model identifier.'),
    reasoningEffort: z.string().optional().describe('Optional reasoning effort tier.'),
  })
  .describe('Selected LLM provider, model, and optional reasoning effort.')

export const AppModelsConfigSchema = z
  .object({
    primary: ModelSelectionChoiceSchema.nullable(),
    auxiliary: ModelSelectionChoiceSchema.nullable(),
  })
  .describe('Two-tier app AI model configuration (primary and auxiliary).')

export const AppModelsStateSchema = z
  .object({
    configured: AppModelsConfigSchema,
    effective: AppModelsConfigSchema,
  })
  .describe('Configured and resolved effective two-tier app AI models.')

export const LlmQueueStatsSchema = z
  .object({
    active: z.number().describe('Currently running direct LLM calls.'),
    queued: z.number().describe('Pending direct LLM calls waiting in FIFO queue.'),
    maxConcurrency: z.number().describe('Configured global max concurrency.'),
  })
  .describe('Global direct-LLM concurrency queue statistics.')

export const ModelCatalogPayloadSchema = z
  .object({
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
            reasoning: z
              .object({
                efforts: z.array(
                  z.object({
                    id: z.string(),
                    name: z.string(),
                    description: z.string().optional(),
                  }),
                ),
                defaultEffort: z.string().optional(),
              })
              .optional(),
          }),
        ),
      }),
    ),
    failures: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        message: z.string(),
      }),
    ),
  })
  .describe('Available Host LLM providers and models.')

export const VoiceStatusInfoSchema = z
  .object({
    sttAvailable: z.boolean(),
    sttProvider: z.string().nullable(),
    sttIsRemote: z.boolean(),
    ttsAvailable: z.boolean(),
    ttsProvider: z.string().nullable(),
    ttsIsRemote: z.boolean(),
  })
  .describe('Remote speech-to-text and text-to-speech availability status.')

export const BridgeStatusInfoSchema = z
  .object({
    running: z.boolean(),
    host: z.string(),
    port: z.number(),
    httpUrl: z.string(),
    wsUrl: z.string(),
    startedAt: z.string(),
    runtimeFile: z.string(),
  })
  .describe('Local loopback Capability Bridge server status.')

export const AppSettingFieldTypeSchema = z
  .enum(['boolean', 'select', 'text', 'number', 'path'])
  .describe('Declarative app setting input field type.')

export const AppSettingOptionSchema = z
  .object({
    value: z.string().describe('Option value persisted to settings.json.'),
    label: z.string().describe('Human-readable option label.'),
    description: z.string().optional().describe('Optional option helper description.'),
  })
  .describe('One selectable option for a select setting field.')

export const AppSettingFieldSchema = z
  .object({
    key: z.string().min(1).describe('Stable setting key persisted in data/settings.json.'),
    type: AppSettingFieldTypeSchema,
    label: z.string().min(1).describe('Human-readable setting label.'),
    description: z.string().optional().describe('Optional helper text explaining the setting.'),
    group: z.string().optional().describe('Optional UI section group name.'),
    default: z.union([z.boolean(), z.string(), z.number()]).optional().describe('Default value when unset.'),
    placeholder: z.string().optional().describe('Optional input placeholder.'),
    options: z.array(AppSettingOptionSchema).optional().describe('Choices when type is select.'),
    min: z.number().optional().describe('Minimum numeric bound when type is number.'),
    max: z.number().optional().describe('Maximum numeric bound when type is number.'),
    step: z.number().positive().optional().describe('Numeric step increment when type is number.'),
    pathKind: z.enum(['directory', 'file']).optional().describe('Picker mode when type is path.'),
    secret: z.boolean().optional().describe('Render text input masked as a password/secret field.'),
  })
  .describe('One declarative setting field declared in app.json settings.')

export const AppPendingUpgradeInfoSchema = z
  .object({
    fromVersion: z.string().describe('Previously synced upstream baseline version.'),
    toVersion: z.string().describe('New upstream package version awaiting merge or reset.'),
    packageName: z.string().describe('Upstream NPM / DSH plugin package name.'),
    upstreamDir: z.string().describe('Filesystem path to the immutable upstream app payload.'),
    baselineCommit: z.string().describe('Git commit SHA of the last synced upstream baseline.'),
    detectedAt: z.string().describe('ISO-8601 timestamp when the upgrade conflict was detected.'),
    changedFiles: z.array(z.string()).describe('User-modified or untracked files preventing fast-forward sync.'),
    dismissed: z.boolean().optional().describe('True when user chose to snooze/dismiss the upgrade banner.'),
  })
  .describe('Pending upstream plugin upgrade metadata for a user-customized app working copy.')

export const AppSummarySchema = z
  .object({
    id: z.string().describe('Unique app identifier.'),
    name: z.string().describe('Display name.'),
    description: z.string().describe('Short description.'),
    version: z.string().describe('Semver version string.'),
    icon: z.string().describe('Icon filename relative to appDir.'),
    iconSvg: z.string().optional(),
    iconDataUrl: z.string().optional(),
    packageName: z.string().optional().describe('Optional DSH plugin / NPM package name for this app.'),
    appDir: z.string(),
    bundlePath: z.string(),
    bundleInstalled: z.boolean(),
    running: z.boolean().optional(),
    runtimeType: z.enum(['native-shell', 'custom']),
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
    pendingUpgrade: AppPendingUpgradeInfoSchema.nullable().optional(),
  })
  .describe('Summary representation of an installed App Center application.')

export const AppManifestV2Schema = z
  .object({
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
    settingsEntry: z.string().optional(),
  })
  .describe('Parsed app.json manifest for an App Center application.')

export const AppSessionInfoSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    initialPrompt: z.string().optional(),
    scopeKey: z.string().optional(),
    hidden: z.boolean().optional(),
    preview: z.string().optional(),
    pinned: z.boolean().optional(),
    messageCount: z.number().optional(),
    role: z.enum(['build', 'runtime']),
    running: z.boolean(),
    cwd: z.string().optional(),
    agentPreset: z.string().optional(),
    createdAt: z.union([z.string(), z.number()]).optional(),
    updatedAt: z.union([z.string(), z.number()]).optional(),
  })
  .describe('Metadata for a build or runtime agent session belonging to an app.')

export const AppDetailSchema = z
  .object({
    app: AppSummarySchema,
    manifest: AppManifestV2Schema,
    sessions: z.object({
      build: z.array(AppSessionInfoSchema),
      runtime: z.array(AppSessionInfoSchema),
    }),
  })
  .describe('Detailed app metadata, full manifest, and categorized sessions.')

export const BuiltinAppCatalogItemSchema = z
  .object({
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
    hasUpdate: z.boolean(),
  })
  .describe('One bundled flagship application catalog entry.')

export const InstallAppCandidateSchema = z
  .object({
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
    alreadyInstalled: z.boolean().optional(),
  })
  .describe('Staged candidate app ready for user review before installation.')

export const InstallPreviewPayloadSchema = z
  .object({
    stagingId: z.string(),
    candidates: z.array(InstallAppCandidateSchema),
  })
  .describe('Two-step installation inspection preview.')

export const CapabilityApprovalDecisionSchema = z
  .enum(['allow_once', 'allow_always', 'deny'])
  .describe('User decision on a pending high-risk capability approval.')

export const CapabilityApprovalRequestSchema = z
  .object({
    approvalId: z.string(),
    appId: z.string(),
    appName: z.string(),
    capability: AppCapabilityKeySchema,
    action: z.string(),
    summary: z.string(),
    details: z.record(z.string(), z.unknown()).optional(),
    createdAt: z.number(),
    expiresAt: z.number(),
  })
  .describe('Active pending approval request waiting for user confirmation.')

export const PendingNavIntentSchema = z
  .object({
    view: z.enum(['troubleshoot', 'create', 'detail', 'list']),
    appId: z.string().optional(),
    sessionId: z.string().optional(),
    error: z.string().optional(),
    createdAt: z.string(),
  })
  .describe('Cross-window navigation intent targeting the App Center UI.')

export const ActiveBuildSummarySchema = z
  .object({
    appId: z.string(),
    appName: z.string(),
    sessionId: z.string(),
    title: z.string().optional(),
    initialPrompt: z.string().optional(),
    running: z.boolean(),
    phase: z.enum(['thinking', 'tool', 'subagent', 'approval', 'question', 'idle']).optional(),
    detail: z.string().optional(),
    updatedAt: z.string().optional(),
  })
  .describe('Live summary of an active app build or iteration session.')

export const HubSessionItemSchema = z
  .object({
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
    updatedAt: z.union([z.string(), z.number()]).optional(),
  })
  .describe('Visible App Center Hub or app build conversation entry for history list.')

export const DiagnosticCheckItemSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    status: z.enum(['ok', 'warn', 'error']),
    summary: z.string(),
    detail: z.string().optional(),
    fixable: z.boolean().optional(),
  })
  .describe('One self-check diagnostic result.')

export const DiagnosticsReportSchema = z
  .object({
    checkedAt: z.string(),
    overall: z.enum(['ok', 'warn', 'error']),
    checks: z.array(DiagnosticCheckItemSchema),
    bridgeUrl: z.string().optional(),
  })
  .describe('Complete App Center environment diagnostics report.')

export const CreationPromptStatusSchema = z
  .object({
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
    pendingInput: z.array(z.enum(['approval', 'question', 'other'])).optional(),
    liveActivity: z.record(z.string(), z.unknown()).optional(),
  })
  .describe('Live status, timeline projection, and messages for an active creation session.')

export const AppCenterStatePayloadSchema = z
  .object({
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
      applicationsDir: z.string(),
    }),
    defaultCuaPolicy: DefaultCuaPolicySchema,
    exposedCapabilities: z.array(ExposedCapabilityInfoSchema).optional(),
  })
  .describe('Complete App Center state snapshot synchronized to the Client store.')

export const AppCenterStreamEventSchema = z
  .discriminatedUnion('type', [
    z.object({
      type: z.literal('apps-changed'),
      appId: z.string().optional(),
      reason: z.string().optional(),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('plugin-scopes-changed'),
      pluginScopes: PluginScopesSchema,
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('hidden-sessions-changed'),
      sessionIds: z.array(z.string()),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('pending-nav'),
      nav: PendingNavIntentSchema,
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('approvals-changed'),
      pendingApprovals: z.array(CapabilityApprovalRequestSchema),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('hotkeys-changed'),
      hotkeys: z.array(GlobalHotkeyBindingSchema),
      conflicts: z.array(HotkeyConflictInfoSchema),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('capabilities-changed'),
      appId: z.string().optional(),
      capabilities: z.array(ExposedCapabilityInfoSchema),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('navigate-app'),
      appId: z.string(),
      reason: z.string().optional(),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('open-session'),
      sessionId: z.string(),
      appId: z.string().optional(),
      title: z.string().optional(),
      cwd: z.string().optional(),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('delegated-session-created'),
      session: DelegatedSessionInfoSchema,
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('build-activity'),
      sessionId: z.string(),
      appId: z.string().optional(),
      activeBuilds: z.array(ActiveBuildSummarySchema).optional(),
      timestamp: z.number(),
    }),
    z.object({
      type: z.literal('state-invalidated'),
      reason: z.string().optional(),
      timestamp: z.number(),
    }),
  ])
  .describe('Real-time Host -> Client push event yielded by appCenterSettings/watchEvents.')

/* ---------------- Method Request / Result Schemas ---------------- */

// Domain 1: appCenterApps
export const ListAppsResultSchema = z.object({ apps: z.array(AppSummarySchema) })
export const GetAppRequestSchema = z.object({ appId: z.string().min(1).describe('Target app identifier.') })
export const LaunchAppRequestSchema = z.object({ appId: z.string().min(1).describe('App to launch.') })
export const LaunchAppResultSchema = z.object({
  bundlePath: z.string(),
  launched: z.boolean(),
  mode: AppDisplayModeSchema.optional(),
})
export const QuitAppRequestSchema = z.object({ appId: z.string().min(1).describe('App to quit.') })
export const QuitAppResultSchema = z.object({
  quitAttempted: z.boolean(),
  signaledPids: z.array(z.number()),
})
export const RepackAppRequestSchema = z.object({
  appId: z.string().min(1).describe('App to repack into ~/Applications.'),
  relaunch: z.boolean().optional().describe('Relaunch the .app bundle after repacking.'),
})
export const RepackAppResultSchema = z.object({
  bundlePath: z.string(),
  signed: z.boolean(),
  relaunched: z.boolean().optional(),
})
export const DeleteAppRequestSchema = z.object({
  appId: z.string().min(1).describe('App to uninstall and delete.'),
  removeFiles: z.boolean().optional().describe('Also remove source directory under ~/.dsh/app-center/apps.'),
})
export const DeleteAppResultSchema = z.object({ deleted: z.literal(true) })
export const UpdateAppMetaRequestSchema = z.object({
  appId: z.string().min(1).describe('App identifier to edit.'),
  name: z.string().optional().describe('Updated display name.'),
  description: z.string().optional().describe('Updated short description.'),
  iconSvg: z.string().optional().describe('Updated inline SVG icon markup.'),
  iconDataUrl: z.string().optional().describe('Updated PNG/WebP icon data URL.'),
  displayMode: AppDisplayModeSchema.optional().describe('Updated presentation mode.'),
})
export const UpdateCapabilitiesRequestSchema = z.object({
  appId: z.string().min(1).describe('App identifier.'),
  capabilities: PartialAppCapabilitiesSchema.describe('Capability flags to update.'),
  cuaPolicy: CuaPolicySchema.optional().describe('Optional CUA policy override.'),
})
export const AppResultSchema = z.object({ app: AppSummarySchema })
export const InspectInstallSourceRequestSchema = z.object({
  sourceType: InstallSourceTypeSchema,
  location: z.string().min(1).describe('Repository URL, npm spec, archive path, or local folder path.'),
  ref: z.string().optional().describe('Optional Git branch/tag/commit ref.'),
  subpath: z.string().optional().describe('Optional subdirectory within repo/archive.'),
})
export const ConfirmInstallAppRequestSchema = z.object({
  stagingId: z.string().min(1).describe('Staging token returned by inspectInstallSource.'),
  candidateIndex: z.number().int().nonnegative().optional(),
  appId: z.string().optional(),
  name: z.string().optional(),
  displayMode: AppDisplayModeSchema,
  overwrite: z.boolean().optional(),
})
export const CancelInstallStagingRequestSchema = z.object({
  stagingId: z.string().min(1).describe('Staging token to cancel and clean up.'),
})
export const CancelInstallStagingResultSchema = z.object({ canceled: z.boolean() })
export const CheckAppUpdateRequestSchema = z.object({ appId: z.string().min(1) })
export const CheckAppUpdateResultSchema = z.object({
  hasUpdate: z.boolean(),
  currentVersion: z.string(),
  latestVersion: z.string().optional(),
  reason: z.string().optional(),
})
export const UpdateInstalledAppRequestSchema = z.object({ appId: z.string().min(1) })
export const ListBuiltinAppsResultSchema = z.object({ builtins: z.array(BuiltinAppCatalogItemSchema) })
export const InstallBuiltinAppRequestSchema = z.object({
  builtinId: z.string().min(1).describe('Built-in flagship app identifier.'),
  displayMode: AppDisplayModeSchema.optional(),
  overwrite: z.boolean().optional(),
  preferLocal: z.boolean().optional(),
  preferRemote: z.boolean().optional(),
})
export const PickLocalInstallPathRequestSchema = z.object({
  kind: z.enum(['directory', 'archive', 'file']).describe('Whether to pick a folder, archive file, or regular file.'),
})
export const PickLocalInstallPathResultSchema = z.object({ path: z.string().nullable() })

export const GetAppSettingsRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
})
export const GetAppSettingsResultSchema = z.object({
  appId: z.string(),
  schema: z.array(AppSettingFieldSchema),
  values: z.record(z.string(), z.unknown()),
  settingsEntry: z.string().optional(),
})
export const UpdateAppSettingsRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
  values: z.record(z.string(), z.unknown()).describe('Partial settings values patch to merge and persist.'),
})
export const UpdateAppSettingsResultSchema = z.object({
  appId: z.string(),
  values: z.record(z.string(), z.unknown()),
})
export const StartUpgradeAppRequestSchema = z.object({
  appId: z.string().min(1).describe('Customized app identifier with a pending upstream upgrade.'),
  mode: UserModeSchema.optional(),
})
export const StartUpgradeAppResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  appId: z.string(),
  fromVersion: z.string(),
  toVersion: z.string(),
})
export const ResetAppToUpstreamRequestSchema = z.object({
  appId: z.string().min(1).describe('App identifier to backup and reset to the latest upstream release.'),
})
export const ResetAppToUpstreamResultSchema = z.object({
  app: AppSummarySchema,
  backupBranch: z.string().optional(),
  version: z.string(),
})
export const DismissPendingUpgradeRequestSchema = z.object({
  appId: z.string().min(1).describe('App identifier whose pending upgrade banner should be dismissed.'),
})
export const DismissPendingUpgradeResultSchema = z.object({
  ok: z.literal(true),
  appId: z.string(),
})

export const SmartRecommendationCategorySchema = z.enum(['compose', 'modify', 'build'])
export const SmartRecommendationIconKindSchema = z.enum([
  'layers',
  'zap',
  'pencil',
  'inbox',
  'mic',
  'compass',
  'book',
  'timer',
  'folder',
  'sparkles',
])
export const SmartRecommendationDtoSchema = z.object({
  id: z.string(),
  category: SmartRecommendationCategorySchema,
  iconKind: SmartRecommendationIconKindSchema,
  title: z.string(),
  description: z.string(),
  badge: z.string(),
  actionLabel: z.string().optional(),
  prompt: z.string(),
  appIds: z.array(z.string()),
})
export const GenerateSmartRecommendationsRequestSchema = z.object({
  locale: z.enum(['zh', 'en']).optional(),
  refresh: z.boolean().optional(),
  recentHint: z.string().optional(),
  excludeTitles: z.array(z.string()).optional(),
})
export const GenerateSmartRecommendationsResultSchema = z.object({
  items: z.array(SmartRecommendationDtoSchema),
  usedAi: z.boolean(),
  generatedAt: z.string(),
})

// Domain 5: appCenterCapabilities
export const ListCapabilityCatalogRequestSchema = z.object({
  includeDisabled: z
    .boolean()
    .optional()
    .describe('Owner-only: include capabilities where allowPlugins is false.'),
})
export const ListCapabilityCatalogResultSchema = z.object({
  apps: z.array(AppCapabilityCatalogEntrySchema),
})
export const ListCapabilitiesRequestSchema = z.object({
  appId: z.string().optional().describe('Optional appId filter to list capabilities for one app.'),
  includeDisabled: z
    .boolean()
    .optional()
    .describe('Owner-only: include capabilities where allowPlugins is false.'),
})
export const ListCapabilitiesResultSchema = z.object({
  capabilities: z.array(ExposedCapabilityInfoSchema),
})
export const GetCapabilitySchemaRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
  action: z.string().min(1).describe('Target exposed action name.'),
})
export const GetCapabilitySchemaResultSchema = z.object({
  capability: ExposedCapabilityInfoSchema,
})
export const InvokeCapabilityRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
  action: z.string().min(1).describe('Target exposed action name.'),
  input: z.unknown().optional().describe('JSON input validated against the action inputSchema.'),
  options: CapabilityInvokeOptionsSchema.optional(),
})
export const GetCapabilityPolicyRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
})
export const GetCapabilityPolicyResultSchema = z.object({
  appId: z.string(),
  policy: ResolvedAppCapabilityPolicySchema,
})
export const UpdateCapabilityPolicyRequestSchema = z.object({
  appId: z.string().min(1).describe('Target app identifier.'),
  actions: z.record(z.string(), ActionExposurePatchSchema).optional(),
  allowCallOtherApps: z.boolean().optional(),
  callOtherAppsScope: CallOtherAppsScopeSchema.optional(),
  allowedTargets: z.array(AppAllowedTargetSchema).optional(),
  allowDshDelegation: z.boolean().optional(),
})
export const UpdateCapabilityPolicyResultSchema = z.object({
  appId: z.string(),
  policy: ResolvedAppCapabilityPolicySchema,
})

// Domain 2: appCenterBuilds
export const StartCreateRequestSchema = z.object({
  idea: z.string().min(1).describe('User prompt describing the app to create.'),
  mode: UserModeSchema.optional(),
  name: z.string().optional(),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional(),
})
export const StartCreateResultSchema = z.object({
  appId: z.string(),
  appDir: z.string(),
  sessionId: z.string(),
  presetId: z.string(),
})
export const StartHubChatRequestSchema = z.object({
  prompt: z.string().min(1).describe('User message for the App Center Hub Agent.'),
  mode: UserModeSchema.optional(),
  mentionedAppIds: z.array(z.string()).optional().describe('Installed app IDs explicitly mentioned via @.'),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional(),
})
export const StartHubChatResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  cwd: z.string(),
  title: z.string(),
  appId: z.string().optional(),
  appName: z.string().optional(),
})
export const ListHubSessionsResultSchema = z.object({
  sessions: z.array(HubSessionItemSchema),
})
export const UpdateHubSessionRequestSchema = z.object({
  sessionId: z.string().min(1),
  title: z.string().optional(),
  pinned: z.boolean().optional(),
})
export const UpdateHubSessionResultSchema = z.object({
  session: HubSessionItemSchema.nullable(),
})
export const DeleteHubSessionRequestSchema = z.object({
  sessionId: z.string().min(1),
})
export const DeleteHubSessionResultSchema = z.object({
  deleted: z.boolean(),
})
export const StartIterateRegionSchema = z
  .object({
    x: z.number().optional(),
    y: z.number().optional(),
    w: z.number().optional(),
    h: z.number().optional(),
    viewportWidth: z.number().optional(),
    viewportHeight: z.number().optional(),
  })
  .describe('Normalized or viewport region selected in the quick-edit annotation overlay.')

export const StartIterateRequestSchema = z.object({
  appId: z.string().min(1).describe('Existing app identifier to iterate on.'),
  instruction: z.string().optional(),
  skipSelfVerify: z.boolean().optional(),
  model: ModelSelectionChoiceSchema.optional(),
  screenshotDataUrl: z
    .string()
    .optional()
    .describe('Optional PNG/JPEG data URL of annotated quick-edit screenshot (<= 6MB).'),
  region: StartIterateRegionSchema.optional(),
  domHint: z.string().optional().describe('Optional DOM element hint near the annotated region.'),
  hasAnnotations: z.boolean().optional().describe('Whether visual annotations were drawn.'),
  openBuildPanel: z
    .boolean()
    .optional()
    .describe('Open the standalone Swift Build Panel popup for this iteration session.'),
})
export const StartIterateResultSchema = z.object({
  sessionId: z.string(),
  presetId: z.string(),
  buildPanelOpened: z.boolean().optional(),
  imageFallbackUsed: z.boolean().optional(),
})
export const OpenBuildPanelRequestSchema = z.object({
  appId: z.string().min(1).describe('Owning app identifier.'),
  sessionId: z.string().min(1).describe('Active build or iteration session identifier.'),
})
export const OpenBuildPanelResultSchema = z.object({
  opened: z.boolean().describe('Whether the standalone Swift Build Panel popup was opened or focused.'),
})
export const GetCreationPromptStatusRequestSchema = z.object({
  sessionId: z.string().min(1).describe('Creation or iteration session identifier.'),
})
export const ReadVisualFileRequestSchema = z.object({
  sessionId: z.string().optional(),
  appId: z.string().optional(),
  visualPath: z.string().min(1).describe('Relative or workspace path to local HTML prototype file.'),
})
export const ReadVisualFileResultSchema = z.object({
  html: z.string(),
  resolvedPath: z.string(),
})
export const SelectSessionModelRequestSchema = z.object({
  sessionId: z.string().min(1),
  provider: z.string().min(1),
  model: z.string().min(1),
  reasoningEffort: z.string().optional(),
})
export const SelectSessionModelResultSchema = z.object({ ok: z.boolean() })
export const ListHiddenSessionIdsResultSchema = z.object({
  sessionIds: z.array(z.string()),
})

// Domain 3: appCenterHelper
export const EnsureHelperInstalledRequestSchema = z.object({
  relaunch: z.boolean().optional().describe('Force-relaunch Helper after ensuring installation.'),
})
export const ListHotkeysResultSchema = z.object({
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema),
})
export const SetHotkeyRequestSchema = z.object({
  binding: GlobalHotkeyBindingSchema,
})
export const SetHotkeyResultSchema = z.object({
  binding: GlobalHotkeyBindingSchema,
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema),
})
export const RemoveHotkeyRequestSchema = z.object({
  id: z.string().min(1).describe('Hotkey binding identifier to delete.'),
})
export const RemoveHotkeyResultSchema = z.object({
  removed: z.boolean(),
  hotkeys: z.array(GlobalHotkeyBindingSchema),
  conflicts: z.array(HotkeyConflictInfoSchema),
})
export const OpenAppFloatingRequestSchema = z.object({
  appId: z.string().min(1),
  mode: z.enum(['capsule', 'panel', 'spotlight']).optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  x: z.number().optional(),
  y: z.number().optional(),
  entry: z.string().optional(),
})
export const CloseAppFloatingRequestSchema = z.object({ appId: z.string().min(1) })
export const AppFloatingResultSchema = z.object({
  ok: z.boolean(),
  visible: z.boolean(),
})
export const PlanHotkeyWorkflowRequestSchema = z.object({
  scope: HotkeyScopeSchema.optional().describe('Hotkey tier: system or app.'),
  appId: z.string().min(1).optional().describe('Owning app identifier (omit or __system__ for system scope).'),
  instruction: z.string().min(1).describe('Natural-language description of what the shortcut should do.'),
  inputsHint: z
    .array(HotkeyInputSourceSchema)
    .optional()
    .describe('Optional user-selected pre-input collectors to prioritize.'),
  existingBinding: GlobalHotkeyBindingSchema.optional().describe(
    'Optional existing binding when updating an existing hotkey with natural language.',
  ),
})
export const PlanHotkeyWorkflowResultSchema = z.object({
  label: z.string().describe('Suggested short display label for the hotkey.'),
  summary: z.string().describe('Human-readable summary explaining what the composed workflow does.'),
  action: GlobalHotkeyActionSchema.describe('Planned hotkey action type.'),
  inputs: z.array(HotkeyInputSourceSchema).describe('Planned composable pre-input collectors.'),
  steps: z.array(HotkeyWorkflowStepSchema).describe('Ordered validated mixed workflow steps.'),
  usedAi: z.boolean().describe('True when planned via LLM, false when produced by deterministic fallback.'),
})
export const TestHotkeyRequestSchema = z.object({
  id: z.string().min(1).describe('Saved hotkey binding identifier to trigger for a live test run.'),
})
export const TestHotkeyResultSchema = z.object({
  ok: z.boolean(),
  action: z.string(),
  runId: z.string().optional(),
  skipped: z.boolean().optional(),
  error: z.string().optional(),
})
export const OpenHelperPermissionRequestSchema = z.object({
  permission: HelperPermissionKindSchema,
})
export const OpenHelperPermissionResultSchema = z.object({
  ok: z.boolean(),
  permission: HelperPermissionKindSchema,
})

// Domain 4: appCenterSettings
export const SetModeRequestSchema = z.object({ mode: UserModeSchema })
export const SetModeResultSchema = z.object({ mode: UserModeSchema })
export const CompleteOnboardingRequestSchema = z.object({
  version: z.number().int().positive(),
  mode: UserModeSchema,
  pluginScopes: PluginScopesSchema,
})
export const CompleteOnboardingResultSchema = z.object({
  onboardingCompletedVersion: z.number(),
  mode: UserModeSchema,
  pluginScopes: PluginScopesSchema,
})
export const SetPluginScopesRequestSchema = z.object({
  pluginScopes: PluginScopesSchema.partial(),
})
export const SetPluginScopesResultSchema = z.object({ pluginScopes: PluginScopesSchema })
export const SetAppModelsRequestSchema = z.object({
  primary: ModelSelectionChoiceSchema.nullable().optional(),
  auxiliary: ModelSelectionChoiceSchema.nullable().optional(),
})
export const SetAppModelsResultSchema = z.object({ appModels: AppModelsStateSchema })
export const SetLlmMaxConcurrencyRequestSchema = z.object({
  maxConcurrency: z.number().int().min(1).max(100),
})
export const SetLlmMaxConcurrencyResultSchema = z.object({
  llmMaxConcurrency: z.number(),
  llmQueue: LlmQueueStatsSchema,
})
export const SetDefaultCuaPolicyRequestSchema = z.object({ policy: DefaultCuaPolicySchema })
export const SetDefaultCuaPolicyResultSchema = z.object({
  defaultCuaPolicy: DefaultCuaPolicySchema,
})
export const ResolveApprovalRequestSchema = z.object({
  approvalId: z.string().min(1),
  decision: CapabilityApprovalDecisionSchema,
})
export const ResolveApprovalResultSchema = z.object({ ok: z.literal(true) })
export const SyncVoiceRemoteResultSchema = z.object({ voice: VoiceStatusInfoSchema })
export const OpenPathInFinderRequestSchema = z.object({
  target: z.enum(['appsDir', 'applicationsDir', 'appDir', 'bundle']),
  appId: z.string().optional(),
})
export const OpenPathInFinderResultSchema = z.object({
  opened: z.boolean(),
  path: z.string(),
})
export const AutoFixDiagnosticsRequestSchema = z.object({
  checkIds: z.array(z.string()).optional(),
})
export const AutoFixDiagnosticsResultSchema = z.object({
  fixed: z.array(z.string()),
  report: DiagnosticsReportSchema,
})
export const ConsumePendingNavResultSchema = z.object({
  nav: PendingNavIntentSchema.nullable(),
})
