import type { IncomingMessage, ServerResponse } from 'node:http';
import type { HelperManager } from './helper-manager.js';
import type { DshSpeechController } from './types-dsh.js';
export declare const MAX_AUDIO_UPLOAD_BYTES: number;
export declare const SUPPORTED_AUDIO_VIDEO_EXTENSIONS: Set<string>;
export interface DecodedWavInfo {
    wavPath: string;
    durationMs: number;
    byteLength: number;
    sampleRate: number;
    channels: number;
    silencePointsMs: number[];
    decoder: 'helper-avfoundation' | 'ffmpeg' | 'afconvert';
}
export interface AudioChunkSpec {
    index: number;
    startMs: number;
    endMs: number;
    durationMs: number;
    startByte: number;
    byteLength: number;
}
export interface TranscribedAudioSegment {
    index: number;
    startMs: number;
    endMs: number;
    durationMs: number;
    text: string;
    error?: string;
}
export declare function buildPcm16MonoWavHeader(dataByteLength: number, sampleRate?: number): Buffer;
export declare function parseWavDataRegion(wavPath: string): {
    dataOffset: number;
    dataBytes: number;
    sampleRate: number;
    channels: number;
    bitsPerSample: number;
    durationMs: number;
};
/**
 * Scans a 16kHz 16-bit mono WAV file in streaming windows to locate low-energy silence split points.
 */
export declare function scanWavSilencePoints(wavPath: string): {
    durationMs: number;
    silencePointsMs: number[];
};
export declare function planAudioChunks(durationMs: number, dataBytes: number, silencePointsMs: number[], opts?: {
    targetChunkMs?: number;
    minChunkMs?: number;
    maxChunkMs?: number;
    sampleRate?: number;
}): AudioChunkSpec[];
export declare function readWavChunkBase64(wavPath: string, dataOffset: number, chunk: AudioChunkSpec): string;
export declare function decodeAudioTo16kWav(inputPath: string, outputWavPath: string, helperManager?: HelperManager, signal?: AbortSignal): Promise<DecodedWavInfo>;
export declare function transcribeAudioFilePipeline(opts: {
    inputPath: string;
    tempDir: string;
    jobId: string;
    speech: DshSpeechController;
    helperManager?: HelperManager;
    language?: string;
    provider?: string;
    concurrency?: number;
    signal?: AbortSignal;
    onProgress?: (event: Record<string, unknown>) => void;
}): Promise<{
    durationMs: number;
    decoder: DecodedWavInfo['decoder'];
    segments: TranscribedAudioSegment[];
    fullText: string;
}>;
/**
 * Serves a jailed audio/media file with standard HTTP Range (`206 Partial Content`)
 * so `<audio>` elements can seek instantly inside multi-hour recordings.
 */
export declare function serveAudioStreamWithRange(req: IncomingMessage, res: ServerResponse, filePath: string, mimeType: string, extraHeaders?: Record<string, string>): void;
