import type { GlobalHotkeyBinding, HelperPermissionKind, HelperStatusInfo, HotkeyConflictInfo } from '../shared/types.js';
export declare const HELPER_BUNDLE_ID = "com.deepseek.dsh.app-center.helper";
export declare const HELPER_APP_NAME = "DSH App Center Helper.app";
export declare const HELPER_EXECUTABLE_NAME = "dsh-app-helper";
export interface HelperRuntimeRecord {
    pid: number;
    port: number;
    token: string;
    binarySha?: string;
    capabilities?: {
        mic?: boolean;
        systemAudio?: boolean;
        audioCapture?: boolean;
        audioDecode?: boolean;
        hotkey?: boolean;
        floating?: boolean;
        capture?: boolean;
        clipboard?: boolean;
        selection?: boolean;
        appleOcr?: boolean;
        multiWindow?: boolean;
        regionOverlay?: boolean;
    };
}
export interface HelperCaptureRegion {
    x: number;
    y: number;
    width: number;
    height: number;
    scaleFactor?: number;
    screenX?: number;
    screenY?: number;
    screenWidth?: number;
    screenHeight?: number;
}
export interface HelperCaptureScreenResult {
    ok: boolean;
    cancelled?: boolean;
    code?: string;
    permission?: HelperPermissionKind;
    path?: string;
    dataUrl?: string;
    mimeType?: string;
    width?: number;
    height?: number;
    byteLength?: number;
    region?: HelperCaptureRegion;
    error?: string;
}
export interface HelperAppleOcrLine {
    text: string;
    confidence: number;
    box: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}
export interface HelperAppleOcrRequest {
    filePath?: string;
    base64?: string;
    dataUrl?: string;
    languages?: string[];
    recognitionLevel?: 'accurate' | 'fast';
    usesLanguageCorrection?: boolean;
}
export interface HelperAppleOcrResult {
    ok: boolean;
    engine: 'apple-vision';
    text: string;
    fullText: string;
    lines: HelperAppleOcrLine[];
    durationMs?: number;
    code?: string;
    error?: string;
}
export interface HelperClipboardReadResult {
    ok: boolean;
    kind: 'image' | 'files' | 'text' | 'empty';
    text?: string;
    imageDataUrl?: string;
    imageMimeType?: string;
    files?: string[];
    error?: string;
}
export interface HelperCaptureSelectionResult {
    ok: boolean;
    code?: string;
    permission?: HelperPermissionKind;
    text?: string;
    method?: string;
    error?: string;
}
export interface FloatingOpenRequest {
    appId: string;
    windowId?: string;
    url: string;
    title?: string;
    width?: number;
    height?: number;
    minWidth?: number;
    minHeight?: number;
    x?: number;
    y?: number;
    opacity?: number;
    mode?: 'capsule' | 'panel' | 'spotlight';
    focus?: boolean;
    hideOnBlur?: boolean;
    centerOnMouseScreen?: boolean;
    alwaysOnTop?: boolean;
    resizable?: boolean;
    movable?: boolean;
}
export interface FloatingToggleRequest extends Partial<FloatingOpenRequest> {
    appId: string;
}
export interface FloatingResizeRequest {
    appId: string;
    windowId?: string;
    width: number;
    height: number;
    x?: number;
    y?: number;
    animate?: boolean;
}
export interface FloatingCloseRequest {
    appId: string;
    windowId?: string;
    closeAll?: boolean;
}
export interface FloatingHideRequest {
    appId: string;
    windowId?: string;
}
export interface FloatingShowRequest {
    appId: string;
    windowId?: string;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    minWidth?: number;
    minHeight?: number;
    opacity?: number;
    alwaysOnTop?: boolean;
    focus?: boolean;
}
export interface FloatingSetPositionRequest {
    appId: string;
    windowId?: string;
    x: number;
    y: number;
}
export interface HelperAutoListenStartRequest {
    appId: string;
    speechThreshold?: number;
    vadThreshold?: number;
    preRollMs?: number;
    silenceMs?: number;
    minSpeechMs?: number;
    maxUtteranceMs?: number;
    levelIntervalMs?: number;
    bargeIn?: boolean;
    [key: string]: unknown;
}
export interface HelperManagerOptions {
    dataDir: string;
    pluginRoot: string;
    helperBinaryPath?: string;
    skipCodesign?: boolean;
    disabled?: boolean;
    fetchImpl?: typeof fetch;
    mockControlBaseUrl?: string;
    mockToken?: string;
}
export declare function buildHelperInfoPlist(): string;
export declare function normalizeCaptureRegion(raw: unknown): HelperCaptureRegion | undefined;
export declare class HelperManager {
    readonly dataDir: string;
    readonly pluginRoot: string;
    readonly helperDir: string;
    readonly bundlePath: string;
    readonly runtimeFilePath: string;
    readonly tokenFilePath: string;
    private readonly helperBinaryPath;
    private readonly skipCodesign;
    private readonly disabled;
    private readonly fetchImpl;
    private readonly mockControlBaseUrl?;
    private readonly mockToken?;
    private bridgeUrl;
    private child;
    private lastConflicts;
    private ensureInFlight;
    private disposed;
    private readonly disposeController;
    constructor(options: HelperManagerOptions);
    setBridgeUrl(url: string): void;
    getHelperToken(): string;
    verifyHelperToken(candidate: string): boolean;
    getLastHotkeyConflicts(): HotkeyConflictInfo[];
    private getExpectedBinarySha;
    private getInstalledBinarySha;
    isInstalled(): boolean;
    /**
     * Installs or updates `DSH App Center Helper.app` ONLY when missing or when
     * `dsh-app-helper` SHA-256 changes. Never re-signs an up-to-date Helper bundle.
     */
    ensureInstalled(options?: {
        force?: boolean;
    }): {
        installed: boolean;
        updated: boolean;
        binarySha?: string;
        error?: string;
    };
    private readRuntimeFile;
    private buildRequestSignal;
    private sleepAbortable;
    private probeHealth;
    private stopLocalProcess;
    ensureRunning(options?: {
        relaunch?: boolean;
        signal?: AbortSignal;
    }): Promise<HelperRuntimeRecord | null>;
    private requestHelperRaw;
    private requestHelper;
    getStatus(options?: {
        ensure?: boolean;
        relaunch?: boolean;
    }): Promise<HelperStatusInfo>;
    micStart(): Promise<{
        ok: boolean;
        recordingId?: string;
    }>;
    micLevel(): Promise<{
        ok: boolean;
        recording: boolean;
        level: number;
        durationMs: number;
    }>;
    micStop(): Promise<{
        ok: boolean;
        wavBase64: string;
        durationMs: number;
    }>;
    micCancel(): Promise<{
        ok: boolean;
    }>;
    startAutoListen(params: HelperAutoListenStartRequest): Promise<Record<string, unknown>>;
    pauseAutoListen(): Promise<Record<string, unknown>>;
    resumeAutoListen(): Promise<Record<string, unknown>>;
    stopAutoListen(): Promise<Record<string, unknown>>;
    audioListSources(): Promise<{
        ok: boolean;
        systemAudioSupported: boolean;
        systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit';
        micPermission?: string;
        screenRecordingGranted?: boolean;
        microphones: Array<{
            id: string;
            name: string;
        }>;
        apps: Array<{
            pid: number;
            name: string;
            bundleId?: string;
            isAudioActive?: boolean;
        }>;
    }>;
    audioCaptureStatus(): Promise<Record<string, unknown>>;
    audioCaptureStart(params: {
        appId: string;
        source: 'mic' | 'system' | 'both';
        outputWavPath: string;
        targetPid?: number;
        silenceMs?: number;
        maxSegmentMs?: number;
    }): Promise<{
        status: number;
        ok: boolean;
        data: Record<string, unknown>;
    }>;
    audioCapturePause(): Promise<Record<string, unknown>>;
    audioCaptureResume(): Promise<Record<string, unknown>>;
    audioCaptureStop(): Promise<Record<string, unknown>>;
    audioCaptureCancel(): Promise<{
        ok: boolean;
    }>;
    audioDecode(params: {
        inputPath: string;
        outputWavPath: string;
    }, options?: {
        signal?: AbortSignal;
    }): Promise<{
        ok: boolean;
        wavPath?: string;
        durationMs?: number;
        byteLength?: number;
        sampleRate?: number;
        channels?: number;
        silencePointsMs?: number[];
        code?: string;
        error?: string;
    }>;
    syncHotkeys(bindings: GlobalHotkeyBinding[], options?: {
        signal?: AbortSignal;
    }): Promise<{
        ok: boolean;
        registered: string[];
        conflicts: HotkeyConflictInfo[];
    }>;
    floatingOpen(opts: FloatingOpenRequest): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    floatingToggle(opts: FloatingToggleRequest): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    floatingResize(opts: FloatingResizeRequest): Promise<{
        ok: boolean;
    }>;
    floatingClose(appIdOrOpts: string | FloatingCloseRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    floatingHide(appIdOrOpts: string | FloatingHideRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    floatingShow(opts: FloatingShowRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    floatingSetPosition(opts: FloatingSetPositionRequest): Promise<{
        ok: boolean;
    }>;
    openFloating(opts: FloatingOpenRequest): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    resizeFloating(opts: FloatingResizeRequest): Promise<{
        ok: boolean;
    }>;
    closeFloating(appIdOrOpts: string | FloatingCloseRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    hideFloating(appIdOrOpts: string | FloatingHideRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    showFloating(opts: FloatingShowRequest): Promise<{
        ok: boolean;
        visible?: boolean;
    }>;
    setFloatingPosition(opts: FloatingSetPositionRequest): Promise<{
        ok: boolean;
    }>;
    recognizeTextApple(params: HelperAppleOcrRequest): Promise<HelperAppleOcrResult>;
    openPermissionSettings(permission: HelperPermissionKind): Promise<{
        ok: boolean;
        permission: HelperPermissionKind;
    }>;
    captureScreen(mode: 'screen' | 'region', maxDimension?: number): Promise<HelperCaptureScreenResult>;
    readClipboard(): Promise<HelperClipboardReadResult>;
    writeClipboard(text: string): Promise<{
        ok: boolean;
    }>;
    captureSelection(): Promise<HelperCaptureSelectionResult>;
    dispose(): void;
}
