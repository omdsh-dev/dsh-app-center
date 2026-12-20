/**
 * Auto-configures DSH Voice Input (STT) and Read Aloud (TTS) to use
 * remote API providers (`deepseek-asr` and `deepseek-tts`) whenever available.
 *
 * Strictly Cordis 4 safe: uses `ctx.inject([...], ...)` and `getHostService(ctx, ...)`
 * exclusively — never performs undeclared direct `ctx.<prop>` reads.
 */
import type { VoiceStatusInfo } from '../shared/types.ts'
import {
  getHostService,
  type DshHostContext,
  type DshSettingsService,
  type DshSpeechController,
  type DshSpeechToTextService,
  type DshTextToSpeechService,
} from './types-dsh.ts'

export const REMOTE_STT_PROVIDER_ID = 'deepseek-asr'
export const REMOTE_TTS_PROVIDER_ID = 'deepseek-tts'

export type VoiceSetupOutcome =
  | 'configured'
  | 'already-remote'
  | 'provider-unavailable'
  | 'missing'
  | 'error'

export interface RemoteVoiceSetupResult {
  stt: VoiceSetupOutcome
  tts: VoiceSetupOutcome
  voice: VoiceStatusInfo
  errors: string[]
}

export async function getVoiceStatus(ctx: DshHostContext): Promise<VoiceStatusInfo> {
  let sttAvailable = false
  let sttProvider: string | null = null
  let ttsAvailable = false
  let ttsProvider: string | null = null

  const speechController = getHostService<DshSpeechController>(ctx, 'speechController')
  const speechToText = getHostService<DshSpeechToTextService>(ctx, 'speechToText')
  if (speechController || speechToText) {
    try {
      const snapshot = speechController?.catalog
        ? await speechController.catalog()
        : speechToText?.snapshot?.()
      if (snapshot && typeof snapshot === 'object') {
        const providers = listProviderIds(snapshot)
        sttAvailable = providers.length > 0 || Boolean(speechController)
        const selection =
          snapshot.selection && typeof snapshot.selection === 'object'
            ? (snapshot.selection as Record<string, unknown>)
            : undefined
        if (typeof selection?.providerId === 'string' && selection.providerId) {
          sttProvider = selection.providerId
        } else if (typeof snapshot.defaultProvider === 'string' && snapshot.defaultProvider) {
          sttProvider = snapshot.defaultProvider
        } else if (providers.length > 0) {
          sttProvider = providers[0]
        }
      } else {
        sttAvailable = Boolean(speechController)
      }
    } catch {
      sttAvailable = false
    }
  }

  const textToSpeech = getHostService<DshTextToSpeechService>(ctx, 'textToSpeech')
  if (textToSpeech) {
    try {
      const snapshot = textToSpeech.snapshot?.()
      if (snapshot && typeof snapshot === 'object') {
        const providers = listProviderIds(snapshot)
        ttsAvailable = providers.length > 0 || Boolean(textToSpeech)
        if (typeof snapshot.selected === 'string' && snapshot.selected) {
          ttsProvider = snapshot.selected
        } else if (typeof snapshot.defaultProvider === 'string' && snapshot.defaultProvider) {
          ttsProvider = snapshot.defaultProvider
        } else if (providers.length > 0) {
          ttsProvider = providers[0]
        }
      } else {
        ttsAvailable = true
      }
    } catch {
      ttsAvailable = false
    }
  }

  return {
    sttAvailable,
    sttProvider,
    sttIsRemote: sttProvider === REMOTE_STT_PROVIDER_ID,
    ttsAvailable,
    ttsProvider,
    ttsIsRemote: ttsProvider === REMOTE_TTS_PROVIDER_ID,
  }
}

function listProviderIds(snapshot: Record<string, unknown> | undefined): string[] {
  if (!snapshot || !Array.isArray(snapshot.providers)) return []
  const ids: string[] = []
  for (const item of snapshot.providers) {
    if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>
      if (typeof rec.id === 'string' && rec.id) ids.push(rec.id)
    }
  }
  return ids
}

export async function ensureRemoteStt(
  ctx: DshHostContext,
): Promise<{ status: VoiceSetupOutcome; error?: string }> {
  const speechController = getHostService<DshSpeechController>(ctx, 'speechController')
  const speechToText = getHostService<DshSpeechToTextService>(ctx, 'speechToText')
  if (!speechController && !speechToText) {
    return { status: 'missing' }
  }

  try {
    const snapshot = speechController?.catalog
      ? await speechController.catalog()
      : speechToText?.snapshot?.()

    if (!snapshot || typeof snapshot !== 'object') {
      return { status: 'provider-unavailable' }
    }

    const providers = listProviderIds(snapshot)
    if (!providers.includes(REMOTE_STT_PROVIDER_ID)) {
      return { status: 'provider-unavailable' }
    }

    const selection =
      snapshot.selection && typeof snapshot.selection === 'object'
        ? (snapshot.selection as Record<string, unknown>)
        : undefined
    const explicitMode = selection?.mode === 'explicit'
    const selectedProvider =
      typeof selection?.providerId === 'string'
        ? selection.providerId
        : typeof snapshot.defaultProvider === 'string'
          ? snapshot.defaultProvider
          : undefined

    // Already explicitly set to remote deepseek-asr
    if (selectedProvider === REMOTE_STT_PROVIDER_ID && (selection === undefined || explicitMode)) {
      return { status: 'already-remote' }
    }

    if (typeof speechController?.configure === 'function') {
      await speechController.configure({ providerId: REMOTE_STT_PROVIDER_ID })
      return { status: 'configured' }
    }
    if (typeof speechToText?.configure === 'function') {
      await speechToText.configure({ providerId: REMOTE_STT_PROVIDER_ID })
      return { status: 'configured' }
    }
    return { status: 'provider-unavailable' }
  } catch (err) {
    return {
      status: 'error',
      error: err instanceof Error ? err.message : String(err),
    }
  }
}

export async function ensureRemoteTts(
  ctx: DshHostContext,
): Promise<{ status: VoiceSetupOutcome; error?: string }> {
  const textToSpeech = getHostService<DshTextToSpeechService>(ctx, 'textToSpeech')
  if (!textToSpeech) {
    return { status: 'missing' }
  }

  try {
    const snapshot = textToSpeech.snapshot?.()
    if (!snapshot || typeof snapshot !== 'object') {
      return { status: 'provider-unavailable' }
    }

    const providers = listProviderIds(snapshot)
    if (!providers.includes(REMOTE_TTS_PROVIDER_ID)) {
      return { status: 'provider-unavailable' }
    }

    const selected =
      typeof snapshot.selected === 'string'
        ? snapshot.selected
        : typeof snapshot.defaultProvider === 'string'
          ? snapshot.defaultProvider
          : undefined

    if (selected === REMOTE_TTS_PROVIDER_ID) {
      return { status: 'already-remote' }
    }

    const settings = getHostService<DshSettingsService>(ctx, 'settings')
    const entryId =
      typeof textToSpeech.entryId === 'string' && textToSpeech.entryId
        ? textToSpeech.entryId
        : 'text-to-speech'

    if (typeof settings?.update === 'function') {
      await settings.update(entryId, { defaultProvider: REMOTE_TTS_PROVIDER_ID })
      return { status: 'configured' }
    }
    if (typeof textToSpeech.configure === 'function') {
      await textToSpeech.configure({ defaultProvider: REMOTE_TTS_PROVIDER_ID })
      return { status: 'configured' }
    }
    return { status: 'provider-unavailable' }
  } catch (err) {
    return {
      status: 'error',
      error: err instanceof Error ? err.message : String(err),
    }
  }
}

export async function ensureRemoteVoiceCapabilities(
  ctx: DshHostContext,
): Promise<RemoteVoiceSetupResult> {
  const [sttRes, ttsRes] = await Promise.all([ensureRemoteStt(ctx), ensureRemoteTts(ctx)])
  const voice = await getVoiceStatus(ctx)
  const errors: string[] = []
  if (sttRes.error) errors.push(`STT: ${sttRes.error}`)
  if (ttsRes.error) errors.push(`TTS: ${ttsRes.error}`)
  return {
    stt: sttRes.status,
    tts: ttsRes.status,
    voice,
    errors,
  }
}

/**
 * Hooks into Cordis lifecycle so remote STT (`deepseek-asr`) and TTS (`deepseek-tts`)
 * are automatically configured as soon as those services mount (never blocks startup).
 */
export function bindRemoteVoiceSetup(ctx: DshHostContext): void {
  if (typeof ctx.inject === 'function') {
    ctx.inject(['speechController'], (sttCtx) => {
      void ensureRemoteStt(sttCtx).catch(() => {})
    })
    ctx.inject(['textToSpeech'], (ttsCtx) => {
      void ensureRemoteTts(ttsCtx).catch(() => {})
    })
  } else {
    void ensureRemoteVoiceCapabilities(ctx).catch(() => {})
  }
}
