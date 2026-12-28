/**
 * Official `@changfenhuang/dsh-genui/embed` renderer bridge for 智能截图 (`snap-pilot`).
 * Configures `setGenuiAssetBase` synchronously at module load to avoid any race in embedded iframes.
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

function resolveEmbeddedAssetBaseSync(): string | null {
  if (typeof window === 'undefined') return null

  const embed = window.__DSH_APP_EMBED__
  if (embed?.httpUrl && embed.appId && embed.token) {
    const base = embed.httpUrl.replace(/\/+$/, '')
    return `${base}/v1/apps/${encodeURIComponent(embed.appId)}/t/${encodeURIComponent(embed.token)}/sdk/genui-assets/`
  }

  try {
    const match = /^(\/v1\/apps\/[^/]+\/t\/[^/]+)\//.exec(window.location.pathname || '')
    if (match) {
      const origin =
        window.location.origin && window.location.origin !== 'null'
          ? window.location.origin.replace(/\/+$/, '')
          : ''
      return `${origin}${match[1]}/sdk/genui-assets/`
    }
  } catch {
    // ignore
  }
  return null
}

export function initGenuiAssetBase(): void {
  if (assetBaseConfigured) return
  assetBaseConfigured = true

  const embeddedBase = resolveEmbeddedAssetBaseSync()
  if (embeddedBase) {
    try {
      setGenuiAssetBase(embeddedBase)
    } catch {
      // ignore
    }
    return
  }

  try {
    setGenuiAssetBase('/sdk/genui-assets/')
  } catch {
    // ignore
  }

  if (typeof window !== 'undefined') {
    void window.DSHApp?.getRuntimeConfig?.()
      .then((cfg) => {
        if (cfg?.httpUrl) {
          const base = cfg.httpUrl.replace(/\/+$/, '')
          try {
            setGenuiAssetBase(`${base}/sdk/genui-assets/`)
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {})
  }
}

initGenuiAssetBase()

function hashGenuiContent(input: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(36)
}

export interface GenuiVisualBlockProps {
  payload: VisualBlockPayload
  index?: number
  sessionId?: string
}

export function GenuiVisualBlock({ payload, index = 0, sessionId }: GenuiVisualBlockProps) {
  initGenuiAssetBase()

  const rawContent = (payload.content || '').trim()
  const isStreamingUnclosed = payload.kind === 'dsh-ui' && payload.closed === false

  const parsedSpec = useMemo(() => {
    if (payload.kind !== 'dsh-ui' || isStreamingUnclosed || !rawContent) return null
    try {
      const obj = JSON.parse(rawContent)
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
  }, [payload.kind, isStreamingUnclosed, rawContent])

  if (payload.kind === 'dsh-ui') {
    if (isStreamingUnclosed) {
      return (
        <div className="sp-genui-fallback" role="status" aria-live="polite">
          <div className="sp-genui-fallback-title">{payload.title || 'GenUI 可视化'}</div>
          <div className="sp-genui-fallback-sub">正在生成可视化视图…</div>
        </div>
      )
    }

    if (parsedSpec?.spec) {
      const contentHash = hashGenuiContent(rawContent)
      const blockKey = `snap-pilot:${sessionId || 'live'}:${index}:${contentHash}`
      return (
        <div className="sp-genui-card" data-genui-idx={index}>
          <ErrorBoundary key={blockKey} label={payload.title || 'GenUI'}>
            <GenuiBlock key={blockKey} stateKey={blockKey} spec={parsedSpec.spec} sessionId={sessionId} />
          </ErrorBoundary>
        </div>
      )
    }

    return (
      <div className="sp-genui-fallback">
        <div className="sp-genui-fallback-title">{payload.title || 'GenUI 可视化'}</div>
        <div className="sp-genui-fallback-sub">{parsedSpec?.error || '正在生成视图…'}</div>
      </div>
    )
  }

  return (
    <div className="sp-genui-fallback">
      <div className="sp-genui-fallback-title">{payload.title || `可视化 (${payload.kind})`}</div>
      <pre className="sp-genui-fallback-code">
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
  const hash = hashGenuiContent(payload.content || '')
  return <GenuiVisualBlock key={`genui-${index}-${hash}`} payload={payload} index={index} sessionId={sessionId} />
}
