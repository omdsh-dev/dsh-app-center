/// <reference path="../sdk/dsh-app-sdk.d.ts" />

export interface DshUiApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
}

declare global {
  interface Window {
    DSHUI?: DshUiApi
  }
}
