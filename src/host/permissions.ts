/**
 * Manifest-declared + Tiered Capability Permission Manager.
 *
 * - Every capability must be explicitly enabled (`true`) in the app's `app.json`.
 * - Standard capabilities (`agent`, `stt`, `tts`, `schedule`, `skills`, `mcp`, `workspace`)
 *   are auto-allowed once enabled in `app.json`.
 * - High-risk capabilities (`cua`) require either `permissions.cuaPolicy === 'allow_always'`
 *   or interactive user approval in the App Center UI (with 60s timeout).
 */
import { randomUUID } from 'node:crypto'
import {
  HIGH_RISK_CAPABILITIES,
  normalizeCapabilities,
  type AppCapabilityKey,
  type AppManifestV2,
  type CapabilityApprovalDecision,
  type CapabilityApprovalRequest,
  type CuaPolicy,
  type DefaultCuaPolicy,
} from '../shared/types.ts'

export interface PermissionCheckResult {
  allowed: boolean
  status: number
  error?: string
}

interface PendingApprovalEntry {
  request: CapabilityApprovalRequest
  timer: ReturnType<typeof setTimeout>
  resolve: (decision: CapabilityApprovalDecision | 'timeout') => void
  cancelExternalPrompt?: () => void
}

export type ExternalApprovalPrompter = (
  request: CapabilityApprovalRequest,
  onDecision: (decision: CapabilityApprovalDecision) => void,
) => (() => void) | void

export interface PermissionRegistryAdapter {
  readManifest(appId: string): AppManifestV2 | null
  setCuaPolicy(appId: string, policy: CuaPolicy): void
  getDefaultCuaPolicy?(): DefaultCuaPolicy
}

export class PermissionManager {
  private readonly pending = new Map<string, PendingApprovalEntry>()
  private readonly approvalTimeoutMs: number
  private readonly registry: PermissionRegistryAdapter
  private readonly externalPrompter?: ExternalApprovalPrompter
  private readonly changeListeners = new Set<(pending: CapabilityApprovalRequest[]) => void>()
  private readonly requestListeners = new Set<(request: CapabilityApprovalRequest) => void>()

  constructor(
    registry: PermissionRegistryAdapter,
    options?: {
      approvalTimeoutMs?: number
      externalPrompter?: ExternalApprovalPrompter
    },
  ) {
    this.registry = registry
    this.approvalTimeoutMs = options?.approvalTimeoutMs ?? 60_000
    this.externalPrompter = options?.externalPrompter
  }

  onChange(listener: (pending: CapabilityApprovalRequest[]) => void): () => void {
    this.changeListeners.add(listener)
    return () => {
      this.changeListeners.delete(listener)
    }
  }

  onApprovalRequested(listener: (request: CapabilityApprovalRequest) => void): () => void {
    this.requestListeners.add(listener)
    return () => {
      this.requestListeners.delete(listener)
    }
  }

  private emitChanged(): void {
    const snapshot = this.listPendingApprovals()
    for (const listener of [...this.changeListeners]) {
      try {
        listener(snapshot)
      } catch {
        // ignore listener failure
      }
    }
  }

  private emitRequested(request: CapabilityApprovalRequest): void {
    for (const listener of [...this.requestListeners]) {
      try {
        listener(request)
      } catch {
        // ignore listener failure
      }
    }
  }

  listPendingApprovals(): CapabilityApprovalRequest[] {
    return Array.from(this.pending.values()).map((entry) => entry.request)
  }

  async authorize(params: {
    appId: string
    capability: AppCapabilityKey
    action: string
    summary: string
    details?: Record<string, unknown>
  }): Promise<PermissionCheckResult> {
    const manifest = this.registry.readManifest(params.appId)
    if (!manifest) {
      return {
        allowed: false,
        status: 404,
        error: `Unknown app "${params.appId}"`,
      }
    }

    const caps = normalizeCapabilities(manifest.capabilities)
    if (!caps[params.capability]) {
      return {
        allowed: false,
        status: 403,
        error: `Capability "${params.capability}" is disabled in app.json for "${manifest.name}" (${manifest.id}). Enable it in App Center → App Detail → Capabilities.`,
      }
    }

    if (!HIGH_RISK_CAPABILITIES.includes(params.capability)) {
      return { allowed: true, status: 200 }
    }

    // High-risk capability (CUA) tiered policy
    const policy: CuaPolicy = manifest.permissions?.cuaPolicy ?? 'ask'
    if (policy === 'allow_always') {
      return { allowed: true, status: 200 }
    }
    if (policy === 'deny') {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by policy for "${manifest.name}".`,
      }
    }

    // Honor global App Center default CUA policy when app has no explicit allow_always grant
    const defaultPolicy: DefaultCuaPolicy = this.registry.getDefaultCuaPolicy?.() ?? 'ask'
    if (defaultPolicy === 'deny') {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by App Center default policy. Change it in App Center → Settings.`,
      }
    }

    // Policy === 'ask': block until user approves/denies in App Center UI or timeout
    const approvalId = randomUUID()
    const now = Date.now()
    const request: CapabilityApprovalRequest = {
      approvalId,
      appId: manifest.id,
      appName: manifest.name,
      capability: params.capability,
      action: params.action,
      summary: params.summary,
      details: params.details,
      createdAt: now,
      expiresAt: now + this.approvalTimeoutMs,
    }

    const decision = await new Promise<CapabilityApprovalDecision | 'timeout'>((resolve) => {
      const entry: PendingApprovalEntry = {
        request,
        timer: setTimeout(() => {
          const cur = this.pending.get(approvalId)
          this.pending.delete(approvalId)
          try {
            cur?.cancelExternalPrompt?.()
          } catch {
            // ignore
          }
          this.emitChanged()
          resolve('timeout')
        }, this.approvalTimeoutMs),
        resolve,
      }
      if (typeof entry.timer.unref === 'function') entry.timer.unref()

      this.pending.set(approvalId, entry)
      this.emitRequested(request)
      this.emitChanged()

      // Launch dedicated macOS floating approval popup so the user does not have to switch to DSH
      if (this.externalPrompter) {
        try {
          const cancelFn = this.externalPrompter(request, (chosen) => {
            this.resolveApproval(approvalId, chosen)
          })
          if (typeof cancelFn === 'function') {
            entry.cancelExternalPrompt = cancelFn
          }
        } catch {
          // Non-fatal: App Center inline banner still remains available
        }
      }
    })

    if (decision === 'allow_once') {
      return { allowed: true, status: 200 }
    }
    if (decision === 'allow_always') {
      try {
        this.registry.setCuaPolicy(manifest.id, 'allow_always')
      } catch {
        // Non-fatal if manifest write fails; still allow this invocation
      }
      return { allowed: true, status: 200 }
    }
    if (decision === 'timeout') {
      return {
        allowed: false,
        status: 408,
        error: `Approval timed out for high-risk capability "${params.capability}" on "${manifest.name}". Please approve in App Center and retry.`,
      }
    }
    return {
      allowed: false,
      status: 403,
      error: `User denied high-risk capability "${params.capability}" request for "${manifest.name}".`,
    }
  }

  resolveApproval(approvalId: string, decision: CapabilityApprovalDecision): boolean {
    const entry = this.pending.get(approvalId)
    if (!entry) return false
    clearTimeout(entry.timer)
    this.pending.delete(approvalId)
    try {
      entry.cancelExternalPrompt?.()
    } catch {
      // ignore
    }
    this.emitChanged()
    entry.resolve(decision)
    return true
  }

  dispose(): void {
    for (const [id, entry] of this.pending.entries()) {
      clearTimeout(entry.timer)
      this.pending.delete(id)
      try {
        entry.cancelExternalPrompt?.()
      } catch {
        // ignore
      }
      entry.resolve('deny')
    }
  }
}
