export declare const MAX_VISUAL_FILE_BYTES: number;
export interface ReadVisualFileOptions {
    visualPath: string;
    sessionCwd?: string;
    appDir?: string;
    dataDir: string;
}
export interface ReadVisualFileResult {
    html: string;
    resolvedPath: string;
}
export declare function readVisualHtmlFile(options: ReadVisualFileOptions): ReadVisualFileResult;
