import type { DiagnosticsReport } from '../shared/types.js';
import type { CapabilityBridge } from './bridge.js';
import type { AppRegistry } from './registry.js';
import { type DshHostContext } from './types-dsh.js';
export interface DiagnosticsDeps {
    ctx: DshHostContext;
    registry: AppRegistry;
    bridge: CapabilityBridge;
    shellBinaryPath?: string;
}
export declare function runDiagnostics(deps: DiagnosticsDeps): Promise<DiagnosticsReport>;
export declare function autoFixDiagnostics(deps: DiagnosticsDeps, checkIds?: string[]): Promise<{
    fixed: string[];
    report: DiagnosticsReport;
}>;
