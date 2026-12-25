/**
 * Official `@changfenhuang/dsh-genui/embed` renderer bridge for 随记.
 * Configures `setGenuiAssetBase` to the Bridge `/sdk/genui-assets/` route and
 * renders `kind === 'dsh-ui'` fences via `processGenuiSpec` + `ErrorBoundary` + `GenuiBlock`.
 */
import React, { useMemo } from 'react'
import type { VisualBlockPayload } from '@deepseek-ai/dsh-app-ui'
import {
  ErrorBoundary,
  GenuiBlock,
  isRenderableProcess,
  processGenuiSpec,
  setGenuiAssetBase,
} from '@changfenhuang/dsh-genui/embed'

let assetBaseConfigured = false

export function initGenuiAssetBase(): void {
  if (assetBaseConfigured) return
  assetBaseConfigured = true

  // Embedded iframe served via `/v1/apps/:appId/t/:token/ui/*` or `/sdk/*`
  const embed = window.__DSH_APP_EMBED__
  if (embed?.httpUrl && embed.appId && embed.token) {
    const base = embed.httpUrl.replace(/\/+$/, '')
    setGenuiAssetBase(`${base}/v1/apps/${encodeURIComponent(embed.appId)}/t/${encodeURIComponent(embed.token)}/sdk/genui-assets/`)
    return
  }

  // Fallback relative path on Bridge HTTP server
  try {
    setGenuiAssetBase('/sdk/genui-assets/')
  } catch {
    // ignore in non-browser contexts
  }

  // Update asynchronously for standalone native shell once runtime httpUrl is known
  void window.DSHApp?.getRuntimeConfig?.().then((cfg) => {
    if (cfg?.httpUrl) {
      const base = cfg.httpUrl.replace(/\/+$/, '')
      try {
        setGenuiAssetBase(`${base}/sdk/genui-assets/`)
      } catch {
        // ignore
      }
    }
  }).catch(() => {})
}

export interface GenuiVisualBlockProps {
  payload: VisualBlockPayload
  index?: number
  sessionId?: string
}

export function GenuiVisualBlock({ payload, index = 0, sessionId }: GenuiVisualBlockProps) {
  initGenuiAssetBase()

  const parsedSpec = useMemo(() => {
    if (payload.kind !== 'dsh-ui') return null
    const raw = (payload.content || '').trim()
    if (!raw) return null
    try {
      const obj = JSON.parse(raw)
      const processed = processGenuiSpec(obj)
      if (processed.spec && isRenderableProcess(processed)) {
        return { spec: processed.spec, error: null as string | null }
      }
      if (processed.spec) {
        return { spec: processed.spec, error: null as string | null }
      }
      return { spec: null, error: processed.errors[0] || '无效的 GenUI 描述' }
    } catch {
      return { spec: null, error: '正在解析 GenUI 视图…' }
    }
  }, [payload.kind, payload.content])

  if (payload.kind === 'dsh-ui') {
    if (parsedSpec?.spec) {
      return (
        <div className="sj-genui-card" data-genui-idx={index}>
          <ErrorBoundary label={payload.title || 'GenUI'}>
            <GenuiBlock spec={parsedSpec.spec} sessionId={sessionId} />
          </ErrorBoundary>
        </div>
      )
    }
    return (
      <div className="sj-genui-fallback">
        <div className="sj-genui-fallback-title">{payload.title || 'GenUI 可视化'}</div>
        <div className="sj-genui-fallback-sub">{parsedSpec?.error || '正在生成视图…'}</div>
      </div>
    )
  }

  // Graceful fallback for legacy visual-* fences in older notes
  return (
    <div className="sj-genui-fallback">
      <div className="sj-genui-fallback-title">{payload.title || `可视化 (${payload.kind})`}</div>
      <pre className="sj-genui-fallback-code">
        <code>{payload.content}</code>
      </pre>
    </div>
  )
}

export function renderGenuiVisualBlock(
  payload: VisualBlockPayload,
  index: number,
  sessionId?: string,
): React.ReactNode {
  return <GenuiVisualBlock key={`genui-${index}-${payload.title || ''}`} payload={payload} index={index} sessionId={sessionId} />
}
