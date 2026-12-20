/**
 * Browser microphone recorder that captures audio via Web Audio API and encodes
 * 16 kHz mono 16-bit PCM WAV as canonical base64 for DSH `ctx.remote.speech.transcribe`.
 */

const TARGET_SAMPLE_RATE = 16000
const MIN_DURATION_SECONDS = 0.25

export interface RecordedWav {
  audioBase64: string
  durationSeconds: number
  byteLength: number
}

export interface VoiceRecorderSession {
  stop: () => Promise<RecordedWav>
  cancel: () => void
}

/** Downsample arbitrary float32 PCM samples to target sample rate using linear interpolation. */
export function downsampleFloat32(
  input: Float32Array,
  inputRate: number,
  targetRate = TARGET_SAMPLE_RATE,
): Float32Array {
  if (input.length === 0 || inputRate <= 0) return new Float32Array(0)
  if (inputRate === targetRate) return input
  const ratio = inputRate / targetRate
  const outLength = Math.max(1, Math.round(input.length / ratio))
  const output = new Float32Array(outLength)
  for (let i = 0; i < outLength; i += 1) {
    const pos = i * ratio
    const idx = Math.floor(pos)
    const nextIdx = Math.min(idx + 1, input.length - 1)
    const frac = pos - idx
    output[i] = input[idx] * (1 - frac) + input[nextIdx] * frac
  }
  return output
}

/** Encode mono float32 samples [-1, 1] into a canonical 16-bit PCM WAV Uint8Array. */
export function encodePcm16Wav(samples: Float32Array, sampleRate = TARGET_SAMPLE_RATE): Uint8Array {
  const numChannels = 1
  const bitsPerSample = 16
  const bytesPerSample = bitsPerSample / 8
  const dataSize = samples.length * bytesPerSample
  const buffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(buffer)

  const writeAscii = (offset: number, str: string): void => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i))
    }
  }

  writeAscii(0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeAscii(8, 'WAVE')
  writeAscii(12, 'fmt ')
  view.setUint32(16, 16, true) // PCM chunk size
  view.setUint16(20, 1, true) // PCM format
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true)
  view.setUint16(32, numChannels * bytesPerSample, true)
  view.setUint16(34, bitsPerSample, true)
  writeAscii(36, 'data')
  view.setUint32(40, dataSize, true)

  let offset = 44
  for (let i = 0; i < samples.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i]))
    const int16 = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff)
    view.setInt16(offset, int16, true)
    offset += 2
  }

  return new Uint8Array(buffer)
}

/** Convert bytes to canonical base64 without blowing the call stack. */
export function uint8ToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000
  const chunks: string[] = []
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.length))
    let str = ''
    for (let j = 0; j < slice.length; j += 1) {
      str += String.fromCharCode(slice[j])
    }
    chunks.push(str)
  }
  return btoa(chunks.join(''))
}

function concatFloat32(chunks: Float32Array[]): Float32Array {
  let total = 0
  for (const chunk of chunks) total += chunk.length
  const out = new Float32Array(total)
  let offset = 0
  for (const chunk of chunks) {
    out.set(chunk, offset)
    offset += chunk.length
  }
  return out
}

/**
 * Start capturing microphone audio into mono PCM chunks.
 * Calls `onLevel` (0..1) periodically for visual waveform feedback.
 */
export async function startVoiceRecording(
  onLevel?: (level: number) => void,
): Promise<VoiceRecorderSession> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('MIC_UNSUPPORTED')
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  })

  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) {
    for (const track of stream.getTracks()) track.stop()
    throw new Error('AUDIO_CONTEXT_UNSUPPORTED')
  }

  const audioContext = new AudioCtx()
  if (audioContext.state === 'suspended') {
    try { await audioContext.resume() } catch { /* ignore */ }
  }

  const source = audioContext.createMediaStreamSource(stream)
  const processor = audioContext.createScriptProcessor(4096, 1, 1)
  const silentGain = audioContext.createGain()
  silentGain.gain.value = 0

  const chunks: Float32Array[] = []
  let active = true

  processor.onaudioprocess = (event) => {
    if (!active) return
    const input = event.inputBuffer.getChannelData(0)
    const copy = new Float32Array(input.length)
    copy.set(input)
    chunks.push(copy)
    if (onLevel) {
      let sum = 0
      for (let i = 0; i < input.length; i += 1) {
        sum += input[i] * input[i]
      }
      const rms = Math.sqrt(sum / Math.max(1, input.length))
      onLevel(Math.min(1, rms * 5))
    }
  }

  source.connect(processor)
  processor.connect(silentGain)
  silentGain.connect(audioContext.destination)

  const cleanup = (): void => {
    active = false
    try { processor.disconnect() } catch { /* ignore */ }
    try { source.disconnect() } catch { /* ignore */ }
    try { silentGain.disconnect() } catch { /* ignore */ }
    for (const track of stream.getTracks()) {
      try { track.stop() } catch { /* ignore */ }
    }
    try { void audioContext.close() } catch { /* ignore */ }
  }

  return {
    cancel: () => {
      cleanup()
    },
    stop: async () => {
      const sampleRate = audioContext.sampleRate || 48000
      cleanup()
      const merged = concatFloat32(chunks)
      const downsampled = downsampleFloat32(merged, sampleRate, TARGET_SAMPLE_RATE)
      const durationSeconds = downsampled.length / TARGET_SAMPLE_RATE
      if (durationSeconds < MIN_DURATION_SECONDS) {
        throw new Error('RECORDING_TOO_SHORT')
      }
      const wav = encodePcm16Wav(downsampled, TARGET_SAMPLE_RATE)
      return {
        audioBase64: uint8ToBase64(wav),
        durationSeconds,
        byteLength: wav.byteLength,
      }
    },
  }
}
