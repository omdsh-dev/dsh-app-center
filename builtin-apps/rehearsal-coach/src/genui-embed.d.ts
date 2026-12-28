import type { ComponentType, ReactNode } from 'react'

export interface GenuiSpec {
  title?: string
  items?: unknown[]
  body?: unknown[]
  [key: string]: unknown
}

export interface GenuiProcessResult {
  value: unknown
  normalized: unknown
  repaired: GenuiSpec | null
  spec: GenuiSpec | null
  errors: string[]
  warnings: unknown[]
  declaredCount: number
  renderedCount: number
  declaredNativeCount: number
  renderedNativeCount: number
  renderedTotalCount: number
}

export const GenuiBlock: ComponentType<{
  spec: GenuiSpec
  stateKey?: string
  streaming?: boolean
  animateEntrance?: boolean
  sessionId?: string
  onAction?: (action: string, payload: Record<string, unknown>) => void
  [key: string]: unknown
}>

export const ErrorBoundary: ComponentType<{
  label?: string
  children: ReactNode
}>

export function processGenuiSpec(value: unknown, options?: Record<string, unknown>): GenuiProcessResult
export function isRenderableProcess(processed: GenuiProcessResult): boolean
export function setGenuiAssetBase(baseUrl: string): void
