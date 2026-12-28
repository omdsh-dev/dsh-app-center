import type { ComponentType, ReactNode } from 'react'

export type GenuiSpec = Record<string, unknown>

export interface ProcessedGenuiResult {
  spec: GenuiSpec | null
  errors: string[]
  warnings?: string[]
}

export interface GenuiBlockProps {
  spec: GenuiSpec
  sessionId?: string
  stateKey?: string
  animateEntrance?: boolean
  onAction?: (action: Record<string, unknown>) => void
}

export interface ErrorBoundaryProps {
  label?: string
  children?: ReactNode
}

export declare const GenuiBlock: ComponentType<GenuiBlockProps>
export declare const ErrorBoundary: ComponentType<ErrorBoundaryProps>

export declare function processGenuiSpec(input: unknown): ProcessedGenuiResult
export declare function isRenderableProcess(result: ProcessedGenuiResult): boolean
export declare function setGenuiAssetBase(baseUrl: string): void
