interface BuildPanelBootConfig {
    appId: string;
    appName: string;
    sessionId: string;
    token: string;
    httpUrl: string;
}
interface NativeBuildPanelBridge {
    setAlwaysOnTop(v: boolean): Promise<unknown>;
    setCollapsed(v: boolean): Promise<unknown>;
    setSize(w: number, h: number): Promise<unknown>;
    expandForVisual(opts?: {
        minWidth?: number;
        minHeight?: number;
    }): Promise<unknown>;
    restoreFromVisual(): Promise<unknown>;
    openAppCenter(opts?: {
        view?: string;
        sessionId?: string;
    }): Promise<unknown>;
    close(): Promise<unknown>;
}
declare global {
    interface Window {
        __DSH_BUILD_PANEL_CONFIG__?: BuildPanelBootConfig;
        dshBuildPanel?: NativeBuildPanelBridge;
    }
}
export {};
