/**
 * Audio/Video Decode, Silence-Aware Chunking, Streaming Transcription Pipeline,
 * and HTTP 206 Range Audio Streaming for DSH App Center Bridge.
 */
import { execFile } from 'node:child_process'
import {
  closeSync,
  createReadStream,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  rmSync,
  statSync,
} from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, extname, join, resolve } from 'node:path'
import { promisify } from 'node:util'
import type { HelperManager } from './helper-manager.ts'
import type { DshSpeechController } from './types-dsh.ts'

const execFileAsync = promisify(execFile)

export const MAX_AUDIO_UPLOAD_BYTES = 512 * 1024 * 1024 // 512 MiB
export const SUPPORTED_AUDIO_VIDEO_EXTENSIONS = new Set([
  '.wav',
  '.mp3',
  '.m4a',
  '.aac',
  '.flac',
  '.ogg',
  '.opus',
  '.caf',
  '.aiff',
  '.aif',
  '.wma',
  '.mp4',
  '.mov',
  '.m4v',
  '.mkv',
  '.webm',
])

export interface DecodedWavInfo {
  wavPath: string
  durationMs: number
  byteLength: number
  sampleRate: number
  channels: number
  silencePointsMs: number[]
  decoder: 'helper-avfoundation' | 'ffmpeg' | 'afconvert'
}

export interface AudioChunkSpec {
  index: number
  startMs: number
  endMs: number
  durationMs: number
  startByte: number
  byteLength: number
}

export interface TranscribedAudioSegment {
  index: number
  startMs: number
  endMs: number
  durationMs: number
  text: string
  error?: string
}

export function buildPcm16MonoWavHeader(dataByteLength: number, sampleRate = 16000): Buffer {
  const header = Buffer.alloc(44)
  const channels = 1
  const bitsPerSample = 16
  const byteRate = sampleRate * channels * (bitsPerSample / 8)
  const blockAlign = channels * (bitsPerSample / 8)
  const clampedData = Math.max(0, Math.min(0xffffffff - 36, Math.floor(dataByteLength)))

  header.write('RIFF', 0, 'ascii')
  header.writeUInt32LE(36 + clampedData, 4)
  header.write('WAVE', 8, 'ascii')
  header.write('fmt ', 12, 'ascii')
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(1, 20)
  header.writeUInt16LE(channels, 22)
  header.writeUInt32LE(sampleRate, 24)
  header.writeUInt32LE(byteRate, 28)
  header.writeUInt16LE(blockAlign, 32)
  header.writeUInt16LE(bitsPerSample, 34)
  header.write('data', 36, 'ascii')
  header.writeUInt32LE(clampedData, 40)
  return header
}

export function parseWavDataRegion(wavPath: string): {
  dataOffset: number
  dataBytes: number
  sampleRate: number
  channels: number
  bitsPerSample: number
  durationMs: number
} {
  const st = statSync(wavPath)
  const headLen = Math.min(st.size, 4096)
  const buf = Buffer.alloc(headLen)
  const fd = openSync(wavPath, 'r')
  try {
    readSync(fd, buf, 0, headLen, 0)
  } finally {
    closeSync(fd)
  }
  if (headLen < 44 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error('Invalid WAV header')
  }
  let sampleRate = 16000
  let channels = 1
  let bitsPerSample = 16
  let dataOffset = 44
  let dataBytes = Math.max(0, st.size - 44)
  let offset = 12
  while (offset + 8 <= headLen) {
    const chunkId = buf.toString('ascii', offset, offset + 4)
    const chunkSize = buf.readUInt32LE(offset + 4)
    const payloadOffset = offset + 8
    if (chunkId === 'fmt ' && payloadOffset + 16 <= headLen) {
      channels = buf.readUInt16LE(payloadOffset + 2) || 1
      sampleRate = buf.readUInt32LE(payloadOffset + 4) || 16000
      bitsPerSample = buf.readUInt16LE(payloadOffset + 14) || 16
    } else if (chunkId === 'data') {
      dataOffset = payloadOffset
      dataBytes = Math.min(chunkSize, Math.max(0, st.size - payloadOffset))
      break
    }
    offset = payloadOffset + chunkSize + (chunkSize % 2)
  }
  const bytesPerSec = Math.max(1, sampleRate * channels * (bitsPerSample / 8))
  const durationMs = Math.round((dataBytes / bytesPerSec) * 1000)
  return { dataOffset, dataBytes, sampleRate, channels, bitsPerSample, durationMs }
}

/**
 * Scans a 16kHz 16-bit mono WAV file in streaming windows to locate low-energy silence split points.
 */
export function scanWavSilencePoints(wavPath: string): { durationMs: number; silencePointsMs: number[] } {
  const info = parseWavDataRegion(wavPath)
  const silencePointsMs: number[] = []
  const windowSamples = 4000 // 250ms at 16kHz
  const windowBytes = windowSamples * 2
  const readBuf = Buffer.alloc(windowBytes * 16) // 4s per read
  const fd = openSync(wavPath, 'r')
  let pos = info.dataOffset
  const end = info.dataOffset + info.dataBytes
  let totalSamples = 0
  let lastRecordedMs = -1000
  let accSq = 0
  let accCount = 0

  try {
    while (pos < end) {
      const toRead = Math.min(readBuf.length, end - pos)
      const n = readSync(fd, readBuf, 0, toRead, pos)
      if (n <= 0) break
      pos += n
      const sampleCount = Math.floor(n / 2)
      for (let i = 0; i < sampleCount; i += 1) {
        const s = readBuf.readInt16LE(i * 2) / 32768
        accSq += s * s
        accCount += 1
        totalSamples += 1
        if (accCount >= windowSamples) {
          const rms = Math.sqrt(accSq / accCount)
          const posMs = Math.round((totalSamples / info.sampleRate) * 1000)
          if (rms < 0.015 && posMs - lastRecordedMs >= 600) {
            silencePointsMs.push(posMs)
            lastRecordedMs = posMs
          }
          accSq = 0
          accCount = 0
        }
      }
    }
  } finally {
    closeSync(fd)
  }

  return { durationMs: info.durationMs, silencePointsMs }
}

export function planAudioChunks(
  durationMs: number,
  dataBytes: number,
  silencePointsMs: number[],
  opts?: { targetChunkMs?: number; minChunkMs?: number; maxChunkMs?: number; sampleRate?: number },
): AudioChunkSpec[] {
  const sampleRate = opts?.sampleRate ?? 16000
  const bytesPerMs = (sampleRate * 2) / 1000
  const targetMs = Math.max(8_000, Math.min(40_000, opts?.targetChunkMs ?? 22_000))
  const minMs = Math.max(4_000, Math.min(targetMs - 2_000, opts?.minChunkMs ?? 12_000))
  const maxMs = Math.max(targetMs + 4_000, Math.min(55_000, opts?.maxChunkMs ?? 32_000))

  if (durationMs <= 0 || dataBytes <= 0) return []
  if (durationMs <= maxMs) {
    const alignedLen = dataBytes - (dataBytes % 2)
    return [
      {
        index: 0,
        startMs: 0,
        endMs: durationMs,
        durationMs,
        startByte: 0,
        byteLength: alignedLen,
      },
    ]
  }

  const sortedSilence = [...silencePointsMs]
    .filter((ms) => Number.isFinite(ms) && ms > 0 && ms < durationMs)
    .sort((a, b) => a - b)

  const chunks: AudioChunkSpec[] = []
  let cursorMs = 0
  let silIdx = 0

  while (cursorMs < durationMs) {
    const remaining = durationMs - cursorMs
    if (remaining <= maxMs) {
      const startByte = Math.min(dataBytes, Math.floor(cursorMs * bytesPerMs) & ~1)
      const byteLength = Math.max(0, (dataBytes - startByte) & ~1)
      if (byteLength > 0) {
        chunks.push({
          index: chunks.length,
          startMs: cursorMs,
          endMs: durationMs,
          durationMs: Math.max(1, durationMs - cursorMs),
          startByte,
          byteLength,
        })
      }
      break
    }

    const windowMin = cursorMs + minMs
    const windowTarget = cursorMs + targetMs
    const windowMax = cursorMs + maxMs

    while (silIdx < sortedSilence.length && sortedSilence[silIdx]! < windowMin) {
      silIdx += 1
    }

    let bestCut = -1
    let bestDist = Infinity
    for (let i = silIdx; i < sortedSilence.length; i += 1) {
      const pt = sortedSilence[i]!
      if (pt > windowMax) break
      const dist = Math.abs(pt - windowTarget)
      if (dist < bestDist) {
        bestDist = dist
        bestCut = pt
      }
    }

    const endMs = bestCut > cursorMs ? bestCut : windowTarget
    const startByte = Math.min(dataBytes, Math.floor(cursorMs * bytesPerMs) & ~1)
    const endByte = Math.min(dataBytes, Math.floor(endMs * bytesPerMs) & ~1)
    const byteLength = Math.max(0, (endByte - startByte) & ~1)
    if (byteLength > 0) {
      chunks.push({
        index: chunks.length,
        startMs: cursorMs,
        endMs,
        durationMs: Math.max(1, endMs - cursorMs),
        startByte,
        byteLength,
      })
    }
    cursorMs = endMs
  }

  return chunks
}

export function readWavChunkBase64(wavPath: string, dataOffset: number, chunk: AudioChunkSpec): string {
  const pcm = Buffer.alloc(chunk.byteLength)
  const fd = openSync(wavPath, 'r')
  try {
    readSync(fd, pcm, 0, chunk.byteLength, dataOffset + chunk.startByte)
  } finally {
    closeSync(fd)
  }
  const header = buildPcm16MonoWavHeader(pcm.byteLength, 16000)
  return Buffer.concat([header, pcm]).toString('base64')
}

async function resolveFfmpegBin(): Promise<string | null> {
  const candidates = ['/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg', 'ffmpeg']
  for (const bin of candidates) {
    if (bin.startsWith('/') && !existsSync(bin)) continue
    try {
      await execFileAsync(bin, ['-version'], { timeout: 3000 })
      return bin
    } catch {
      // try next
    }
  }
  return null
}

export async function decodeAudioTo16kWav(
  inputPath: string,
  outputWavPath: string,
  helperManager?: HelperManager,
  signal?: AbortSignal,
): Promise<DecodedWavInfo> {
  mkdirSync(dirname(outputWavPath), { recursive: true })
  const errors: string[] = []

  // 1. Primary zero-dependency path: Native Helper AVAssetReader (supports audio + mp4/mov video)
  if (helperManager) {
    try {
      const decoded = await helperManager.audioDecode(
        { inputPath, outputWavPath },
        { signal },
      )
      if (decoded.ok && existsSync(outputWavPath)) {
        return {
          wavPath: outputWavPath,
          durationMs: decoded.durationMs ?? 0,
          byteLength: decoded.byteLength ?? statSync(outputWavPath).size,
          sampleRate: decoded.sampleRate ?? 16000,
          channels: decoded.channels ?? 1,
          silencePointsMs: Array.isArray(decoded.silencePointsMs) ? decoded.silencePointsMs : [],
          decoder: 'helper-avfoundation',
        }
      }
      if (decoded.error) errors.push(`AVFoundation: ${decoded.error}`)
    } catch (err) {
      errors.push(`AVFoundation: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  // 2. macOS built-in `afconvert` fallback for pure audio formats (zero external deps)
  if (process.platform === 'darwin' && existsSync('/usr/bin/afconvert')) {
    const ext = extname(inputPath).toLowerCase()
    const isVideoContainer = ext === '.mp4' || ext === '.mov' || ext === '.mkv' || ext === '.webm' || ext === '.m4v'
    if (!isVideoContainer) {
      try {
        await execFileAsync(
          '/usr/bin/afconvert',
          ['-f', 'WAVE', '-d', 'LEI16@16000', '-c', '1', inputPath, outputWavPath],
          { timeout: 180_000, signal },
        )
        if (existsSync(outputWavPath)) {
          const scanned = scanWavSilencePoints(outputWavPath)
          return {
            wavPath: outputWavPath,
            durationMs: scanned.durationMs,
            byteLength: statSync(outputWavPath).size,
            sampleRate: 16000,
            channels: 1,
            silencePointsMs: scanned.silencePointsMs,
            decoder: 'afconvert',
          }
        }
      } catch (err) {
        errors.push(`afconvert: ${err instanceof Error ? err.message : String(err)}`)
      }
    }
  }

  // 3. `ffmpeg` fallback for mkv / webm / ogg / opus / exotic video containers
  const ffmpegBin = await resolveFfmpegBin()
  if (ffmpegBin) {
    try {
      await execFileAsync(
        ffmpegBin,
        [
          '-y',
          '-i',
          inputPath,
          '-vn',
          '-ac',
          '1',
          '-ar',
          '16000',
          '-c:a',
          'pcm_s16le',
          outputWavPath,
        ],
        { timeout: 300_000, signal },
      )
      if (existsSync(outputWavPath)) {
        const scanned = scanWavSilencePoints(outputWavPath)
        return {
          wavPath: outputWavPath,
          durationMs: scanned.durationMs,
          byteLength: statSync(outputWavPath).size,
          sampleRate: 16000,
          channels: 1,
          silencePointsMs: scanned.silencePointsMs,
          decoder: 'ffmpeg',
        }
      }
    } catch (err) {
      errors.push(`ffmpeg: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  // 4. If input is already a valid 16kHz mono 16-bit WAV, use directly
  if (extname(inputPath).toLowerCase() === '.wav') {
    try {
      const info = parseWavDataRegion(inputPath)
      if (info.sampleRate === 16000 && info.channels === 1 && info.bitsPerSample === 16) {
        const scanned = scanWavSilencePoints(inputPath)
        return {
          wavPath: inputPath,
          durationMs: scanned.durationMs,
          byteLength: statSync(inputPath).size,
          sampleRate: 16000,
          channels: 1,
          silencePointsMs: scanned.silencePointsMs,
          decoder: 'afconvert',
        }
      }
    } catch {
      // ignore
    }
  }

  throw new Error(
    `无法解码该音视频文件（${errors.join(' | ') || '未找到可用解码器'}）。若是 MKV/WebM/OGG 等容器，请安装 ffmpeg（brew install ffmpeg）或转换为 MP3/M4A/WAV/MP4 后重试。`,
  )
}

export async function transcribeAudioFilePipeline(opts: {
  inputPath: string
  tempDir: string
  jobId: string
  speech: DshSpeechController
  helperManager?: HelperManager
  language?: string
  provider?: string
  concurrency?: number
  signal?: AbortSignal
  onProgress?: (event: Record<string, unknown>) => void
}): Promise<{
  durationMs: number
  decoder: DecodedWavInfo['decoder']
  segments: TranscribedAudioSegment[]
  fullText: string
}> {
  const { inputPath, tempDir, jobId, speech, helperManager, language, provider, signal, onProgress } = opts
  const tempWav = resolve(join(tempDir, `decode-${jobId}.wav`))
  const emit = (payload: Record<string, unknown>) => {
    try {
      onProgress?.({ jobId, ...payload, ts: Date.now() })
    } catch {
      // isolate callback errors
    }
  }

  emit({ phase: 'decoding', message: '正在解码音频并提取 16kHz 音轨…' })
  const decoded = await decodeAudioTo16kWav(inputPath, tempWav, helperManager, signal)
  const shouldCleanupTempWav = resolve(decoded.wavPath) === tempWav

  try {
    const wavInfo = parseWavDataRegion(decoded.wavPath)
    const chunks = planAudioChunks(wavInfo.durationMs, wavInfo.dataBytes, decoded.silencePointsMs)
    emit({
      phase: 'chunking',
      durationMs: wavInfo.durationMs,
      totalChunks: chunks.length,
      decoder: decoded.decoder,
      message: `已智能切分为 ${chunks.length} 个语音片段，开始转写…`,
    })

    const results: TranscribedAudioSegment[] = new Array(chunks.length)
    const concurrency = Math.max(1, Math.min(3, opts.concurrency ?? 2))
    let nextIdx = 0
    let completed = 0

    const worker = async () => {
      while (true) {
        if (signal?.aborted) throw new Error('Audio import transcription aborted.')
        const idx = nextIdx
        nextIdx += 1
        if (idx >= chunks.length) break
        const chunk = chunks[idx]!
        const wavBase64 = readWavChunkBase64(decoded.wavPath, wavInfo.dataOffset, chunk)
        try {
          const tr = await speech.transcribe(
            {
              audioBase64: wavBase64,
              ...(language ? { language } : {}),
              ...(provider ? { provider } : {}),
            },
            signal ?? new AbortController().signal,
          )
          const text =
            typeof tr?.text === 'string'
              ? tr.text.trim()
              : typeof tr?.transcript === 'string'
                ? tr.transcript.trim()
                : ''
          const seg: TranscribedAudioSegment = {
            index: idx,
            startMs: chunk.startMs,
            endMs: chunk.endMs,
            durationMs: chunk.durationMs,
            text,
          }
          results[idx] = seg
          completed += 1
          emit({
            phase: 'transcribing',
            completedChunks: completed,
            totalChunks: chunks.length,
            durationMs: wavInfo.durationMs,
            segment: seg,
          })
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const seg: TranscribedAudioSegment = {
            index: idx,
            startMs: chunk.startMs,
            endMs: chunk.endMs,
            durationMs: chunk.durationMs,
            text: '',
            error: msg,
          }
          results[idx] = seg
          completed += 1
          emit({
            phase: 'transcribing',
            completedChunks: completed,
            totalChunks: chunks.length,
            durationMs: wavInfo.durationMs,
            segment: seg,
          })
        }
      }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, chunks.length)) }, () => worker()))

    const segments = results.filter((s): s is TranscribedAudioSegment => Boolean(s))
    const fullText = segments
      .map((s) => s.text)
      .filter((t) => t.length > 0)
      .join('\n')

    emit({
      phase: 'done',
      completedChunks: chunks.length,
      totalChunks: chunks.length,
      durationMs: wavInfo.durationMs,
      segmentCount: segments.length,
    })

    return {
      durationMs: wavInfo.durationMs,
      decoder: decoded.decoder,
      segments,
      fullText,
    }
  } finally {
    if (shouldCleanupTempWav) {
      try {
        rmSync(tempWav, { force: true })
      } catch {
        // best-effort temp cleanup
      }
    }
  }
}

/**
 * Serves a jailed audio/media file with standard HTTP Range (`206 Partial Content`)
 * so `<audio>` elements can seek instantly inside multi-hour recordings.
 */
export function serveAudioStreamWithRange(
  req: IncomingMessage,
  res: ServerResponse,
  filePath: string,
  mimeType: string,
  extraHeaders?: Record<string, string>,
): void {
  const st = statSync(filePath)
  const fileSize = st.size
  const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range.trim() : ''
  const baseHeaders: Record<string, string | number> = {
    'Content-Type': mimeType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store',
    ...(extraHeaders ?? {}),
  }

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader)
    if (!match) {
      res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${fileSize}` })
      res.end()
      return
    }
    const startStr = match[1] ?? ''
    const endStr = match[2] ?? ''
    let start: number
    let end: number
    if (startStr === '' && endStr !== '') {
      const suffix = Number.parseInt(endStr, 10)
      start = Math.max(0, fileSize - suffix)
      end = fileSize - 1
    } else {
      start = startStr ? Number.parseInt(startStr, 10) : 0
      end = endStr ? Number.parseInt(endStr, 10) : fileSize - 1
    }

    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      end < start ||
      start >= fileSize
    ) {
      res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${fileSize}` })
      res.end()
      return
    }
    end = Math.min(fileSize - 1, end)
    const chunkLen = end - start + 1

    res.writeHead(206, {
      ...baseHeaders,
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Content-Length': chunkLen,
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const stream = createReadStream(filePath, { start, end })
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500)
      res.end()
    })
    stream.pipe(res)
    return
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': fileSize,
  })
  if (req.method === 'HEAD') {
    res.end()
    return
  }
  const stream = createReadStream(filePath)
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(500)
    res.end()
  })
  stream.pipe(res)
}
