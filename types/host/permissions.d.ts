import { type AppCapabilityKey, type AppManifestV2, type CapabilityApprovalDecision, type CapabilityApprovalRequest, type CuaPolicy, type DefaultCuaPolicy } from '../shared/types.js';
export interface PermissionCheckResult {
    allowed: boolean;
    status: number;
    error?: string;
}
export type ExternalApprovalPrompter = (request: CapabilityApprovalRequest, onDecision: (decision: CapabilityApprovalDecision) => void) => (() => void) | void;
export interface PermissionRegistryAdapter {
    readManifest(appId: string): AppManifestV2 | null;
    setCuaPolicy(appId: string, policy: CuaPolicy): void;
    getDefaultCuaPolicy?(): DefaultCuaPolicy;
}
export declare class PermissionManager {
    private readonly pending;
    private readonly approvalTimeoutMs;
    private readonly registry;
    private readonly externalPrompter?;
    private readonly changeListeners;
    private readonly requestListeners;
    constructor(registry: PermissionRegistryAdapter, options?: {
        approvalTimeoutMs?: number;
        externalPrompter?: ExternalApprovalPrompter;
    });
    onChange(listener: (pending: CapabilityApprovalRequest[]) => void): () => void;
    onApprovalRequested(listener: (request: CapabilityApprovalRequest) => void): () => void;
    private emitChanged;
    private emitRequested;
    listPendingApprovals(): CapabilityApprovalRequest[];
    authorize(params: {
        appId: string;
        capability: AppCapabilityKey;
        action: string;
        summary: string;
        details?: Record<string, unknown>;
    }): Promise<PermissionCheckResult>;
    resolveApproval(approvalId: string, decision: CapabilityApprovalDecision): boolean;
    dispose(): void;
}
