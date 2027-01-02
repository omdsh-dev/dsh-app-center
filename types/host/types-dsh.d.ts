/**
 * Structural interfaces for optional DSH Host Cordis services not bundled in devDependencies.
 */
export interface DshSessionListEntry {
    id?: string;
    sessionId?: string;
    title?: string;
    name?: string;
    summary?: string;
    cwd?: string;
    running?: boolean;
    origin?: string;
    parentSessionId?: string;
    agentPreset?: string;
    preset?: string;
    createdAt?: string | number;
    updatedAt?: string | number;
    header?: {
        cwd?: string;
        title?: string;
        name?: string;
        summary?: string;
        origin?: string;
        parentSession?: string;
        agentPreset?: string;
        createdAt?: string | number;
        updatedAt?: string | number;
        [key: string]: unknown;
    };
    [key: string]: unknown;
}
export type DshScheduleEditRequest = {
    id: string;
    action: 'update';
    patch: Record<string, unknown>;
} | {
    id: string;
    action: 'delete';
};
export interface DshSessionAddress {
    kind: 'session';
    sessionId: string;
}
export interface DshSessionPageResult {
    cursor?: number;
    records?: unknown[];
    hasMore?: boolean;
}
export interface DshSessionWaitResult {
    reason?: string;
    state?: Record<string, unknown>;
    output?: {
        records?: unknown[];
        truncated?: boolean;
    };
}
export interface DshSessionController {
    create(request: {
        cwd?: string;
        workspaceId?: string;
        sessionId?: string;
        agentPreset?: string;
        metadata?: Record<string, unknown>;
    }): Promise<{
        id?: string;
        sessionId?: string;
        [key: string]: unknown;
    }>;
    list(request: Record<string, unknown>, signal: AbortSignal): Promise<DshSessionListEntry[] | {
        sessions?: DshSessionListEntry[];
        items?: DshSessionListEntry[];
    }>;
    prompt(request: {
        sessionId: string;
        requestId: string;
        content: Array<{
            type: string;
            text?: string;
            [key: string]: unknown;
        }>;
        mode: 'queue' | 'steer';
    }, signal: AbortSignal): Promise<unknown>;
    cancel(request: {
        sessionId: string;
    }): Promise<unknown> | unknown;
    state(request: {
        sessionId: string;
    }, signal: AbortSignal): Promise<Record<string, unknown>>;
    projections?(request: {
        sessionId: string;
    }, signal: AbortSignal): Promise<Record<string, unknown>>;
    events?(request: {
        address: DshSessionAddress;
        throughSeq?: number;
        beforeSeq?: number;
        maxMessages?: number;
    }, signal: AbortSignal): Promise<DshSessionPageResult>;
    read?(request: {
        sessionId: string;
        limit?: number;
    }, signal?: AbortSignal): Promise<{
        records?: unknown[];
        events?: unknown[];
        messages?: unknown[];
    } | unknown[]>;
    wait?(request: {
        sessionId: string;
        timeoutMs?: number;
        afterSeq?: number;
        maxMessages?: number;
    }, signal: AbortSignal): Promise<DshSessionWaitResult>;
    follow?(request: {
        address: DshSessionAddress;
        assistantStream?: boolean;
        maxMessages?: number;
        throughSeq?: number;
        beforeSeq?: number;
        activate?: boolean;
    }, signal: AbortSignal): AsyncIterable<Record<string, unknown>>;
    observeEvent?(request: {
        address: DshSessionAddress;
    }, signal: AbortSignal): AsyncIterable<Record<string, unknown>>;
    observeState?(request: {
        sessionId: string;
    }, signal: AbortSignal): AsyncIterable<Record<string, unknown>>;
    rename?(request: {
        sessionId: string;
        title: string;
    }): Promise<unknown>;
    delete?(request: {
        sessionId: string;
    }): Promise<unknown>;
    archive?(request: {
        sessionId: string;
    }): Promise<unknown>;
    modelCatalog?(): Promise<unknown>;
    selectModel?(request: {
        sessionId: string;
        provider: string;
        model: string;
        reasoningEffort?: string;
    }): Promise<unknown>;
    [key: string]: unknown;
}
export interface DshSessionPersistence {
    stat?(sessionId: string): Promise<{
        cwd?: string;
        title?: string;
        name?: string;
        summary?: string;
        header?: {
            cwd?: string;
            title?: string;
            name?: string;
            summary?: string;
            [key: string]: unknown;
        };
        [key: string]: unknown;
    } | null | undefined>;
    [key: string]: unknown;
}
export interface DshSpeechController {
    catalog(): Record<string, unknown> | Promise<Record<string, unknown>>;
    configure?(patch: {
        providerId?: string;
        language?: string;
    }): Promise<unknown> | unknown;
    transcribe(request: {
        audioBase64: string;
        language?: string;
        provider?: string;
    }, signal: AbortSignal): Promise<Record<string, unknown>>;
    [key: string]: unknown;
}
export interface DshSpeechToTextService {
    entryId?: string;
    snapshot?(): Record<string, unknown>;
    configure?(patch: {
        providerId?: string;
        language?: string;
    }): Promise<unknown> | unknown;
    [key: string]: unknown;
}
export interface DshTextToSpeechService {
    entryId?: string;
    snapshot?(): Record<string, unknown>;
    configure?(patch: {
        voice?: string;
        defaultProvider?: string;
    }): Promise<unknown> | unknown;
    resolve(request: {
        text: string;
        voice?: string;
    }): unknown;
    synthesize(spec: unknown, signal: AbortSignal): Promise<unknown> | AsyncIterable<unknown>;
    [key: string]: unknown;
}
export interface DshSettingsDescriptor {
    ns: string;
    schema?: unknown;
    value: unknown;
    revision?: number;
    base?: unknown;
    user?: unknown;
    applies?: 'live' | 'restart';
    [key: string]: unknown;
}
export interface DshSettingsService {
    get?(ns: string): unknown;
    describe?(options?: {
        redactSecrets?: boolean;
    }): DshSettingsDescriptor[];
    update?(entryId: string, patch: Record<string, unknown>): Promise<unknown> | unknown;
    [key: string]: unknown;
}
export interface DshResolvedCredential {
    value: string;
    source?: string;
}
export interface DshCredentialsService {
    resolve?(ref: string): Promise<DshResolvedCredential | undefined>;
    get?(ref: string): Promise<DshResolvedCredential | string | undefined> | DshResolvedCredential | string | undefined;
    describe?(ref: string): Promise<{
        configured: boolean;
        source?: string;
        writable: boolean;
    }>;
    [key: string]: unknown;
}
export interface DshWebSearchRequest {
    readonly query: string;
    readonly maxResults?: number;
}
export interface DshWebSearchSource {
    readonly url: string;
    readonly title?: string;
    readonly snippet?: string;
    readonly publishedAt?: string;
}
export interface DshWebSearchResult {
    readonly content?: string;
    readonly sources: readonly DshWebSearchSource[];
    readonly truncated: boolean;
}
export interface DshWebFetchRequest {
    readonly url: string;
}
export interface DshWebFetchResult {
    readonly url: string;
    readonly statusCode: number;
    readonly body: {
        readonly kind: 'html';
        readonly content: string;
    } | {
        readonly kind: 'text';
        readonly content: string;
    };
    readonly truncated: boolean;
}
export interface DshWebService {
    search?(request: DshWebSearchRequest, signal?: AbortSignal): Promise<DshWebSearchResult>;
    fetch?(request: DshWebFetchRequest, signal?: AbortSignal): Promise<DshWebFetchResult>;
    [key: string]: unknown;
}
export interface DshScheduleService {
    list(request?: Record<string, unknown>): Promise<unknown> | unknown;
    create(request: Record<string, unknown>, actorSessionId?: string, signal?: AbortSignal): Promise<unknown>;
    view?(request: Record<string, unknown>): Promise<unknown>;
    edit(request: DshScheduleEditRequest, actorSessionId?: string, signal?: AbortSignal): Promise<unknown>;
    [key: string]: unknown;
}
export interface DshComputerUseService {
    providerName?: string;
    [key: string]: unknown;
}
export interface DshCuaAccessService {
    runCode?(code: string, options?: Record<string, unknown>): Promise<unknown>;
    run?(payload: Record<string, unknown>): Promise<unknown>;
    [key: string]: unknown;
}
export interface DshMcpManagerService {
    list?(): unknown;
    listServers?(): unknown;
    servers?: unknown;
    callTool?(server: string, tool: string, args: Record<string, unknown>, signal?: AbortSignal): Promise<unknown>;
    [key: string]: unknown;
}
export interface DshSkillInvocationPolicy {
    readonly modelInvocable: boolean;
    readonly userInvocable: boolean;
}
export type DshSkillResourceBase = {
    readonly kind: 'directory';
    readonly path: string;
} | {
    readonly kind: 'url';
    readonly url: string;
} | {
    readonly kind: 'opaque';
    readonly description: string;
};
export interface DshSkillSummary {
    readonly name: string;
    readonly description: string;
    readonly whenToUse?: string;
    readonly invocation: DshSkillInvocationPolicy;
    readonly source: string;
    readonly provider: string;
    readonly resourceBase?: DshSkillResourceBase;
}
export interface DshSkillCandidate extends DshSkillSummary {
    readonly rank: number;
    readonly locator: unknown;
    readonly path?: string;
    readonly metadata?: Readonly<Record<string, unknown>>;
}
export interface DshSkillDefinition extends DshSkillSummary {
    readonly content: string;
    readonly path?: string;
    readonly metadata?: Readonly<Record<string, unknown>>;
}
export interface DshSkillLookupOptions {
    readonly cwd?: string | undefined;
    readonly signal?: AbortSignal | undefined;
}
export interface DshSkillProviderObservation {
    readonly candidates: readonly DshSkillCandidate[];
    readonly complete: boolean;
}
export interface DshSkillProvider {
    readonly name: string;
    readonly list: (options: DshSkillLookupOptions) => Promise<readonly DshSkillCandidate[] | DshSkillProviderObservation>;
    readonly get: (candidate: DshSkillCandidate, options: DshSkillLookupOptions) => Promise<DshSkillDefinition | undefined>;
}
export interface DshSkillProviderControl {
    readonly signal: AbortSignal;
    readonly invalidate: () => void;
}
export interface DshSkillService {
    registerProvider?(create: (control: DshSkillProviderControl) => DshSkillProvider): () => void;
    list?(options?: DshSkillLookupOptions & {
        scope?: unknown;
    }): Promise<DshSkillSummary[]> | unknown;
    snapshot?(options?: DshSkillLookupOptions & {
        scope?: unknown;
    }): unknown;
    get?(name: string, options?: DshSkillLookupOptions & {
        scope?: unknown;
    }): Promise<DshSkillDefinition | undefined> | unknown;
    [key: string]: unknown;
}
export interface DshLlmStreamChunk {
    type: string;
    index?: number;
    text?: string;
    usage?: {
        inputTokens: number;
        outputTokens: number;
        totalTokens?: number;
        cacheReadTokens?: number;
        cacheWriteTokens?: number;
        reasoningTokens?: number;
    };
    reason?: {
        kind: string;
        failure?: {
            message?: string;
            code?: string;
            status?: number;
        };
    };
    [key: string]: unknown;
}
export type DshLlmResponseFormat = {
    type: 'json_object';
} | {
    type: 'json_schema';
    json_schema: Record<string, unknown>;
};
export type DshLlmImageMediaType = 'image/png' | 'image/jpeg' | 'image/webp';
export interface DshAttachmentRef {
    attachmentId: string;
    mediaType: string;
    bytes?: number;
    width?: number;
    height?: number;
    name?: string;
}
export interface DshAttachmentsService {
    saveImage?(input: {
        data: Uint8Array;
        mediaType: string;
        name?: string;
    }): Promise<{
        attachmentId: string;
        mediaType?: string;
        bytes?: number;
        width?: number;
        height?: number;
        name?: string;
    }>;
    [key: string]: unknown;
}
export type DshLlmContentPart = {
    type: 'text';
    text: string;
} | {
    type: 'image';
    mediaType: DshLlmImageMediaType;
    data: string;
    name?: string;
} | {
    type: 'image';
    attachment: DshAttachmentRef;
};
export interface DshLlmGenerateOptions {
    provider: string;
    model: string;
    reasoningEffort?: string;
    system?: string;
    messages: Array<Record<string, unknown>>;
    temperature?: number;
    maxTokens?: number;
    stop?: string[];
    responseFormat?: DshLlmResponseFormat;
    signal?: AbortSignal;
    [key: string]: unknown;
}
export interface DshToolOutputSpec {
    readonly schema: Record<string, unknown>;
    render(args: unknown, value: unknown): Array<{
        type: 'text';
        text: string;
    }>;
}
export interface DshToolRunContext {
    readonly callId: string;
    readonly name: string;
    readonly arguments: unknown;
    readonly agent?: {
        id?: string;
        sessionId?: string;
        session?: {
            id?: string;
            [key: string]: unknown;
        };
        [key: string]: unknown;
    };
    readonly signal: AbortSignal;
    [key: string]: unknown;
}
export interface DshToolDefinition {
    readonly name: string;
    readonly description: string;
    readonly parameters: Record<string, unknown>;
    readonly output: DshToolOutputSpec;
    readonly timeoutMs?: number;
    readonly host?: 'bound' | 'explicit' | 'independent';
    isConcurrencySafe?(args: unknown): boolean;
    execute(args: unknown, exec: DshToolRunContext): Promise<unknown>;
}
export interface DshToolRegistrySource {
    get(name: string, scope?: unknown): DshToolDefinition | undefined;
    getAll(scope?: unknown): DshToolDefinition[];
}
export interface DshToolsService {
    register(tool: DshToolDefinition): () => void;
    include?(registry: DshToolRegistrySource): () => void;
    guard?(guard: (execution: Readonly<DshToolRunContext>) => string | {
        reason: string;
    } | undefined): () => void;
    registered?(name: string, scope?: unknown): DshToolDefinition | undefined;
    get?(name: string, scope?: unknown): DshToolDefinition | undefined;
    getAll?(scope?: unknown): DshToolDefinition[];
    notifyChange?(): void;
    [key: string]: unknown;
}
export interface DshPluginManagerService {
    installBundle?(spec: string, options?: Record<string, unknown>): Promise<unknown> | unknown;
    removeBundle?(packageName: string, options?: Record<string, unknown>): Promise<unknown> | unknown;
    listBundles?(): Promise<unknown> | unknown;
    list?(): Promise<unknown> | unknown;
    [key: string]: unknown;
}
export interface DshWorkspaceRegistryService {
    readonly archivedSessionIds?: readonly string[];
    archiveSession?(sessionId: string, options?: {
        stopActivity?: boolean;
    }): Promise<void> | void;
    unarchiveSession?(sessionId: string): Promise<void> | void;
    [key: string]: unknown;
}
export interface DshHostContext {
    pluginManager?: DshPluginManagerService;
    workspaceRegistry?: DshWorkspaceRegistryService;
    sessionController?: DshSessionController;
    sessionPersistence?: DshSessionPersistence;
    speechController?: DshSpeechController;
    textToSpeech?: DshTextToSpeechService;
    schedule?: DshScheduleService;
    computerUse?: DshComputerUseService;
    cuaAccess?: DshCuaAccessService;
    mcpManager?: DshMcpManagerService;
    skill?: DshSkillService;
    skills?: DshSkillService;
    web?: DshWebService;
    credentials?: DshCredentialsService;
    settings?: DshSettingsService;
    tools?: DshToolsService;
    agentPresets?: {
        has?(id: string): boolean;
        get?(id: string): unknown;
        list?(): unknown[];
        [key: string]: unknown;
    };
    attachments?: DshAttachmentsService;
    llm?: {
        listProviders?(): Array<{
            id: string;
            name?: string;
        }>;
        listModels?(providerId?: string): Promise<Array<{
            id: string;
            name?: string;
            description?: string;
            [key: string]: unknown;
        }>> | Array<{
            id: string;
            name?: string;
            description?: string;
            [key: string]: unknown;
        }>;
        resolveModelInfo?(providerId: string, modelId: string): Promise<{
            reasoning?: {
                efforts?: Array<{
                    id: string;
                    name?: string;
                    description?: string;
                }>;
                defaultEffort?: string;
            };
            inputModalities?: unknown;
            modalities?: unknown;
            capabilities?: unknown;
            vision?: unknown;
            supportsVision?: unknown;
            [key: string]: unknown;
        }>;
        stream?(options: DshLlmGenerateOptions): AsyncIterable<DshLlmStreamChunk>;
        models?: unknown;
        [key: string]: unknown;
    };
    agentDefaultModel?: {
        currentSelection?(): {
            provider: string;
            model: string;
            reasoningEffort?: string;
        } | null;
        [key: string]: unknown;
    };
    get?<T = unknown>(name: string): T | undefined;
    on?(event: string, listener: (...args: any[]) => void, options?: {
        global?: boolean;
        prepend?: boolean;
    }): (() => void) | void;
    inject?(deps: string[], callback: (ctx: DshHostContext) => void): unknown;
    [key: string]: unknown;
}
export declare function getHostService<T>(ctx: DshHostContext, serviceName: string): T | undefined;
