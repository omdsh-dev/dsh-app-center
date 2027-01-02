/**
 * Zod v4 schemas with `.describe()` metadata for all dsh-app-center domain types,
 * Typert Remote method inputs/outputs, and real-time stream events.
 */
import { z } from 'zod';
export declare function toJsonSchema(schema: z.ZodType): Record<string, unknown>;
export declare const UserModeSchema: z.ZodEnum<{
    ordinary: "ordinary";
    professional: "professional";
}>;
export declare const AppCapabilityKeySchema: z.ZodEnum<{
    agent: "agent";
    stt: "stt";
    tts: "tts";
    cua: "cua";
    schedule: "schedule";
    mcp: "mcp";
    skills: "skills";
    workspace: "workspace";
}>;
export declare const AppCapabilitiesSchema: z.ZodObject<{
    agent: z.ZodBoolean;
    stt: z.ZodBoolean;
    tts: z.ZodBoolean;
    cua: z.ZodBoolean;
    schedule: z.ZodBoolean;
    mcp: z.ZodBoolean;
    skills: z.ZodBoolean;
    workspace: z.ZodBoolean;
}, z.core.$strip>;
export declare const PartialAppCapabilitiesSchema: z.ZodObject<{
    agent: z.ZodOptional<z.ZodBoolean>;
    stt: z.ZodOptional<z.ZodBoolean>;
    tts: z.ZodOptional<z.ZodBoolean>;
    cua: z.ZodOptional<z.ZodBoolean>;
    schedule: z.ZodOptional<z.ZodBoolean>;
    mcp: z.ZodOptional<z.ZodBoolean>;
    skills: z.ZodOptional<z.ZodBoolean>;
    workspace: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const CuaPolicySchema: z.ZodEnum<{
    ask: "ask";
    allow_always: "allow_always";
    deny: "deny";
}>;
export declare const DefaultCuaPolicySchema: z.ZodEnum<{
    ask: "ask";
    deny: "deny";
}>;
export declare const AppFormFactorSchema: z.ZodEnum<{
    window: "window";
    floating: "floating";
    tray: "tray";
}>;
export declare const AppDisplayModeSchema: z.ZodEnum<{
    floating: "floating";
    sidebar: "sidebar";
    app: "app";
    both: "both";
}>;
export declare const AppSourceKindSchema: z.ZodEnum<{
    created: "created";
    builtin: "builtin";
    github: "github";
    npm: "npm";
    archive: "archive";
    local: "local";
}>;
export declare const InstallSourceTypeSchema: z.ZodEnum<{
    github: "github";
    npm: "npm";
    archive: "archive";
    local: "local";
}>;
export declare const PluginScopeModeSchema: z.ZodEnum<{
    all: "all";
    "app-center-only": "app-center-only";
}>;
export declare const PluginScopesSchema: z.ZodObject<{
    betterPtc: z.ZodEnum<{
        all: "all";
        "app-center-only": "app-center-only";
    }>;
    betterAsk: z.ZodEnum<{
        all: "all";
        "app-center-only": "app-center-only";
    }>;
    visualChat: z.ZodOptional<z.ZodEnum<{
        all: "all";
        "app-center-only": "app-center-only";
    }>>;
}, z.core.$strip>;
export declare const HotkeyScopeSchema: z.ZodEnum<{
    app: "app";
    system: "system";
}>;
export declare const HotkeyInputSourceSchema: z.ZodEnum<{
    prompt: "prompt";
    "screenshot-screen": "screenshot-screen";
    "screenshot-region": "screenshot-region";
    clipboard: "clipboard";
    selection: "selection";
    voice: "voice";
}>;
export declare const HotkeyWorkflowStepKindSchema: z.ZodEnum<{
    "app-capability": "app-capability";
    "ai-prompt": "ai-prompt";
    "delegate-dsh": "delegate-dsh";
    "clipboard-write": "clipboard-write";
    "open-app": "open-app";
    "toggle-floating": "toggle-floating";
}>;
export declare const HelperPermissionKindSchema: z.ZodEnum<{
    microphone: "microphone";
    "screen-recording": "screen-recording";
    accessibility: "accessibility";
}>;
export declare const GlobalHotkeyActionSchema: z.ZodEnum<{
    custom: "custom";
    "toggle-floating": "toggle-floating";
    "focus-app": "focus-app";
    workflow: "workflow";
}>;
export declare const HotkeyWorkflowStepSchema: z.ZodObject<{
    kind: z.ZodOptional<z.ZodEnum<{
        "app-capability": "app-capability";
        "ai-prompt": "ai-prompt";
        "delegate-dsh": "delegate-dsh";
        "clipboard-write": "clipboard-write";
        "open-app": "open-app";
        "toggle-floating": "toggle-floating";
    }>>;
    appId: z.ZodOptional<z.ZodString>;
    action: z.ZodOptional<z.ZodString>;
    input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    prompt: z.ZodOptional<z.ZodString>;
    systemPrompt: z.ZodOptional<z.ZodString>;
    includeImages: z.ZodOptional<z.ZodBoolean>;
    showResult: z.ZodOptional<z.ZodBoolean>;
    role: z.ZodOptional<z.ZodEnum<{
        primary: "primary";
        auxiliary: "auxiliary";
    }>>;
    title: z.ZodOptional<z.ZodString>;
    text: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const HotkeyPreCaptureModeSchema: z.ZodEnum<{
    region: "region";
    screen: "screen";
}>;
export declare const GlobalHotkeyBindingSchema: z.ZodObject<{
    id: z.ZodString;
    scope: z.ZodOptional<z.ZodEnum<{
        app: "app";
        system: "system";
    }>>;
    appId: z.ZodString;
    shortcut: z.ZodString;
    action: z.ZodEnum<{
        custom: "custom";
        "toggle-floating": "toggle-floating";
        "focus-app": "focus-app";
        workflow: "workflow";
    }>;
    label: z.ZodString;
    enabled: z.ZodBoolean;
    preCapture: z.ZodOptional<z.ZodEnum<{
        region: "region";
        screen: "screen";
    }>>;
    builtin: z.ZodOptional<z.ZodBoolean>;
    defaultShortcut: z.ZodOptional<z.ZodString>;
    prompt: z.ZodOptional<z.ZodString>;
    inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        prompt: "prompt";
        "screenshot-screen": "screenshot-screen";
        "screenshot-region": "screenshot-region";
        clipboard: "clipboard";
        selection: "selection";
        voice: "voice";
    }>>>;
    steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodOptional<z.ZodEnum<{
            "app-capability": "app-capability";
            "ai-prompt": "ai-prompt";
            "delegate-dsh": "delegate-dsh";
            "clipboard-write": "clipboard-write";
            "open-app": "open-app";
            "toggle-floating": "toggle-floating";
        }>>;
        appId: z.ZodOptional<z.ZodString>;
        action: z.ZodOptional<z.ZodString>;
        input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        prompt: z.ZodOptional<z.ZodString>;
        systemPrompt: z.ZodOptional<z.ZodString>;
        includeImages: z.ZodOptional<z.ZodBoolean>;
        showResult: z.ZodOptional<z.ZodBoolean>;
        role: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            auxiliary: "auxiliary";
        }>>;
        title: z.ZodOptional<z.ZodString>;
        text: z.ZodOptional<z.ZodString>;
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const HotkeyConflictInfoSchema: z.ZodObject<{
    id: z.ZodString;
    shortcut: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>;
export declare const HelperStatusInfoSchema: z.ZodObject<{
    installed: z.ZodBoolean;
    running: z.ZodBoolean;
    pid: z.ZodOptional<z.ZodNumber>;
    port: z.ZodOptional<z.ZodNumber>;
    bundlePath: z.ZodString;
    binarySha: z.ZodOptional<z.ZodString>;
    micPermission: z.ZodOptional<z.ZodEnum<{
        unknown: "unknown";
        authorized: "authorized";
        denied: "denied";
        notDetermined: "notDetermined";
    }>>;
    screenRecordingGranted: z.ZodOptional<z.ZodBoolean>;
    accessibilityTrusted: z.ZodOptional<z.ZodBoolean>;
    hotkeys: z.ZodOptional<z.ZodArray<z.ZodString>>;
    floatingPanels: z.ZodOptional<z.ZodArray<z.ZodString>>;
    hotkeyConflicts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        shortcut: z.ZodString;
        error: z.ZodString;
    }, z.core.$strip>>>;
    error: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AppSourceMetadataSchema: z.ZodObject<{
    kind: z.ZodEnum<{
        created: "created";
        builtin: "builtin";
        github: "github";
        npm: "npm";
        archive: "archive";
        local: "local";
    }>;
    location: z.ZodOptional<z.ZodString>;
    ref: z.ZodOptional<z.ZodString>;
    subpath: z.ZodOptional<z.ZodString>;
    version: z.ZodOptional<z.ZodString>;
    builtinId: z.ZodOptional<z.ZodString>;
    installedAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AppProvidedActionModeSchema: z.ZodEnum<{
    headless: "headless";
    "ui-rpc": "ui-rpc";
}>;
export declare const AppProvidedActionWakeModeSchema: z.ZodEnum<{
    floating: "floating";
    sidebar: "sidebar";
    app: "app";
    auto: "auto";
    none: "none";
}>;
export declare const AppProvidedActionUiContextSchema: z.ZodEnum<{
    file: "file";
    text: "text";
    screenshot: "screenshot";
}>;
export declare const AppProvidedActionScreenshotMetaSchema: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    imageParam: z.ZodOptional<z.ZodString>;
    textParam: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ActionExposureFlagsSchema: z.ZodObject<{
    allowOtherApps: z.ZodBoolean;
    allowDsh: z.ZodBoolean;
    allowPlugins: z.ZodBoolean;
}, z.core.$strip>;
export declare const ActionExposurePatchSchema: z.ZodObject<{
    allowOtherApps: z.ZodOptional<z.ZodBoolean>;
    allowDsh: z.ZodOptional<z.ZodBoolean>;
    allowPlugins: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const CallOtherAppsScopeSchema: z.ZodEnum<{
    all: "all";
    selected: "selected";
}>;
export declare const AppAllowedTargetSchema: z.ZodObject<{
    appId: z.ZodString;
    actions: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const ResolvedAppCapabilityPolicySchema: z.ZodObject<{
    appId: z.ZodString;
    actions: z.ZodRecord<z.ZodString, z.ZodObject<{
        allowOtherApps: z.ZodBoolean;
        allowDsh: z.ZodBoolean;
        allowPlugins: z.ZodBoolean;
    }, z.core.$strip>>;
    allowCallOtherApps: z.ZodBoolean;
    callOtherAppsScope: z.ZodEnum<{
        all: "all";
        selected: "selected";
    }>;
    allowedTargets: z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        actions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    allowDshDelegation: z.ZodBoolean;
}, z.core.$strip>;
export declare const AppProvidedActionSchema: z.ZodObject<{
    name: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodString;
    mode: z.ZodEnum<{
        headless: "headless";
        "ui-rpc": "ui-rpc";
    }>;
    handler: z.ZodOptional<z.ZodString>;
    wakeMode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        auto: "auto";
        none: "none";
    }>>;
    timeoutMs: z.ZodOptional<z.ZodNumber>;
    inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    readOnly: z.ZodOptional<z.ZodBoolean>;
    allowOtherApps: z.ZodOptional<z.ZodBoolean>;
    allowDsh: z.ZodOptional<z.ZodBoolean>;
    allowPlugins: z.ZodOptional<z.ZodBoolean>;
    exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
    runtimeToolName: z.ZodOptional<z.ZodString>;
    uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        file: "file";
        text: "text";
        screenshot: "screenshot";
    }>>>;
    screenshotMeta: z.ZodOptional<z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        imageParam: z.ZodOptional<z.ZodString>;
        textParam: z.ZodOptional<z.ZodString>;
        category: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const AppProvidesConfigSchema: z.ZodObject<{
    actions: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        handler: z.ZodOptional<z.ZodString>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        readOnly: z.ZodOptional<z.ZodBoolean>;
        allowOtherApps: z.ZodOptional<z.ZodBoolean>;
        allowDsh: z.ZodOptional<z.ZodBoolean>;
        allowPlugins: z.ZodOptional<z.ZodBoolean>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ExposedCapabilityInfoSchema: z.ZodObject<{
    appId: z.ZodString;
    appName: z.ZodString;
    action: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodString;
    mode: z.ZodEnum<{
        headless: "headless";
        "ui-rpc": "ui-rpc";
    }>;
    wakeMode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        auto: "auto";
        none: "none";
    }>>;
    timeoutMs: z.ZodOptional<z.ZodNumber>;
    readOnly: z.ZodBoolean;
    inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    exposure: z.ZodObject<{
        allowOtherApps: z.ZodBoolean;
        allowDsh: z.ZodBoolean;
        allowPlugins: z.ZodBoolean;
    }, z.core.$strip>;
    dshSkillName: z.ZodOptional<z.ZodString>;
    dshToolName: z.ZodOptional<z.ZodString>;
    exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
    runtimeToolName: z.ZodOptional<z.ZodString>;
    uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        file: "file";
        text: "text";
        screenshot: "screenshot";
    }>>>;
    screenshotMeta: z.ZodOptional<z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        imageParam: z.ZodOptional<z.ZodString>;
        textParam: z.ZodOptional<z.ZodString>;
        category: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    online: z.ZodBoolean;
}, z.core.$strip>;
export declare const AppCapabilityCatalogEntrySchema: z.ZodObject<{
    appId: z.ZodString;
    appName: z.ZodString;
    description: z.ZodString;
    version: z.ZodString;
    iconSvg: z.ZodOptional<z.ZodString>;
    iconDataUrl: z.ZodOptional<z.ZodString>;
    online: z.ZodBoolean;
    capabilities: z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        action: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        readOnly: z.ZodBoolean;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        exposure: z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>;
        dshSkillName: z.ZodOptional<z.ZodString>;
        dshToolName: z.ZodOptional<z.ZodString>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        online: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const DelegatedSessionInfoSchema: z.ZodObject<{
    sessionId: z.ZodString;
    appId: z.ZodString;
    appName: z.ZodString;
    title: z.ZodString;
    cwd: z.ZodString;
    preset: z.ZodString;
    prompt: z.ZodOptional<z.ZodString>;
    running: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodString;
    updatedAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const CapabilityInvokeOptionsSchema: z.ZodObject<{
    autoWake: z.ZodOptional<z.ZodBoolean>;
    timeoutMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const CapabilityInvokeResultSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    appId: z.ZodString;
    action: z.ZodString;
    mode: z.ZodEnum<{
        headless: "headless";
        "ui-rpc": "ui-rpc";
    }>;
    woke: z.ZodOptional<z.ZodBoolean>;
    durationMs: z.ZodNumber;
    result: z.ZodOptional<z.ZodUnknown>;
    error: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ModelSelectionChoiceSchema: z.ZodObject<{
    provider: z.ZodString;
    model: z.ZodString;
    reasoningEffort: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AppModelsConfigSchema: z.ZodObject<{
    primary: z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    auxiliary: z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const AppModelsStateSchema: z.ZodObject<{
    configured: z.ZodObject<{
        primary: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            reasoningEffort: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        auxiliary: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            reasoningEffort: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    effective: z.ZodObject<{
        primary: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            reasoningEffort: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        auxiliary: z.ZodNullable<z.ZodObject<{
            provider: z.ZodString;
            model: z.ZodString;
            reasoningEffort: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const LlmQueueStatsSchema: z.ZodObject<{
    active: z.ZodNumber;
    queued: z.ZodNumber;
    maxConcurrency: z.ZodNumber;
}, z.core.$strip>;
export declare const ModelCatalogPayloadSchema: z.ZodObject<{
    default: z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    routableProviders: z.ZodArray<z.ZodString>;
    groups: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        models: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            reasoning: z.ZodOptional<z.ZodObject<{
                efforts: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
                defaultEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    failures: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        message: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const VoiceStatusInfoSchema: z.ZodObject<{
    sttAvailable: z.ZodBoolean;
    sttProvider: z.ZodNullable<z.ZodString>;
    sttIsRemote: z.ZodBoolean;
    ttsAvailable: z.ZodBoolean;
    ttsProvider: z.ZodNullable<z.ZodString>;
    ttsIsRemote: z.ZodBoolean;
}, z.core.$strip>;
export declare const BridgeStatusInfoSchema: z.ZodObject<{
    running: z.ZodBoolean;
    host: z.ZodString;
    port: z.ZodNumber;
    httpUrl: z.ZodString;
    wsUrl: z.ZodString;
    startedAt: z.ZodString;
    runtimeFile: z.ZodString;
}, z.core.$strip>;
export declare const AppSettingFieldTypeSchema: z.ZodEnum<{
    number: "number";
    boolean: "boolean";
    path: "path";
    text: "text";
    select: "select";
}>;
export declare const AppSettingOptionSchema: z.ZodObject<{
    value: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AppSettingFieldSchema: z.ZodObject<{
    key: z.ZodString;
    type: z.ZodEnum<{
        number: "number";
        boolean: "boolean";
        path: "path";
        text: "text";
        select: "select";
    }>;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    group: z.ZodOptional<z.ZodString>;
    default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
    placeholder: z.ZodOptional<z.ZodString>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    pathKind: z.ZodOptional<z.ZodEnum<{
        file: "file";
        directory: "directory";
    }>>;
    secret: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const AppPendingUpgradeInfoSchema: z.ZodObject<{
    fromVersion: z.ZodString;
    toVersion: z.ZodString;
    packageName: z.ZodString;
    upstreamDir: z.ZodString;
    baselineCommit: z.ZodString;
    detectedAt: z.ZodString;
    changedFiles: z.ZodArray<z.ZodString>;
    dismissed: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const AppSummarySchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    version: z.ZodString;
    icon: z.ZodString;
    iconSvg: z.ZodOptional<z.ZodString>;
    iconDataUrl: z.ZodOptional<z.ZodString>;
    packageName: z.ZodOptional<z.ZodString>;
    appDir: z.ZodString;
    bundlePath: z.ZodString;
    bundleInstalled: z.ZodBoolean;
    running: z.ZodOptional<z.ZodBoolean>;
    runtimeType: z.ZodEnum<{
        custom: "custom";
        "native-shell": "native-shell";
    }>;
    formFactor: z.ZodEnum<{
        window: "window";
        floating: "floating";
        tray: "tray";
    }>;
    displayMode: z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>;
    hasMainView: z.ZodBoolean;
    source: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            created: "created";
            builtin: "builtin";
            github: "github";
            npm: "npm";
            archive: "archive";
            local: "local";
        }>;
        location: z.ZodOptional<z.ZodString>;
        ref: z.ZodOptional<z.ZodString>;
        subpath: z.ZodOptional<z.ZodString>;
        version: z.ZodOptional<z.ZodString>;
        builtinId: z.ZodOptional<z.ZodString>;
        installedAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    embedUrl: z.ZodOptional<z.ZodString>;
    primaryShortcut: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodObject<{
        agent: z.ZodBoolean;
        stt: z.ZodBoolean;
        tts: z.ZodBoolean;
        cua: z.ZodBoolean;
        schedule: z.ZodBoolean;
        mcp: z.ZodBoolean;
        skills: z.ZodBoolean;
        workspace: z.ZodBoolean;
    }, z.core.$strip>;
    cuaPolicy: z.ZodEnum<{
        ask: "ask";
        allow_always: "allow_always";
        deny: "deny";
    }>;
    mode: z.ZodOptional<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    buildSessionCount: z.ZodNumber;
    runtimeSessionCount: z.ZodNumber;
    runningSessionCount: z.ZodNumber;
    exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        handler: z.ZodOptional<z.ZodString>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        readOnly: z.ZodOptional<z.ZodBoolean>;
        allowOtherApps: z.ZodOptional<z.ZodBoolean>;
        allowDsh: z.ZodOptional<z.ZodBoolean>;
        allowPlugins: z.ZodOptional<z.ZodBoolean>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            number: "number";
            boolean: "boolean";
            path: "path";
            text: "text";
            select: "select";
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        group: z.ZodOptional<z.ZodString>;
        default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
        placeholder: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        step: z.ZodOptional<z.ZodNumber>;
        pathKind: z.ZodOptional<z.ZodEnum<{
            file: "file";
            directory: "directory";
        }>>;
        secret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    settingsEntry: z.ZodOptional<z.ZodString>;
    pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        fromVersion: z.ZodString;
        toVersion: z.ZodString;
        packageName: z.ZodString;
        upstreamDir: z.ZodString;
        baselineCommit: z.ZodString;
        detectedAt: z.ZodString;
        changedFiles: z.ZodArray<z.ZodString>;
        dismissed: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const AppManifestV2Schema: z.ZodObject<{
    schemaVersion: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    version: z.ZodString;
    icon: z.ZodString;
    packageName: z.ZodOptional<z.ZodString>;
    displayMode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>>;
    hasMainView: z.ZodOptional<z.ZodBoolean>;
    source: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            created: "created";
            builtin: "builtin";
            github: "github";
            npm: "npm";
            archive: "archive";
            local: "local";
        }>;
        location: z.ZodOptional<z.ZodString>;
        ref: z.ZodOptional<z.ZodString>;
        subpath: z.ZodOptional<z.ZodString>;
        version: z.ZodOptional<z.ZodString>;
        builtinId: z.ZodOptional<z.ZodString>;
        installedAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    category: z.ZodOptional<z.ZodString>;
    highlights: z.ZodOptional<z.ZodArray<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodString>;
    mode: z.ZodOptional<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
    runtime: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    capabilities: z.ZodOptional<z.ZodObject<{
        agent: z.ZodOptional<z.ZodBoolean>;
        stt: z.ZodOptional<z.ZodBoolean>;
        tts: z.ZodOptional<z.ZodBoolean>;
        cua: z.ZodOptional<z.ZodBoolean>;
        schedule: z.ZodOptional<z.ZodBoolean>;
        mcp: z.ZodOptional<z.ZodBoolean>;
        skills: z.ZodOptional<z.ZodBoolean>;
        workspace: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    permissions: z.ZodOptional<z.ZodObject<{
        cuaPolicy: z.ZodOptional<z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>>;
    }, z.core.$strip>>;
    provides: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    settings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            number: "number";
            boolean: "boolean";
            path: "path";
            text: "text";
            select: "select";
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        group: z.ZodOptional<z.ZodString>;
        default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
        placeholder: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        step: z.ZodOptional<z.ZodNumber>;
        pathKind: z.ZodOptional<z.ZodEnum<{
            file: "file";
            directory: "directory";
        }>>;
        secret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    settingsEntry: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AppSessionInfoSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    initialPrompt: z.ZodOptional<z.ZodString>;
    scopeKey: z.ZodOptional<z.ZodString>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    preview: z.ZodOptional<z.ZodString>;
    pinned: z.ZodOptional<z.ZodBoolean>;
    messageCount: z.ZodOptional<z.ZodNumber>;
    role: z.ZodEnum<{
        runtime: "runtime";
        build: "build";
    }>;
    running: z.ZodBoolean;
    cwd: z.ZodOptional<z.ZodString>;
    agentPreset: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
}, z.core.$strip>;
export declare const AppDetailSchema: z.ZodObject<{
    app: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        packageName: z.ZodOptional<z.ZodString>;
        appDir: z.ZodString;
        bundlePath: z.ZodString;
        bundleInstalled: z.ZodBoolean;
        running: z.ZodOptional<z.ZodBoolean>;
        runtimeType: z.ZodEnum<{
            custom: "custom";
            "native-shell": "native-shell";
        }>;
        formFactor: z.ZodEnum<{
            window: "window";
            floating: "floating";
            tray: "tray";
        }>;
        displayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        hasMainView: z.ZodBoolean;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        embedUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        cuaPolicy: z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        buildSessionCount: z.ZodNumber;
        runtimeSessionCount: z.ZodNumber;
        runningSessionCount: z.ZodNumber;
        exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
        pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fromVersion: z.ZodString;
            toVersion: z.ZodString;
            packageName: z.ZodString;
            upstreamDir: z.ZodString;
            baselineCommit: z.ZodString;
            detectedAt: z.ZodString;
            changedFiles: z.ZodArray<z.ZodString>;
            dismissed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    manifest: z.ZodObject<{
        schemaVersion: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>;
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        packageName: z.ZodOptional<z.ZodString>;
        displayMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>>;
        hasMainView: z.ZodOptional<z.ZodBoolean>;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        category: z.ZodOptional<z.ZodString>;
        highlights: z.ZodOptional<z.ZodArray<z.ZodString>>;
        createdAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        runtime: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        capabilities: z.ZodOptional<z.ZodObject<{
            agent: z.ZodOptional<z.ZodBoolean>;
            stt: z.ZodOptional<z.ZodBoolean>;
            tts: z.ZodOptional<z.ZodBoolean>;
            cua: z.ZodOptional<z.ZodBoolean>;
            schedule: z.ZodOptional<z.ZodBoolean>;
            mcp: z.ZodOptional<z.ZodBoolean>;
            skills: z.ZodOptional<z.ZodBoolean>;
            workspace: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        permissions: z.ZodOptional<z.ZodObject<{
            cuaPolicy: z.ZodOptional<z.ZodEnum<{
                ask: "ask";
                allow_always: "allow_always";
                deny: "deny";
            }>>;
        }, z.core.$strip>>;
        provides: z.ZodOptional<z.ZodObject<{
            actions: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                description: z.ZodString;
                mode: z.ZodEnum<{
                    headless: "headless";
                    "ui-rpc": "ui-rpc";
                }>;
                handler: z.ZodOptional<z.ZodString>;
                wakeMode: z.ZodOptional<z.ZodEnum<{
                    floating: "floating";
                    sidebar: "sidebar";
                    app: "app";
                    auto: "auto";
                    none: "none";
                }>>;
                timeoutMs: z.ZodOptional<z.ZodNumber>;
                inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                allowOtherApps: z.ZodOptional<z.ZodBoolean>;
                allowDsh: z.ZodOptional<z.ZodBoolean>;
                allowPlugins: z.ZodOptional<z.ZodBoolean>;
                exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
                runtimeToolName: z.ZodOptional<z.ZodString>;
                uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                    file: "file";
                    text: "text";
                    screenshot: "screenshot";
                }>>>;
                screenshotMeta: z.ZodOptional<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    description: z.ZodOptional<z.ZodString>;
                    imageParam: z.ZodOptional<z.ZodString>;
                    textParam: z.ZodOptional<z.ZodString>;
                    category: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        settings: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    sessions: z.ZodObject<{
        build: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            initialPrompt: z.ZodOptional<z.ZodString>;
            scopeKey: z.ZodOptional<z.ZodString>;
            hidden: z.ZodOptional<z.ZodBoolean>;
            preview: z.ZodOptional<z.ZodString>;
            pinned: z.ZodOptional<z.ZodBoolean>;
            messageCount: z.ZodOptional<z.ZodNumber>;
            role: z.ZodEnum<{
                runtime: "runtime";
                build: "build";
            }>;
            running: z.ZodBoolean;
            cwd: z.ZodOptional<z.ZodString>;
            agentPreset: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
            updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
        }, z.core.$strip>>;
        runtime: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            initialPrompt: z.ZodOptional<z.ZodString>;
            scopeKey: z.ZodOptional<z.ZodString>;
            hidden: z.ZodOptional<z.ZodBoolean>;
            preview: z.ZodOptional<z.ZodString>;
            pinned: z.ZodOptional<z.ZodBoolean>;
            messageCount: z.ZodOptional<z.ZodNumber>;
            role: z.ZodEnum<{
                runtime: "runtime";
                build: "build";
            }>;
            running: z.ZodBoolean;
            cwd: z.ZodOptional<z.ZodString>;
            agentPreset: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
            updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const BuiltinAppCatalogItemSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    version: z.ZodString;
    packageName: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    highlights: z.ZodOptional<z.ZodArray<z.ZodString>>;
    icon: z.ZodOptional<z.ZodString>;
    iconSvg: z.ZodOptional<z.ZodString>;
    iconDataUrl: z.ZodOptional<z.ZodString>;
    primaryShortcut: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodObject<{
        agent: z.ZodBoolean;
        stt: z.ZodBoolean;
        tts: z.ZodBoolean;
        cua: z.ZodBoolean;
        schedule: z.ZodBoolean;
        mcp: z.ZodBoolean;
        skills: z.ZodBoolean;
        workspace: z.ZodBoolean;
    }, z.core.$strip>;
    hasMainView: z.ZodBoolean;
    suggestedDisplayMode: z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>;
    installed: z.ZodBoolean;
    installedAppId: z.ZodOptional<z.ZodString>;
    installedVersion: z.ZodOptional<z.ZodString>;
    hasUpdate: z.ZodBoolean;
}, z.core.$strip>;
export declare const InstallAppCandidateSchema: z.ZodObject<{
    index: z.ZodNumber;
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    version: z.ZodString;
    icon: z.ZodOptional<z.ZodString>;
    iconSvg: z.ZodOptional<z.ZodString>;
    iconDataUrl: z.ZodOptional<z.ZodString>;
    primaryShortcut: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodObject<{
        agent: z.ZodBoolean;
        stt: z.ZodBoolean;
        tts: z.ZodBoolean;
        cua: z.ZodBoolean;
        schedule: z.ZodBoolean;
        mcp: z.ZodBoolean;
        skills: z.ZodBoolean;
        workspace: z.ZodBoolean;
    }, z.core.$strip>;
    hasMainView: z.ZodBoolean;
    suggestedDisplayMode: z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>;
    source: z.ZodObject<{
        kind: z.ZodEnum<{
            created: "created";
            builtin: "builtin";
            github: "github";
            npm: "npm";
            archive: "archive";
            local: "local";
        }>;
        location: z.ZodOptional<z.ZodString>;
        ref: z.ZodOptional<z.ZodString>;
        subpath: z.ZodOptional<z.ZodString>;
        version: z.ZodOptional<z.ZodString>;
        builtinId: z.ZodOptional<z.ZodString>;
        installedAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    subpath: z.ZodOptional<z.ZodString>;
    alreadyInstalled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const InstallPreviewPayloadSchema: z.ZodObject<{
    stagingId: z.ZodString;
    candidates: z.ZodArray<z.ZodObject<{
        index: z.ZodNumber;
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        hasMainView: z.ZodBoolean;
        suggestedDisplayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        source: z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        subpath: z.ZodOptional<z.ZodString>;
        alreadyInstalled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const CapabilityApprovalDecisionSchema: z.ZodEnum<{
    allow_always: "allow_always";
    deny: "deny";
    allow_once: "allow_once";
}>;
export declare const CapabilityApprovalRequestSchema: z.ZodObject<{
    approvalId: z.ZodString;
    appId: z.ZodString;
    appName: z.ZodString;
    capability: z.ZodEnum<{
        agent: "agent";
        stt: "stt";
        tts: "tts";
        cua: "cua";
        schedule: "schedule";
        mcp: "mcp";
        skills: "skills";
        workspace: "workspace";
    }>;
    action: z.ZodString;
    summary: z.ZodString;
    details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    createdAt: z.ZodNumber;
    expiresAt: z.ZodNumber;
}, z.core.$strip>;
export declare const PendingNavIntentSchema: z.ZodObject<{
    view: z.ZodEnum<{
        troubleshoot: "troubleshoot";
        create: "create";
        detail: "detail";
        list: "list";
    }>;
    appId: z.ZodOptional<z.ZodString>;
    sessionId: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
}, z.core.$strip>;
export declare const ActiveBuildSummarySchema: z.ZodObject<{
    appId: z.ZodString;
    appName: z.ZodString;
    sessionId: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    initialPrompt: z.ZodOptional<z.ZodString>;
    running: z.ZodBoolean;
    phase: z.ZodOptional<z.ZodEnum<{
        thinking: "thinking";
        tool: "tool";
        subagent: "subagent";
        approval: "approval";
        question: "question";
        idle: "idle";
    }>>;
    detail: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const HubSessionItemSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    appId: z.ZodOptional<z.ZodString>;
    appName: z.ZodOptional<z.ZodString>;
    initialPrompt: z.ZodOptional<z.ZodString>;
    preview: z.ZodOptional<z.ZodString>;
    running: z.ZodBoolean;
    pinned: z.ZodOptional<z.ZodBoolean>;
    messageCount: z.ZodOptional<z.ZodNumber>;
    createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
}, z.core.$strip>;
export declare const DiagnosticCheckItemSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    status: z.ZodEnum<{
        error: "error";
        ok: "ok";
        warn: "warn";
    }>;
    summary: z.ZodString;
    detail: z.ZodOptional<z.ZodString>;
    fixable: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const DiagnosticsReportSchema: z.ZodObject<{
    checkedAt: z.ZodString;
    overall: z.ZodEnum<{
        error: "error";
        ok: "ok";
        warn: "warn";
    }>;
    checks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        status: z.ZodEnum<{
            error: "error";
            ok: "ok";
            warn: "warn";
        }>;
        summary: z.ZodString;
        detail: z.ZodOptional<z.ZodString>;
        fixable: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    bridgeUrl: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const CreationPromptStatusSchema: z.ZodObject<{
    running: z.ZodBoolean;
    timeline: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    lastError: z.ZodOptional<z.ZodString>;
    lastAssistantText: z.ZodOptional<z.ZodString>;
    messages: z.ZodOptional<z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    appId: z.ZodOptional<z.ZodString>;
    appName: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    initialPrompt: z.ZodOptional<z.ZodString>;
    bundleInstalled: z.ZodOptional<z.ZodBoolean>;
    pendingInput: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        approval: "approval";
        question: "question";
        other: "other";
    }>>>;
    liveActivity: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export declare const AppCenterStatePayloadSchema: z.ZodObject<{
    mode: z.ZodNullable<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
    onboardingCompletedVersion: z.ZodNumber;
    currentOnboardingVersion: z.ZodNumber;
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        betterAsk: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        visualChat: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
    }, z.core.$strip>;
    appModels: z.ZodObject<{
        configured: z.ZodObject<{
            primary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            auxiliary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        effective: z.ZodObject<{
            primary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            auxiliary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    llmMaxConcurrency: z.ZodNumber;
    llmQueue: z.ZodOptional<z.ZodObject<{
        active: z.ZodNumber;
        queued: z.ZodNumber;
        maxConcurrency: z.ZodNumber;
    }, z.core.$strip>>;
    builtinApps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        packageName: z.ZodOptional<z.ZodString>;
        category: z.ZodOptional<z.ZodString>;
        highlights: z.ZodOptional<z.ZodArray<z.ZodString>>;
        icon: z.ZodOptional<z.ZodString>;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        hasMainView: z.ZodBoolean;
        suggestedDisplayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        installed: z.ZodBoolean;
        installedAppId: z.ZodOptional<z.ZodString>;
        installedVersion: z.ZodOptional<z.ZodString>;
        hasUpdate: z.ZodBoolean;
    }, z.core.$strip>>;
    hotkeys: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    helper: z.ZodOptional<z.ZodObject<{
        installed: z.ZodBoolean;
        running: z.ZodBoolean;
        pid: z.ZodOptional<z.ZodNumber>;
        port: z.ZodOptional<z.ZodNumber>;
        bundlePath: z.ZodString;
        binarySha: z.ZodOptional<z.ZodString>;
        micPermission: z.ZodOptional<z.ZodEnum<{
            unknown: "unknown";
            authorized: "authorized";
            denied: "denied";
            notDetermined: "notDetermined";
        }>>;
        screenRecordingGranted: z.ZodOptional<z.ZodBoolean>;
        accessibilityTrusted: z.ZodOptional<z.ZodBoolean>;
        hotkeys: z.ZodOptional<z.ZodArray<z.ZodString>>;
        floatingPanels: z.ZodOptional<z.ZodArray<z.ZodString>>;
        hotkeyConflicts: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            shortcut: z.ZodString;
            error: z.ZodString;
        }, z.core.$strip>>>;
        error: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    bridge: z.ZodNullable<z.ZodObject<{
        running: z.ZodBoolean;
        host: z.ZodString;
        port: z.ZodNumber;
        httpUrl: z.ZodString;
        wsUrl: z.ZodString;
        startedAt: z.ZodString;
        runtimeFile: z.ZodString;
    }, z.core.$strip>>;
    apps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        packageName: z.ZodOptional<z.ZodString>;
        appDir: z.ZodString;
        bundlePath: z.ZodString;
        bundleInstalled: z.ZodBoolean;
        running: z.ZodOptional<z.ZodBoolean>;
        runtimeType: z.ZodEnum<{
            custom: "custom";
            "native-shell": "native-shell";
        }>;
        formFactor: z.ZodEnum<{
            window: "window";
            floating: "floating";
            tray: "tray";
        }>;
        displayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        hasMainView: z.ZodBoolean;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        embedUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        cuaPolicy: z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        buildSessionCount: z.ZodNumber;
        runtimeSessionCount: z.ZodNumber;
        runningSessionCount: z.ZodNumber;
        exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
        pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fromVersion: z.ZodString;
            toVersion: z.ZodString;
            packageName: z.ZodString;
            upstreamDir: z.ZodString;
            baselineCommit: z.ZodString;
            detectedAt: z.ZodString;
            changedFiles: z.ZodArray<z.ZodString>;
            dismissed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    activeBuilds: z.ZodOptional<z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        sessionId: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        initialPrompt: z.ZodOptional<z.ZodString>;
        running: z.ZodBoolean;
        phase: z.ZodOptional<z.ZodEnum<{
            thinking: "thinking";
            tool: "tool";
            subagent: "subagent";
            approval: "approval";
            question: "question";
            idle: "idle";
        }>>;
        detail: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    hubSessions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        appId: z.ZodOptional<z.ZodString>;
        appName: z.ZodOptional<z.ZodString>;
        initialPrompt: z.ZodOptional<z.ZodString>;
        preview: z.ZodOptional<z.ZodString>;
        running: z.ZodBoolean;
        pinned: z.ZodOptional<z.ZodBoolean>;
        messageCount: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
        updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    }, z.core.$strip>>>;
    pendingApprovals: z.ZodArray<z.ZodObject<{
        approvalId: z.ZodString;
        appId: z.ZodString;
        appName: z.ZodString;
        capability: z.ZodEnum<{
            agent: "agent";
            stt: "stt";
            tts: "tts";
            cua: "cua";
            schedule: "schedule";
            mcp: "mcp";
            skills: "skills";
            workspace: "workspace";
        }>;
        action: z.ZodString;
        summary: z.ZodString;
        details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodNumber;
        expiresAt: z.ZodNumber;
    }, z.core.$strip>>;
    pendingNav: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        view: z.ZodEnum<{
            troubleshoot: "troubleshoot";
            create: "create";
            detail: "detail";
            list: "list";
        }>;
        appId: z.ZodOptional<z.ZodString>;
        sessionId: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>>>;
    speechAvailable: z.ZodBoolean;
    voice: z.ZodObject<{
        sttAvailable: z.ZodBoolean;
        sttProvider: z.ZodNullable<z.ZodString>;
        sttIsRemote: z.ZodBoolean;
        ttsAvailable: z.ZodBoolean;
        ttsProvider: z.ZodNullable<z.ZodString>;
        ttsIsRemote: z.ZodBoolean;
    }, z.core.$strip>;
    paths: z.ZodObject<{
        appsDir: z.ZodString;
        applicationsDir: z.ZodString;
    }, z.core.$strip>;
    defaultCuaPolicy: z.ZodEnum<{
        ask: "ask";
        deny: "deny";
    }>;
    exposedCapabilities: z.ZodOptional<z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        action: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        readOnly: z.ZodBoolean;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        exposure: z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>;
        dshSkillName: z.ZodOptional<z.ZodString>;
        dshToolName: z.ZodOptional<z.ZodString>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        online: z.ZodBoolean;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const AppCenterStreamEventSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"apps-changed">;
    appId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"plugin-scopes-changed">;
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        betterAsk: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        visualChat: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
    }, z.core.$strip>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"hidden-sessions-changed">;
    sessionIds: z.ZodArray<z.ZodString>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"pending-nav">;
    nav: z.ZodObject<{
        view: z.ZodEnum<{
            troubleshoot: "troubleshoot";
            create: "create";
            detail: "detail";
            list: "list";
        }>;
        appId: z.ZodOptional<z.ZodString>;
        sessionId: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"approvals-changed">;
    pendingApprovals: z.ZodArray<z.ZodObject<{
        approvalId: z.ZodString;
        appId: z.ZodString;
        appName: z.ZodString;
        capability: z.ZodEnum<{
            agent: "agent";
            stt: "stt";
            tts: "tts";
            cua: "cua";
            schedule: "schedule";
            mcp: "mcp";
            skills: "skills";
            workspace: "workspace";
        }>;
        action: z.ZodString;
        summary: z.ZodString;
        details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodNumber;
        expiresAt: z.ZodNumber;
    }, z.core.$strip>>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"hotkeys-changed">;
    hotkeys: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    conflicts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        shortcut: z.ZodString;
        error: z.ZodString;
    }, z.core.$strip>>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"capabilities-changed">;
    appId: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        action: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        readOnly: z.ZodBoolean;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        exposure: z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>;
        dshSkillName: z.ZodOptional<z.ZodString>;
        dshToolName: z.ZodOptional<z.ZodString>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        online: z.ZodBoolean;
    }, z.core.$strip>>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"navigate-app">;
    appId: z.ZodString;
    reason: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"open-session">;
    sessionId: z.ZodString;
    appId: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    cwd: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"delegated-session-created">;
    session: z.ZodObject<{
        sessionId: z.ZodString;
        appId: z.ZodString;
        appName: z.ZodString;
        title: z.ZodString;
        cwd: z.ZodString;
        preset: z.ZodString;
        prompt: z.ZodOptional<z.ZodString>;
        running: z.ZodOptional<z.ZodBoolean>;
        createdAt: z.ZodString;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"build-activity">;
    sessionId: z.ZodString;
    appId: z.ZodOptional<z.ZodString>;
    activeBuilds: z.ZodOptional<z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        sessionId: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        initialPrompt: z.ZodOptional<z.ZodString>;
        running: z.ZodBoolean;
        phase: z.ZodOptional<z.ZodEnum<{
            thinking: "thinking";
            tool: "tool";
            subagent: "subagent";
            approval: "approval";
            question: "question";
            idle: "idle";
        }>>;
        detail: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    timestamp: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"state-invalidated">;
    reason: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodNumber;
}, z.core.$strip>], "type">;
export declare const ListAppsResultSchema: z.ZodObject<{
    apps: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        packageName: z.ZodOptional<z.ZodString>;
        appDir: z.ZodString;
        bundlePath: z.ZodString;
        bundleInstalled: z.ZodBoolean;
        running: z.ZodOptional<z.ZodBoolean>;
        runtimeType: z.ZodEnum<{
            custom: "custom";
            "native-shell": "native-shell";
        }>;
        formFactor: z.ZodEnum<{
            window: "window";
            floating: "floating";
            tray: "tray";
        }>;
        displayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        hasMainView: z.ZodBoolean;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        embedUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        cuaPolicy: z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        buildSessionCount: z.ZodNumber;
        runtimeSessionCount: z.ZodNumber;
        runningSessionCount: z.ZodNumber;
        exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
        pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fromVersion: z.ZodString;
            toVersion: z.ZodString;
            packageName: z.ZodString;
            upstreamDir: z.ZodString;
            baselineCommit: z.ZodString;
            detectedAt: z.ZodString;
            changedFiles: z.ZodArray<z.ZodString>;
            dismissed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const GetAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const LaunchAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const LaunchAppResultSchema: z.ZodObject<{
    bundlePath: z.ZodString;
    launched: z.ZodBoolean;
    mode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>>;
}, z.core.$strip>;
export declare const QuitAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const QuitAppResultSchema: z.ZodObject<{
    quitAttempted: z.ZodBoolean;
    signaledPids: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>;
export declare const RepackAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    relaunch: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const RepackAppResultSchema: z.ZodObject<{
    bundlePath: z.ZodString;
    signed: z.ZodBoolean;
    relaunched: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const DeleteAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    removeFiles: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const DeleteAppResultSchema: z.ZodObject<{
    deleted: z.ZodLiteral<true>;
}, z.core.$strip>;
export declare const UpdateAppMetaRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    iconSvg: z.ZodOptional<z.ZodString>;
    iconDataUrl: z.ZodOptional<z.ZodString>;
    displayMode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>>;
}, z.core.$strip>;
export declare const UpdateCapabilitiesRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    capabilities: z.ZodObject<{
        agent: z.ZodOptional<z.ZodBoolean>;
        stt: z.ZodOptional<z.ZodBoolean>;
        tts: z.ZodOptional<z.ZodBoolean>;
        cua: z.ZodOptional<z.ZodBoolean>;
        schedule: z.ZodOptional<z.ZodBoolean>;
        mcp: z.ZodOptional<z.ZodBoolean>;
        skills: z.ZodOptional<z.ZodBoolean>;
        workspace: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
    cuaPolicy: z.ZodOptional<z.ZodEnum<{
        ask: "ask";
        allow_always: "allow_always";
        deny: "deny";
    }>>;
}, z.core.$strip>;
export declare const AppResultSchema: z.ZodObject<{
    app: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        packageName: z.ZodOptional<z.ZodString>;
        appDir: z.ZodString;
        bundlePath: z.ZodString;
        bundleInstalled: z.ZodBoolean;
        running: z.ZodOptional<z.ZodBoolean>;
        runtimeType: z.ZodEnum<{
            custom: "custom";
            "native-shell": "native-shell";
        }>;
        formFactor: z.ZodEnum<{
            window: "window";
            floating: "floating";
            tray: "tray";
        }>;
        displayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        hasMainView: z.ZodBoolean;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        embedUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        cuaPolicy: z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        buildSessionCount: z.ZodNumber;
        runtimeSessionCount: z.ZodNumber;
        runningSessionCount: z.ZodNumber;
        exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
        pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fromVersion: z.ZodString;
            toVersion: z.ZodString;
            packageName: z.ZodString;
            upstreamDir: z.ZodString;
            baselineCommit: z.ZodString;
            detectedAt: z.ZodString;
            changedFiles: z.ZodArray<z.ZodString>;
            dismissed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const InspectInstallSourceRequestSchema: z.ZodObject<{
    sourceType: z.ZodEnum<{
        github: "github";
        npm: "npm";
        archive: "archive";
        local: "local";
    }>;
    location: z.ZodString;
    ref: z.ZodOptional<z.ZodString>;
    subpath: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ConfirmInstallAppRequestSchema: z.ZodObject<{
    stagingId: z.ZodString;
    candidateIndex: z.ZodOptional<z.ZodNumber>;
    appId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    displayMode: z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>;
    overwrite: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const CancelInstallStagingRequestSchema: z.ZodObject<{
    stagingId: z.ZodString;
}, z.core.$strip>;
export declare const CancelInstallStagingResultSchema: z.ZodObject<{
    canceled: z.ZodBoolean;
}, z.core.$strip>;
export declare const CheckAppUpdateRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const CheckAppUpdateResultSchema: z.ZodObject<{
    hasUpdate: z.ZodBoolean;
    currentVersion: z.ZodString;
    latestVersion: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const UpdateInstalledAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const ListBuiltinAppsResultSchema: z.ZodObject<{
    builtins: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        packageName: z.ZodOptional<z.ZodString>;
        category: z.ZodOptional<z.ZodString>;
        highlights: z.ZodOptional<z.ZodArray<z.ZodString>>;
        icon: z.ZodOptional<z.ZodString>;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        hasMainView: z.ZodBoolean;
        suggestedDisplayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        installed: z.ZodBoolean;
        installedAppId: z.ZodOptional<z.ZodString>;
        installedVersion: z.ZodOptional<z.ZodString>;
        hasUpdate: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const InstallBuiltinAppRequestSchema: z.ZodObject<{
    builtinId: z.ZodString;
    displayMode: z.ZodOptional<z.ZodEnum<{
        floating: "floating";
        sidebar: "sidebar";
        app: "app";
        both: "both";
    }>>;
    overwrite: z.ZodOptional<z.ZodBoolean>;
    preferLocal: z.ZodOptional<z.ZodBoolean>;
    preferRemote: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const PickLocalInstallPathRequestSchema: z.ZodObject<{
    kind: z.ZodEnum<{
        file: "file";
        archive: "archive";
        directory: "directory";
    }>;
}, z.core.$strip>;
export declare const PickLocalInstallPathResultSchema: z.ZodObject<{
    path: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const GetAppSettingsRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const GetAppSettingsResultSchema: z.ZodObject<{
    appId: z.ZodString;
    schema: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            number: "number";
            boolean: "boolean";
            path: "path";
            text: "text";
            select: "select";
        }>;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        group: z.ZodOptional<z.ZodString>;
        default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
        placeholder: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        step: z.ZodOptional<z.ZodNumber>;
        pathKind: z.ZodOptional<z.ZodEnum<{
            file: "file";
            directory: "directory";
        }>>;
        secret: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    values: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    settingsEntry: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const UpdateAppSettingsRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    values: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>;
export declare const UpdateAppSettingsResultSchema: z.ZodObject<{
    appId: z.ZodString;
    values: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>;
export declare const StartUpgradeAppRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    mode: z.ZodOptional<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
}, z.core.$strip>;
export declare const StartUpgradeAppResultSchema: z.ZodObject<{
    sessionId: z.ZodString;
    presetId: z.ZodString;
    appId: z.ZodString;
    fromVersion: z.ZodString;
    toVersion: z.ZodString;
}, z.core.$strip>;
export declare const ResetAppToUpstreamRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const ResetAppToUpstreamResultSchema: z.ZodObject<{
    app: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        icon: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        packageName: z.ZodOptional<z.ZodString>;
        appDir: z.ZodString;
        bundlePath: z.ZodString;
        bundleInstalled: z.ZodBoolean;
        running: z.ZodOptional<z.ZodBoolean>;
        runtimeType: z.ZodEnum<{
            custom: "custom";
            "native-shell": "native-shell";
        }>;
        formFactor: z.ZodEnum<{
            window: "window";
            floating: "floating";
            tray: "tray";
        }>;
        displayMode: z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            both: "both";
        }>;
        hasMainView: z.ZodBoolean;
        source: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                created: "created";
                builtin: "builtin";
                github: "github";
                npm: "npm";
                archive: "archive";
                local: "local";
            }>;
            location: z.ZodOptional<z.ZodString>;
            ref: z.ZodOptional<z.ZodString>;
            subpath: z.ZodOptional<z.ZodString>;
            version: z.ZodOptional<z.ZodString>;
            builtinId: z.ZodOptional<z.ZodString>;
            installedAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        embedUrl: z.ZodOptional<z.ZodString>;
        primaryShortcut: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodObject<{
            agent: z.ZodBoolean;
            stt: z.ZodBoolean;
            tts: z.ZodBoolean;
            cua: z.ZodBoolean;
            schedule: z.ZodBoolean;
            mcp: z.ZodBoolean;
            skills: z.ZodBoolean;
            workspace: z.ZodBoolean;
        }, z.core.$strip>;
        cuaPolicy: z.ZodEnum<{
            ask: "ask";
            allow_always: "allow_always";
            deny: "deny";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            ordinary: "ordinary";
            professional: "professional";
        }>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
        buildSessionCount: z.ZodNumber;
        runtimeSessionCount: z.ZodNumber;
        runningSessionCount: z.ZodNumber;
        exposedActions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            handler: z.ZodOptional<z.ZodString>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
            allowOtherApps: z.ZodOptional<z.ZodBoolean>;
            allowDsh: z.ZodOptional<z.ZodBoolean>;
            allowPlugins: z.ZodOptional<z.ZodBoolean>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        settingsSchema: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                number: "number";
                boolean: "boolean";
                path: "path";
                text: "text";
                select: "select";
            }>;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            group: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodString, z.ZodNumber]>>;
            placeholder: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            min: z.ZodOptional<z.ZodNumber>;
            max: z.ZodOptional<z.ZodNumber>;
            step: z.ZodOptional<z.ZodNumber>;
            pathKind: z.ZodOptional<z.ZodEnum<{
                file: "file";
                directory: "directory";
            }>>;
            secret: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
        settingsEntry: z.ZodOptional<z.ZodString>;
        pendingUpgrade: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            fromVersion: z.ZodString;
            toVersion: z.ZodString;
            packageName: z.ZodString;
            upstreamDir: z.ZodString;
            baselineCommit: z.ZodString;
            detectedAt: z.ZodString;
            changedFiles: z.ZodArray<z.ZodString>;
            dismissed: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    backupBranch: z.ZodOptional<z.ZodString>;
    version: z.ZodString;
}, z.core.$strip>;
export declare const DismissPendingUpgradeRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const DismissPendingUpgradeResultSchema: z.ZodObject<{
    ok: z.ZodLiteral<true>;
    appId: z.ZodString;
}, z.core.$strip>;
export declare const SmartRecommendationCategorySchema: z.ZodEnum<{
    build: "build";
    compose: "compose";
    modify: "modify";
}>;
export declare const SmartRecommendationIconKindSchema: z.ZodEnum<{
    layers: "layers";
    zap: "zap";
    pencil: "pencil";
    inbox: "inbox";
    mic: "mic";
    compass: "compass";
    book: "book";
    timer: "timer";
    folder: "folder";
    sparkles: "sparkles";
}>;
export declare const SmartRecommendationDtoSchema: z.ZodObject<{
    id: z.ZodString;
    category: z.ZodEnum<{
        build: "build";
        compose: "compose";
        modify: "modify";
    }>;
    iconKind: z.ZodEnum<{
        layers: "layers";
        zap: "zap";
        pencil: "pencil";
        inbox: "inbox";
        mic: "mic";
        compass: "compass";
        book: "book";
        timer: "timer";
        folder: "folder";
        sparkles: "sparkles";
    }>;
    title: z.ZodString;
    description: z.ZodString;
    badge: z.ZodString;
    actionLabel: z.ZodOptional<z.ZodString>;
    prompt: z.ZodString;
    appIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const GenerateSmartRecommendationsRequestSchema: z.ZodObject<{
    locale: z.ZodOptional<z.ZodEnum<{
        zh: "zh";
        en: "en";
    }>>;
    refresh: z.ZodOptional<z.ZodBoolean>;
    recentHint: z.ZodOptional<z.ZodString>;
    excludeTitles: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const GenerateSmartRecommendationsResultSchema: z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        category: z.ZodEnum<{
            build: "build";
            compose: "compose";
            modify: "modify";
        }>;
        iconKind: z.ZodEnum<{
            layers: "layers";
            zap: "zap";
            pencil: "pencil";
            inbox: "inbox";
            mic: "mic";
            compass: "compass";
            book: "book";
            timer: "timer";
            folder: "folder";
            sparkles: "sparkles";
        }>;
        title: z.ZodString;
        description: z.ZodString;
        badge: z.ZodString;
        actionLabel: z.ZodOptional<z.ZodString>;
        prompt: z.ZodString;
        appIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    usedAi: z.ZodBoolean;
    generatedAt: z.ZodString;
}, z.core.$strip>;
export declare const ListCapabilityCatalogRequestSchema: z.ZodObject<{
    includeDisabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const ListCapabilityCatalogResultSchema: z.ZodObject<{
    apps: z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        description: z.ZodString;
        version: z.ZodString;
        iconSvg: z.ZodOptional<z.ZodString>;
        iconDataUrl: z.ZodOptional<z.ZodString>;
        online: z.ZodBoolean;
        capabilities: z.ZodArray<z.ZodObject<{
            appId: z.ZodString;
            appName: z.ZodString;
            action: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodString;
            mode: z.ZodEnum<{
                headless: "headless";
                "ui-rpc": "ui-rpc";
            }>;
            wakeMode: z.ZodOptional<z.ZodEnum<{
                floating: "floating";
                sidebar: "sidebar";
                app: "app";
                auto: "auto";
                none: "none";
            }>>;
            timeoutMs: z.ZodOptional<z.ZodNumber>;
            readOnly: z.ZodBoolean;
            inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            exposure: z.ZodObject<{
                allowOtherApps: z.ZodBoolean;
                allowDsh: z.ZodBoolean;
                allowPlugins: z.ZodBoolean;
            }, z.core.$strip>;
            dshSkillName: z.ZodOptional<z.ZodString>;
            dshToolName: z.ZodOptional<z.ZodString>;
            exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
            runtimeToolName: z.ZodOptional<z.ZodString>;
            uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                file: "file";
                text: "text";
                screenshot: "screenshot";
            }>>>;
            screenshotMeta: z.ZodOptional<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
                imageParam: z.ZodOptional<z.ZodString>;
                textParam: z.ZodOptional<z.ZodString>;
                category: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            online: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ListCapabilitiesRequestSchema: z.ZodObject<{
    appId: z.ZodOptional<z.ZodString>;
    includeDisabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const ListCapabilitiesResultSchema: z.ZodObject<{
    capabilities: z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        action: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        readOnly: z.ZodBoolean;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        exposure: z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>;
        dshSkillName: z.ZodOptional<z.ZodString>;
        dshToolName: z.ZodOptional<z.ZodString>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        online: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const GetCapabilitySchemaRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    action: z.ZodString;
}, z.core.$strip>;
export declare const GetCapabilitySchemaResultSchema: z.ZodObject<{
    capability: z.ZodObject<{
        appId: z.ZodString;
        appName: z.ZodString;
        action: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        mode: z.ZodEnum<{
            headless: "headless";
            "ui-rpc": "ui-rpc";
        }>;
        wakeMode: z.ZodOptional<z.ZodEnum<{
            floating: "floating";
            sidebar: "sidebar";
            app: "app";
            auto: "auto";
            none: "none";
        }>>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        readOnly: z.ZodBoolean;
        inputSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        outputSchema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        exposure: z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>;
        dshSkillName: z.ZodOptional<z.ZodString>;
        dshToolName: z.ZodOptional<z.ZodString>;
        exposeToSelfRuntime: z.ZodOptional<z.ZodBoolean>;
        runtimeToolName: z.ZodOptional<z.ZodString>;
        uiContexts: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            file: "file";
            text: "text";
            screenshot: "screenshot";
        }>>>;
        screenshotMeta: z.ZodOptional<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            imageParam: z.ZodOptional<z.ZodString>;
            textParam: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        online: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const InvokeCapabilityRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    action: z.ZodString;
    input: z.ZodOptional<z.ZodUnknown>;
    options: z.ZodOptional<z.ZodObject<{
        autoWake: z.ZodOptional<z.ZodBoolean>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const GetCapabilityPolicyRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const GetCapabilityPolicyResultSchema: z.ZodObject<{
    appId: z.ZodString;
    policy: z.ZodObject<{
        appId: z.ZodString;
        actions: z.ZodRecord<z.ZodString, z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>>;
        allowCallOtherApps: z.ZodBoolean;
        callOtherAppsScope: z.ZodEnum<{
            all: "all";
            selected: "selected";
        }>;
        allowedTargets: z.ZodArray<z.ZodObject<{
            appId: z.ZodString;
            actions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
        allowDshDelegation: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const UpdateCapabilityPolicyRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    actions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        allowOtherApps: z.ZodOptional<z.ZodBoolean>;
        allowDsh: z.ZodOptional<z.ZodBoolean>;
        allowPlugins: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    allowCallOtherApps: z.ZodOptional<z.ZodBoolean>;
    callOtherAppsScope: z.ZodOptional<z.ZodEnum<{
        all: "all";
        selected: "selected";
    }>>;
    allowedTargets: z.ZodOptional<z.ZodArray<z.ZodObject<{
        appId: z.ZodString;
        actions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>;
    allowDshDelegation: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const UpdateCapabilityPolicyResultSchema: z.ZodObject<{
    appId: z.ZodString;
    policy: z.ZodObject<{
        appId: z.ZodString;
        actions: z.ZodRecord<z.ZodString, z.ZodObject<{
            allowOtherApps: z.ZodBoolean;
            allowDsh: z.ZodBoolean;
            allowPlugins: z.ZodBoolean;
        }, z.core.$strip>>;
        allowCallOtherApps: z.ZodBoolean;
        callOtherAppsScope: z.ZodEnum<{
            all: "all";
            selected: "selected";
        }>;
        allowedTargets: z.ZodArray<z.ZodObject<{
            appId: z.ZodString;
            actions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
        allowDshDelegation: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const StartCreateRequestSchema: z.ZodObject<{
    idea: z.ZodString;
    mode: z.ZodOptional<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    skipSelfVerify: z.ZodOptional<z.ZodBoolean>;
    model: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const StartCreateResultSchema: z.ZodObject<{
    appId: z.ZodString;
    appDir: z.ZodString;
    sessionId: z.ZodString;
    presetId: z.ZodString;
}, z.core.$strip>;
export declare const StartHubChatRequestSchema: z.ZodObject<{
    prompt: z.ZodString;
    mode: z.ZodOptional<z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>>;
    mentionedAppIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    skipSelfVerify: z.ZodOptional<z.ZodBoolean>;
    model: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const StartHubChatResultSchema: z.ZodObject<{
    sessionId: z.ZodString;
    presetId: z.ZodString;
    cwd: z.ZodString;
    title: z.ZodString;
    appId: z.ZodOptional<z.ZodString>;
    appName: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ListHubSessionsResultSchema: z.ZodObject<{
    sessions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        appId: z.ZodOptional<z.ZodString>;
        appName: z.ZodOptional<z.ZodString>;
        initialPrompt: z.ZodOptional<z.ZodString>;
        preview: z.ZodOptional<z.ZodString>;
        running: z.ZodBoolean;
        pinned: z.ZodOptional<z.ZodBoolean>;
        messageCount: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
        updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const UpdateHubSessionRequestSchema: z.ZodObject<{
    sessionId: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    pinned: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const UpdateHubSessionResultSchema: z.ZodObject<{
    session: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        appId: z.ZodOptional<z.ZodString>;
        appName: z.ZodOptional<z.ZodString>;
        initialPrompt: z.ZodOptional<z.ZodString>;
        preview: z.ZodOptional<z.ZodString>;
        running: z.ZodBoolean;
        pinned: z.ZodOptional<z.ZodBoolean>;
        messageCount: z.ZodOptional<z.ZodNumber>;
        createdAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
        updatedAt: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const DeleteHubSessionRequestSchema: z.ZodObject<{
    sessionId: z.ZodString;
}, z.core.$strip>;
export declare const DeleteHubSessionResultSchema: z.ZodObject<{
    deleted: z.ZodBoolean;
}, z.core.$strip>;
export declare const StartIterateRegionSchema: z.ZodObject<{
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    w: z.ZodOptional<z.ZodNumber>;
    h: z.ZodOptional<z.ZodNumber>;
    viewportWidth: z.ZodOptional<z.ZodNumber>;
    viewportHeight: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const StartIterateRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    instruction: z.ZodOptional<z.ZodString>;
    skipSelfVerify: z.ZodOptional<z.ZodBoolean>;
    model: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    screenshotDataUrl: z.ZodOptional<z.ZodString>;
    region: z.ZodOptional<z.ZodObject<{
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        w: z.ZodOptional<z.ZodNumber>;
        h: z.ZodOptional<z.ZodNumber>;
        viewportWidth: z.ZodOptional<z.ZodNumber>;
        viewportHeight: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    domHint: z.ZodOptional<z.ZodString>;
    hasAnnotations: z.ZodOptional<z.ZodBoolean>;
    openBuildPanel: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const StartIterateResultSchema: z.ZodObject<{
    sessionId: z.ZodString;
    presetId: z.ZodString;
    buildPanelOpened: z.ZodOptional<z.ZodBoolean>;
    imageFallbackUsed: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const OpenBuildPanelRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    sessionId: z.ZodString;
}, z.core.$strip>;
export declare const OpenBuildPanelResultSchema: z.ZodObject<{
    opened: z.ZodBoolean;
}, z.core.$strip>;
export declare const GetCreationPromptStatusRequestSchema: z.ZodObject<{
    sessionId: z.ZodString;
}, z.core.$strip>;
export declare const ReadVisualFileRequestSchema: z.ZodObject<{
    sessionId: z.ZodOptional<z.ZodString>;
    appId: z.ZodOptional<z.ZodString>;
    visualPath: z.ZodString;
}, z.core.$strip>;
export declare const ReadVisualFileResultSchema: z.ZodObject<{
    html: z.ZodString;
    resolvedPath: z.ZodString;
}, z.core.$strip>;
export declare const SelectSessionModelRequestSchema: z.ZodObject<{
    sessionId: z.ZodString;
    provider: z.ZodString;
    model: z.ZodString;
    reasoningEffort: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const SelectSessionModelResultSchema: z.ZodObject<{
    ok: z.ZodBoolean;
}, z.core.$strip>;
export declare const ListHiddenSessionIdsResultSchema: z.ZodObject<{
    sessionIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const EnsureHelperInstalledRequestSchema: z.ZodObject<{
    relaunch: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const ListHotkeysResultSchema: z.ZodObject<{
    hotkeys: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    conflicts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        shortcut: z.ZodString;
        error: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const SetHotkeyRequestSchema: z.ZodObject<{
    binding: z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetHotkeyResultSchema: z.ZodObject<{
    binding: z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    hotkeys: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    conflicts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        shortcut: z.ZodString;
        error: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const RemoveHotkeyRequestSchema: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
export declare const RemoveHotkeyResultSchema: z.ZodObject<{
    removed: z.ZodBoolean;
    hotkeys: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    conflicts: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        shortcut: z.ZodString;
        error: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const OpenAppFloatingRequestSchema: z.ZodObject<{
    appId: z.ZodString;
    mode: z.ZodOptional<z.ZodEnum<{
        capsule: "capsule";
        panel: "panel";
        spotlight: "spotlight";
    }>>;
    width: z.ZodOptional<z.ZodNumber>;
    height: z.ZodOptional<z.ZodNumber>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    entry: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const CloseAppFloatingRequestSchema: z.ZodObject<{
    appId: z.ZodString;
}, z.core.$strip>;
export declare const AppFloatingResultSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    visible: z.ZodBoolean;
}, z.core.$strip>;
export declare const PlanHotkeyWorkflowRequestSchema: z.ZodObject<{
    scope: z.ZodOptional<z.ZodEnum<{
        app: "app";
        system: "system";
    }>>;
    appId: z.ZodOptional<z.ZodString>;
    instruction: z.ZodString;
    inputsHint: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        prompt: "prompt";
        "screenshot-screen": "screenshot-screen";
        "screenshot-region": "screenshot-region";
        clipboard: "clipboard";
        selection: "selection";
        voice: "voice";
    }>>>;
    existingBinding: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            app: "app";
            system: "system";
        }>>;
        appId: z.ZodString;
        shortcut: z.ZodString;
        action: z.ZodEnum<{
            custom: "custom";
            "toggle-floating": "toggle-floating";
            "focus-app": "focus-app";
            workflow: "workflow";
        }>;
        label: z.ZodString;
        enabled: z.ZodBoolean;
        preCapture: z.ZodOptional<z.ZodEnum<{
            region: "region";
            screen: "screen";
        }>>;
        builtin: z.ZodOptional<z.ZodBoolean>;
        defaultShortcut: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        inputs: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            prompt: "prompt";
            "screenshot-screen": "screenshot-screen";
            "screenshot-region": "screenshot-region";
            clipboard: "clipboard";
            selection: "selection";
            voice: "voice";
        }>>>;
        steps: z.ZodOptional<z.ZodArray<z.ZodObject<{
            kind: z.ZodOptional<z.ZodEnum<{
                "app-capability": "app-capability";
                "ai-prompt": "ai-prompt";
                "delegate-dsh": "delegate-dsh";
                "clipboard-write": "clipboard-write";
                "open-app": "open-app";
                "toggle-floating": "toggle-floating";
            }>>;
            appId: z.ZodOptional<z.ZodString>;
            action: z.ZodOptional<z.ZodString>;
            input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            prompt: z.ZodOptional<z.ZodString>;
            systemPrompt: z.ZodOptional<z.ZodString>;
            includeImages: z.ZodOptional<z.ZodBoolean>;
            showResult: z.ZodOptional<z.ZodBoolean>;
            role: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                auxiliary: "auxiliary";
            }>>;
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const PlanHotkeyWorkflowResultSchema: z.ZodObject<{
    label: z.ZodString;
    summary: z.ZodString;
    action: z.ZodEnum<{
        custom: "custom";
        "toggle-floating": "toggle-floating";
        "focus-app": "focus-app";
        workflow: "workflow";
    }>;
    inputs: z.ZodArray<z.ZodEnum<{
        prompt: "prompt";
        "screenshot-screen": "screenshot-screen";
        "screenshot-region": "screenshot-region";
        clipboard: "clipboard";
        selection: "selection";
        voice: "voice";
    }>>;
    steps: z.ZodArray<z.ZodObject<{
        kind: z.ZodOptional<z.ZodEnum<{
            "app-capability": "app-capability";
            "ai-prompt": "ai-prompt";
            "delegate-dsh": "delegate-dsh";
            "clipboard-write": "clipboard-write";
            "open-app": "open-app";
            "toggle-floating": "toggle-floating";
        }>>;
        appId: z.ZodOptional<z.ZodString>;
        action: z.ZodOptional<z.ZodString>;
        input: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        prompt: z.ZodOptional<z.ZodString>;
        systemPrompt: z.ZodOptional<z.ZodString>;
        includeImages: z.ZodOptional<z.ZodBoolean>;
        showResult: z.ZodOptional<z.ZodBoolean>;
        role: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            auxiliary: "auxiliary";
        }>>;
        title: z.ZodOptional<z.ZodString>;
        text: z.ZodOptional<z.ZodString>;
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    usedAi: z.ZodBoolean;
}, z.core.$strip>;
export declare const TestHotkeyRequestSchema: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
export declare const TestHotkeyResultSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    action: z.ZodString;
    runId: z.ZodOptional<z.ZodString>;
    skipped: z.ZodOptional<z.ZodBoolean>;
    error: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenHelperPermissionRequestSchema: z.ZodObject<{
    permission: z.ZodEnum<{
        microphone: "microphone";
        "screen-recording": "screen-recording";
        accessibility: "accessibility";
    }>;
}, z.core.$strip>;
export declare const OpenHelperPermissionResultSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    permission: z.ZodEnum<{
        microphone: "microphone";
        "screen-recording": "screen-recording";
        accessibility: "accessibility";
    }>;
}, z.core.$strip>;
export declare const SetModeRequestSchema: z.ZodObject<{
    mode: z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>;
}, z.core.$strip>;
export declare const SetModeResultSchema: z.ZodObject<{
    mode: z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>;
}, z.core.$strip>;
export declare const CompleteOnboardingRequestSchema: z.ZodObject<{
    version: z.ZodNumber;
    mode: z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>;
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        betterAsk: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        visualChat: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const CompleteOnboardingResultSchema: z.ZodObject<{
    onboardingCompletedVersion: z.ZodNumber;
    mode: z.ZodEnum<{
        ordinary: "ordinary";
        professional: "professional";
    }>;
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        betterAsk: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        visualChat: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetPluginScopesRequestSchema: z.ZodObject<{
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
        betterAsk: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
        visualChat: z.ZodOptional<z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetPluginScopesResultSchema: z.ZodObject<{
    pluginScopes: z.ZodObject<{
        betterPtc: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        betterAsk: z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>;
        visualChat: z.ZodOptional<z.ZodEnum<{
            all: "all";
            "app-center-only": "app-center-only";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetAppModelsRequestSchema: z.ZodObject<{
    primary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    auxiliary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        model: z.ZodString;
        reasoningEffort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const SetAppModelsResultSchema: z.ZodObject<{
    appModels: z.ZodObject<{
        configured: z.ZodObject<{
            primary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            auxiliary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        effective: z.ZodObject<{
            primary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            auxiliary: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                model: z.ZodString;
                reasoningEffort: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetLlmMaxConcurrencyRequestSchema: z.ZodObject<{
    maxConcurrency: z.ZodNumber;
}, z.core.$strip>;
export declare const SetLlmMaxConcurrencyResultSchema: z.ZodObject<{
    llmMaxConcurrency: z.ZodNumber;
    llmQueue: z.ZodObject<{
        active: z.ZodNumber;
        queued: z.ZodNumber;
        maxConcurrency: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SetDefaultCuaPolicyRequestSchema: z.ZodObject<{
    policy: z.ZodEnum<{
        ask: "ask";
        deny: "deny";
    }>;
}, z.core.$strip>;
export declare const SetDefaultCuaPolicyResultSchema: z.ZodObject<{
    defaultCuaPolicy: z.ZodEnum<{
        ask: "ask";
        deny: "deny";
    }>;
}, z.core.$strip>;
export declare const ResolveApprovalRequestSchema: z.ZodObject<{
    approvalId: z.ZodString;
    decision: z.ZodEnum<{
        allow_always: "allow_always";
        deny: "deny";
        allow_once: "allow_once";
    }>;
}, z.core.$strip>;
export declare const ResolveApprovalResultSchema: z.ZodObject<{
    ok: z.ZodLiteral<true>;
}, z.core.$strip>;
export declare const SyncVoiceRemoteResultSchema: z.ZodObject<{
    voice: z.ZodObject<{
        sttAvailable: z.ZodBoolean;
        sttProvider: z.ZodNullable<z.ZodString>;
        sttIsRemote: z.ZodBoolean;
        ttsAvailable: z.ZodBoolean;
        ttsProvider: z.ZodNullable<z.ZodString>;
        ttsIsRemote: z.ZodBoolean;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const OpenPathInFinderRequestSchema: z.ZodObject<{
    target: z.ZodEnum<{
        appDir: "appDir";
        appsDir: "appsDir";
        applicationsDir: "applicationsDir";
        bundle: "bundle";
    }>;
    appId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const OpenPathInFinderResultSchema: z.ZodObject<{
    opened: z.ZodBoolean;
    path: z.ZodString;
}, z.core.$strip>;
export declare const AutoFixDiagnosticsRequestSchema: z.ZodObject<{
    checkIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const AutoFixDiagnosticsResultSchema: z.ZodObject<{
    fixed: z.ZodArray<z.ZodString>;
    report: z.ZodObject<{
        checkedAt: z.ZodString;
        overall: z.ZodEnum<{
            error: "error";
            ok: "ok";
            warn: "warn";
        }>;
        checks: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            status: z.ZodEnum<{
                error: "error";
                ok: "ok";
                warn: "warn";
            }>;
            summary: z.ZodString;
            detail: z.ZodOptional<z.ZodString>;
            fixable: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        bridgeUrl: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const ConsumePendingNavResultSchema: z.ZodObject<{
    nav: z.ZodNullable<z.ZodObject<{
        view: z.ZodEnum<{
            troubleshoot: "troubleshoot";
            create: "create";
            detail: "detail";
            list: "list";
        }>;
        appId: z.ZodOptional<z.ZodString>;
        sessionId: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
