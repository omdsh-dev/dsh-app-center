import { type DshHostContext } from './types-dsh.js';
export declare const DEFAULT_DEEPSEEK_BASE_URL = "https://api.deepseek.com";
export declare const DEFAULT_DEEPSEEK_API_KEY_ENV = "DEEPSEEK_API_KEY";
export type DeepSeekOcrPurpose = 'text_recognition' | 'rich_layout_recognition';
export type DeepSeekSearchMode = 'text' | 'text_to_image' | 'image_to_image';
export interface DeepSeekResolvedConfig {
    apiKey?: string;
    baseURL: string;
    apiKeyEnv: string;
}
export interface DeepSeekOcrRequestBody {
    filePath?: string;
    base64?: string;
    dataUrl?: string;
    fileName?: string;
    mimeType?: string;
    purpose?: DeepSeekOcrPurpose;
    timeoutMs?: number;
}
export interface DeepSeekOcrPage {
    index: number;
    text: string;
    rawText?: string;
    finishReason: string;
}
export interface DeepSeekOcrResult {
    ok: true;
    id: string;
    purpose: DeepSeekOcrPurpose;
    pageCount: number;
    pages: DeepSeekOcrPage[];
    fullText: string;
    usage?: Record<string, unknown>;
}
export interface DeepSeekSearchRequestBody {
    query?: string;
    mode?: DeepSeekSearchMode;
    imageUrl?: string;
    maxResults?: number;
    needContent?: boolean;
    timeoutMs?: number;
}
export interface DeepSeekSearchResultItem {
    title?: string;
    url: string;
    snippet?: string;
    imageUrl?: string;
    publishedAt?: string;
}
export interface DeepSeekSearchResult {
    ok: true;
    mode: DeepSeekSearchMode;
    query: string;
    results: DeepSeekSearchResultItem[];
    provider: string;
}
export declare class DeepSeekApiError extends Error {
    readonly status: number;
    readonly code: string;
    readonly upstreamStatus?: number;
    constructor(status: number, code: string, message: string, upstreamStatus?: number);
}
/**
 * Resolves DeepSeek API key and baseURL from DSH Host:
 *  - `llm-deepseek` settings snapshot (`apiKeyEnv`, `baseURL`, optional literal `apiKey`)
 *  - `ctx.credentials.resolve(apiKeyEnv)` / `ctx.credentials.get(apiKeyEnv)`
 *  - `process.env[apiKeyEnv]` / `process.env.DEEPSEEK_API_KEY`
 *  - `process.env.DEEPSEEK_BASE_URL` / default `https://api.deepseek.com`
 */
export declare function resolveDeepSeekConfig(ctx: DshHostContext): Promise<DeepSeekResolvedConfig>;
/**
 * Strips DeepSeek OCR grounding markup such as
 * `<｜ref｜>title<｜/ref｜><｜box｜>[[61,256,567,361]]<｜/box｜>` (both full-width
 * `｜` U+FF5C and ASCII `|`, plus `<|det|>...</|det|>` variants) while preserving
 * Markdown headings, tables, lists, indentation, and LaTeX formulas.
 *
 * Safety guarantees:
 * - Never matches across newlines (`[^\n]*?`) so an unclosed grounding tag can NEVER
 *   swallow subsequent multi-line page content.
 * - Only drops `<｜ref｜>label<｜/ref｜>` inner text when `label` is a known layout
 *   category token (`title`, `text`, `table`, `image`, etc.); if `<｜ref｜>` wraps
 *   real recognized text content, the wrapper tags are stripped and the text is kept.
 */
export declare function stripDeepSeekOcrGroundingTags(text: string): string;
export declare function runDeepSeekOcr(ctx: DshHostContext, appDir: string, body: DeepSeekOcrRequestBody, options?: {
    signal?: AbortSignal;
    fetchImpl?: typeof fetch;
}): Promise<DeepSeekOcrResult>;
export declare function runDeepSeekSearch(ctx: DshHostContext, body: DeepSeekSearchRequestBody, options?: {
    signal?: AbortSignal;
    fetchImpl?: typeof fetch;
}): Promise<DeepSeekSearchResult>;
