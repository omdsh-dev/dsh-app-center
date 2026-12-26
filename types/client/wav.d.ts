/**
 * Browser microphone recorder that captures audio via Web Audio API and encodes
 * 16 kHz mono 16-bit PCM WAV as canonical base64 for DSH `ctx.remote.speech.transcribe`.
 */
export interface RecordedWav {
    audioBase64: string;
    durationSeconds: number;
    byteLength: number;
}
export interface VoiceRecorderSession {
    stop: () => Promise<RecordedWav>;
    cancel: () => void;
}
/** Downsample arbitrary float32 PCM samples to target sample rate using linear interpolation. */
export declare function downsampleFloat32(input: Float32Array, inputRate: number, targetRate?: number): Float32Array;
/** Encode mono float32 samples [-1, 1] into a canonical 16-bit PCM WAV Uint8Array. */
export declare function encodePcm16Wav(samples: Float32Array, sampleRate?: number): Uint8Array;
/** Convert bytes to canonical base64 without blowing the call stack. */
export declare function uint8ToBase64(bytes: Uint8Array): string;
/**
 * Start capturing microphone audio into mono PCM chunks.
 * Calls `onLevel` (0..1) periodically for visual waveform feedback.
 */
export declare function startVoiceRecording(onLevel?: (level: number) => void): Promise<VoiceRecorderSession>;
