export declare const MAX_SYSTEM_FILE_BYTES: number;
export declare const MAX_NET_FETCH_BYTES: number;
export declare function getMimeType(filePath: string): string;
export declare function resolveJailedFile(rootDir: string, relUrlPath: string): string | null;
export declare function resolveGenuiAssetFile(pluginRoot: string, filename: string): string | null;
export declare function injectEmbedBootstrapScript(html: string, embedConfig: {
    appId: string;
    token: string;
    httpUrl: string;
    wsUrl: string;
    appDir: string;
    embedded: true;
}): string;
export declare function resolveAppSystemPath(appDir: string, inputPath: string | undefined, opts?: {
    allowDefaultToAppDir?: boolean;
}): string;
export declare function systemPickFile(opts: {
    title?: string;
    multiple?: boolean;
    directories?: boolean;
    canChooseDirectories?: boolean;
    files?: boolean;
    allowedExtensions?: string[];
    extensions?: string[];
    defaultDir?: string;
}): Promise<{
    canceled: boolean;
    paths: string[];
}>;
export declare function systemSaveFile(opts: {
    title?: string;
    defaultName?: string;
    defaultDir?: string;
}): Promise<{
    canceled: boolean;
    path: string;
}>;
export declare function systemReadFile(appDir: string, opts: {
    path: string;
    encoding?: 'utf8' | 'base64';
    maxBytes?: number;
}): {
    ok: true;
    path: string;
    name: string;
    size: number;
    encoding: 'utf8' | 'base64';
    content: string;
};
export declare function systemWriteFile(appDir: string, opts: {
    path: string;
    content: string;
    encoding?: 'utf8' | 'base64';
}): {
    ok: true;
    path: string;
    bytes: number;
};
export declare function systemDeleteFile(appDir: string, opts: {
    path: string;
    recursive?: boolean;
}): {
    ok: true;
    path: string;
    deleted: true;
};
export declare function systemRenameFile(appDir: string, opts: {
    from: string;
    to: string;
    overwrite?: boolean;
}): {
    ok: true;
    from: string;
    to: string;
};
export declare function systemMkdir(appDir: string, opts: {
    path: string;
    recursive?: boolean;
}): {
    ok: true;
    path: string;
};
export declare function systemListDir(appDir: string, opts: {
    path?: string;
    recursive?: boolean;
    maxDepth?: number;
    includeHidden?: boolean;
}): {
    ok: true;
    path: string;
    entries: Array<{
        name: string;
        path: string;
        relativePath: string;
        isDirectory: boolean;
        size: number;
        mtimeMs: number;
    }>;
};
export declare function systemRevealInFinder(appDir: string, targetPath: string): Promise<{
    ok: true;
    path: string;
}>;
export declare function systemOpenExternal(appDir: string, target: string): Promise<{
    ok: true;
}>;
export declare function isPrivateOrReservedIp(ip: string): boolean;
export declare function assertSafePublicUrl(rawUrl: string): Promise<URL>;
export declare function netFetchProxy(opts: {
    url: string;
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    responseType?: 'text' | 'base64';
    timeoutMs?: number;
}, parentSignal?: AbortSignal): Promise<{
    ok: boolean;
    status: number;
    statusText: string;
    url: string;
    contentType: string;
    headers: Record<string, string>;
    body: string;
    byteLength: number;
}>;
