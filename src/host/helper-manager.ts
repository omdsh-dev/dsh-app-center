/**
 * Persistent Native Helper App Lifecycle & IPC Manager (`DSH App Center Helper.app`).
 *
 * Centralizes all macOS OS permissions (microphone, global hotkeys, floating panels)
 * inside a single persistent, never-re-signed helper bundle at:
 *   ~/.dsh/app-center/helper/DSH App Center Helper.app
 *
 * The bundle is ONLY updated/re-signed when missing or when `native/bin/dsh-app-helper.sha256`
 * changes — rebuilding user APPs never invalidates macOS TCC permissions.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import type {
  GlobalHotkeyBinding,
  HelperPermissionKind,
  HelperStatusInfo,
  HotkeyConflictInfo,
} from '../shared/types.ts'

export const HELPER_BUNDLE_ID = 'com.deepseek.dsh.app-center.helper'
export const HELPER_APP_NAME = 'DSH App Center Helper.app'
export const HELPER_EXECUTABLE_NAME = 'dsh-app-helper'

export interface HelperRuntimeRecord {
  pid: number
  port: number
  token: string
  binarySha?: string
  capabilities?: {
    mic?: boolean
    systemAudio?: boolean
    audioCapture?: boolean
    audioDecode?: boolean
    hotkey?: boolean
    floating?: boolean
    capture?: boolean
    clipboard?: boolean
    selection?: boolean
    appleOcr?: boolean
    multiWindow?: boolean
    regionOverlay?: boolean
  }
}

export interface HelperCaptureRegion {
  x: number
  y: number
  width: number
  height: number
  scaleFactor?: number
  screenX?: number
  screenY?: number
  screenWidth?: number
  screenHeight?: number
}

export interface HelperCaptureScreenResult {
  ok: boolean
  cancelled?: boolean
  code?: string
  permission?: HelperPermissionKind
  path?: string
  dataUrl?: string
  mimeType?: string
  width?: number
  height?: number
  byteLength?: number
  region?: HelperCaptureRegion
  error?: string
}

export interface HelperAppleOcrLine {
  text: string
  confidence: number
  box: { x: number; y: number; w: number; h: number }
}

export interface HelperAppleOcrRequest {
  filePath?: string
  base64?: string
  dataUrl?: string
  languages?: string[]
  recognitionLevel?: 'accurate' | 'fast'
  usesLanguageCorrection?: boolean
}

export interface HelperAppleOcrResult {
  ok: boolean
  engine: 'apple-vision'
  text: string
  fullText: string
  lines: HelperAppleOcrLine[]
  durationMs?: number
  code?: string
  error?: string
}

export interface HelperClipboardReadResult {
  ok: boolean
  kind: 'image' | 'files' | 'text' | 'empty'
  text?: string
  imageDataUrl?: string
  imageMimeType?: string
  files?: string[]
  error?: string
}

export interface HelperCaptureSelectionResult {
  ok: boolean
  code?: string
  permission?: HelperPermissionKind
  text?: string
  method?: string
  error?: string
}

export interface FloatingOpenRequest {
  appId: string
  windowId?: string
  url: string
  title?: string
  width?: number
  height?: number
  minWidth?: number
  minHeight?: number
  x?: number
  y?: number
  opacity?: number
  mode?: 'capsule' | 'panel' | 'spotlight'
  focus?: boolean
  hideOnBlur?: boolean
  centerOnMouseScreen?: boolean
  alwaysOnTop?: boolean
  resizable?: boolean
  movable?: boolean
}

export interface FloatingToggleRequest extends Partial<FloatingOpenRequest> {
  appId: string
}

export interface FloatingResizeRequest {
  appId: string
  windowId?: string
  width: number
  height: number
  x?: number
  y?: number
  animate?: boolean
}

export interface FloatingCloseRequest {
  appId: string
  windowId?: string
  closeAll?: boolean
}

export interface FloatingHideRequest {
  appId: string
  windowId?: string
}

export interface FloatingShowRequest {
  appId: string
  windowId?: string
  x?: number
  y?: number
  width?: number
  height?: number
  minWidth?: number
  minHeight?: number
  opacity?: number
  alwaysOnTop?: boolean
  focus?: boolean
}

export interface FloatingSetPositionRequest {
  appId: string
  windowId?: string
  x: number
  y: number
}

export interface HelperAutoListenStartRequest {
  appId: string
  speechThreshold?: number
  vadThreshold?: number
  preRollMs?: number
  silenceMs?: number
  minSpeechMs?: number
  maxUtteranceMs?: number
  levelIntervalMs?: number
  bargeIn?: boolean
  [key: string]: unknown
}

export interface HelperManagerOptions {
  dataDir: string
  pluginRoot: string
  helperBinaryPath?: string
  skipCodesign?: boolean
  disabled?: boolean
  fetchImpl?: typeof fetch
  mockControlBaseUrl?: string
  mockToken?: string
}

export function buildHelperInfoPlist(): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
    '  <key>CFBundleDevelopmentRegion</key>',
    '  <string>zh_CN</string>',
    '  <key>CFBundleDisplayName</key>',
    '  <string>DSH App Center Helper</string>',
    '  <key>CFBundleExecutable</key>',
    `  <string>${HELPER_EXECUTABLE_NAME}</string>`,
    '  <key>CFBundleIdentifier</key>',
    `  <string>${HELPER_BUNDLE_ID}</string>`,
    '  <key>CFBundleInfoDictionaryVersion</key>',
    '  <string>6.0</string>',
    '  <key>CFBundleName</key>',
    '  <string>DSH App Center Helper</string>',
    '  <key>CFBundlePackageType</key>',
    '  <string>APPL</string>',
    '  <key>CFBundleShortVersionString</key>',
    '  <string>1.0.0</string>',
    '  <key>CFBundleVersion</key>',
    '  <string>1</string>',
    '  <key>LSMinimumSystemVersion</key>',
    '  <string>13.0</string>',
    '  <key>LSUIElement</key>',
    '  <true/>',
    '  <key>NSHighResolutionCapable</key>',
    '  <true/>',
    '  <key>NSMicrophoneUsageDescription</key>',
    '  <string>DeepSeek Harness APP 中心通过常驻助手统一采集语音输入，授权一次即可供所有 APP 使用。</string>',
    '  <key>NSAudioCaptureUsageDescription</key>',
    '  <string>DeepSeek Harness APP 中心通过常驻助手捕获 macOS 系统音频用于实时听记与转写，授权一次即可供所有 APP 使用。</string>',
    '</dict>',
    '</plist>',
    '',
  ].join('\n')
}

export function normalizeCaptureRegion(raw: unknown): HelperCaptureRegion | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const obj = raw as Record<string, unknown>
  const x = typeof obj.x === 'number' && Number.isFinite(obj.x) ? obj.x : undefined
  const y = typeof obj.y === 'number' && Number.isFinite(obj.y) ? obj.y : undefined
  const width =
    typeof obj.width === 'number' && Number.isFinite(obj.width) && obj.width > 0
      ? obj.width
      : undefined
  const height =
    typeof obj.height === 'number' && Number.isFinite(obj.height) && obj.height > 0
      ? obj.height
      : undefined
  if (x === undefined || y === undefined || width === undefined || height === undefined) {
    return undefined
  }
  const region: HelperCaptureRegion = { x, y, width, height }
  if (typeof obj.scaleFactor === 'number' && Number.isFinite(obj.scaleFactor) && obj.scaleFactor > 0) {
    region.scaleFactor = obj.scaleFactor
  }
  if (typeof obj.screenX === 'number' && Number.isFinite(obj.screenX)) {
    region.screenX = obj.screenX
  }
  if (typeof obj.screenY === 'number' && Number.isFinite(obj.screenY)) {
    region.screenY = obj.screenY
  }
  if (typeof obj.screenWidth === 'number' && Number.isFinite(obj.screenWidth) && obj.screenWidth > 0) {
    region.screenWidth = obj.screenWidth
  }
  if (
    typeof obj.screenHeight === 'number' &&
    Number.isFinite(obj.screenHeight) &&
    obj.screenHeight > 0
  ) {
    region.screenHeight = obj.screenHeight
  }
  return region
}

function isPidAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 1) return false
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

export class HelperManager {
  readonly dataDir: string
  readonly pluginRoot: string
  readonly helperDir: string
  readonly bundlePath: string
  readonly runtimeFilePath: string
  readonly tokenFilePath: string

  private readonly helperBinaryPath: string
  private readonly skipCodesign: boolean
  private readonly disabled: boolean
  private readonly fetchImpl: typeof fetch
  private readonly mockControlBaseUrl?: string
  private readonly mockToken?: string

  private bridgeUrl = ''
  private child: ChildProcess | null = null
  private lastConflicts: HotkeyConflictInfo[] = []
  private ensureInFlight: Promise<HelperRuntimeRecord | null> | null = null
  private disposed = false
  private readonly disposeController = new AbortController()

  constructor(options: HelperManagerOptions) {
    this.dataDir = resolve(options.dataDir)
    this.pluginRoot = resolve(options.pluginRoot)
    this.helperDir = join(this.dataDir, 'helper')
    this.bundlePath = join(this.helperDir, HELPER_APP_NAME)
    this.runtimeFilePath = join(this.dataDir, 'helper-runtime.json')
    this.tokenFilePath = join(this.dataDir, 'helper-token')
    this.helperBinaryPath = resolve(
      options.helperBinaryPath ?? join(this.pluginRoot, 'native', 'bin', HELPER_EXECUTABLE_NAME),
    )
    this.skipCodesign = options.skipCodesign === true
    this.disabled =
      options.disabled ??
      ((process.env.DSH_APP_CENTER_DISABLE_HELPER === '1' ||
        process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === '1') &&
        process.env.DSH_APP_CENTER_ENABLE_HELPER !== '1' &&
        !options.mockControlBaseUrl)
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch.bind(globalThis)
    this.mockControlBaseUrl = options.mockControlBaseUrl?.replace(/\/+$/, '')
    this.mockToken = options.mockToken
  }

  setBridgeUrl(url: string): void {
    this.bridgeUrl = url.replace(/\/+$/, '')
  }

  getHelperToken(): string {
    if (this.mockToken) return this.mockToken
    if (existsSync(this.tokenFilePath)) {
      try {
        const existing = readFileSync(this.tokenFilePath, 'utf8').trim()
        if (existing.length >= 24) return existing
      } catch {
        // regenerate below
      }
    }
    const token = randomBytes(32).toString('base64url')
    mkdirSync(dirname(this.tokenFilePath), { recursive: true })
    writeFileSync(this.tokenFilePath, token + '\n', { encoding: 'utf8', mode: 0o600 })
    try {
      chmodSync(this.tokenFilePath, 0o600)
    } catch {
      // ignore
    }
    return token
  }

  verifyHelperToken(candidate: string): boolean {
    if (typeof candidate !== 'string' || !candidate) return false
    const expected = this.getHelperToken()
    const a = Buffer.from(expected, 'utf8')
    const b = Buffer.from(candidate, 'utf8')
    if (a.length !== b.length) return false
    return timingSafeEqual(a, b)
  }

  getLastHotkeyConflicts(): HotkeyConflictInfo[] {
    return [...this.lastConflicts]
  }

  private getExpectedBinarySha(): string | null {
    const shaFile = `${this.helperBinaryPath}.sha256`
    if (existsSync(shaFile)) {
      try {
        const recorded = readFileSync(shaFile, 'utf8').trim()
        if (recorded) return recorded
      } catch {
        // fallback to hashing binary
      }
    }
    if (!existsSync(this.helperBinaryPath)) return null
    try {
      return createHash('sha256').update(readFileSync(this.helperBinaryPath)).digest('hex')
    } catch {
      return null
    }
  }

  private getInstalledBinarySha(): string | null {
    const shaPath = join(this.bundlePath, 'Contents', 'Resources', 'binary.sha256')
    if (!existsSync(shaPath)) return null
    try {
      return readFileSync(shaPath, 'utf8').trim() || null
    } catch {
      return null
    }
  }

  isInstalled(): boolean {
    if (this.mockControlBaseUrl) return true
    return existsSync(
      join(this.bundlePath, 'Contents', 'MacOS', HELPER_EXECUTABLE_NAME),
    )
  }

  /**
   * Installs or updates `DSH App Center Helper.app` ONLY when missing or when
   * `dsh-app-helper` SHA-256 changes. Never re-signs an up-to-date Helper bundle.
   */
  ensureInstalled(options?: { force?: boolean }): {
    installed: boolean
    updated: boolean
    binarySha?: string
    error?: string
  } {
    if (this.mockControlBaseUrl) {
      return { installed: true, updated: false, binarySha: 'mock-sha' }
    }
    if (process.platform !== 'darwin') {
      return { installed: false, updated: false, error: 'Helper App is macOS-only.' }
    }
    if (!existsSync(this.helperBinaryPath)) {
      return {
        installed: false,
        updated: false,
        error: `Helper binary not found at ${this.helperBinaryPath}. Run ./native/build.sh first.`,
      }
    }

    const expectedSha = this.getExpectedBinarySha() ?? ''
    const installedSha = this.getInstalledBinarySha()
    const execPath = join(this.bundlePath, 'Contents', 'MacOS', HELPER_EXECUTABLE_NAME)

    if (!options?.force && existsSync(execPath) && installedSha && installedSha === expectedSha) {
      return { installed: true, updated: false, binarySha: installedSha }
    }

    // Stop any running Helper before replacing its binary
    this.stopLocalProcess()

    mkdirSync(this.helperDir, { recursive: true })
    if (existsSync(this.bundlePath)) {
      rmSync(this.bundlePath, { recursive: true, force: true })
    }

    const contentsDir = join(this.bundlePath, 'Contents')
    const macosDir = join(contentsDir, 'MacOS')
    const resourcesDir = join(contentsDir, 'Resources')
    mkdirSync(macosDir, { recursive: true })
    mkdirSync(resourcesDir, { recursive: true })

    copyFileSync(this.helperBinaryPath, execPath)
    chmodSync(execPath, 0o755)
    writeFileSync(join(contentsDir, 'Info.plist'), buildHelperInfoPlist(), 'utf8')
    writeFileSync(join(resourcesDir, 'binary.sha256'), expectedSha + '\n', 'utf8')

    if (!this.skipCodesign && process.platform === 'darwin') {
      const sign = spawnSync(
        '/usr/bin/codesign',
        ['--force', '--deep', '--sign', '-', this.bundlePath],
        { encoding: 'utf8', timeout: 30_000 },
      )
      if (sign.status !== 0) {
        return {
          installed: false,
          updated: false,
          error: `codesign failed for Helper App: ${(sign.stderr || sign.stdout || 'unknown').trim()}`,
        }
      }
    }

    return { installed: true, updated: true, binarySha: expectedSha }
  }

  private readRuntimeFile(): HelperRuntimeRecord | null {
    if (!existsSync(this.runtimeFilePath)) return null
    try {
      const raw = JSON.parse(readFileSync(this.runtimeFilePath, 'utf8')) as Partial<HelperRuntimeRecord>
      if (
        typeof raw.pid === 'number' &&
        typeof raw.port === 'number' &&
        raw.port > 0 &&
        typeof raw.token === 'string' &&
        raw.token.length > 0
      ) {
        return raw as HelperRuntimeRecord
      }
      return null
    } catch {
      return null
    }
  }

  private buildRequestSignal(timeoutMs: number, callerSignal?: AbortSignal): {
    signal: AbortSignal
    cleanup: () => void
  } {
    const timeoutController = new AbortController()
    const timer = setTimeout(() => timeoutController.abort(new Error('Helper request timed out')), timeoutMs)
    if (typeof timer.unref === 'function') timer.unref()
    const signals: AbortSignal[] = [this.disposeController.signal, timeoutController.signal]
    if (callerSignal) signals.push(callerSignal)
    const signal = AbortSignal.any(signals)
    return {
      signal,
      cleanup: () => clearTimeout(timer),
    }
  }

  private sleepAbortable(ms: number, signal?: AbortSignal): Promise<void> {
    if (this.disposed || signal?.aborted) return Promise.resolve()
    return new Promise<void>((resolvePromise) => {
      const onAbort = () => {
        clearTimeout(timer)
        resolvePromise()
      }
      const timer = setTimeout(() => {
        signal?.removeEventListener('abort', onAbort)
        resolvePromise()
      }, ms)
      if (typeof timer.unref === 'function') timer.unref()
      signal?.addEventListener('abort', onAbort, { once: true })
    })
  }

  private async probeHealth(
    baseUrl: string,
    token: string,
    signal?: AbortSignal,
  ): Promise<Record<string, unknown> | null> {
    if (this.disposed || signal?.aborted) return null
    try {
      const { signal: reqSignal, cleanup } = this.buildRequestSignal(1_500, signal)
      try {
        const res = await this.fetchImpl(`${baseUrl}/helper/health`, {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          signal: reqSignal,
        })
        if (!res.ok) return null
        return (await res.json()) as Record<string, unknown>
      } finally {
        cleanup()
      }
    } catch {
      return null
    }
  }

  private stopLocalProcess(): void {
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill('SIGTERM')
      } catch {
        // ignore
      }
      this.child = null
    }
    const existing = this.readRuntimeFile()
    if (existing && isPidAlive(existing.pid)) {
      try {
        process.kill(existing.pid, 'SIGTERM')
      } catch {
        // ignore
      }
    }
    if (existsSync(this.runtimeFilePath)) {
      try {
        rmSync(this.runtimeFilePath, { force: true })
      } catch {
        // ignore
      }
    }
  }

  async ensureRunning(options?: {
    relaunch?: boolean
    signal?: AbortSignal
  }): Promise<HelperRuntimeRecord | null> {
    if (this.disposed || options?.signal?.aborted) {
      return null
    }
    if (this.mockControlBaseUrl) {
      return {
        pid: process.pid,
        port: Number(new URL(this.mockControlBaseUrl).port || 80),
        token: this.getHelperToken(),
        binarySha: 'mock-sha',
      }
    }
    if (this.disabled || process.platform !== 'darwin') {
      return null
    }
    if (this.ensureInFlight && !options?.relaunch) {
      if (!options?.signal) return this.ensureInFlight
      return await new Promise<HelperRuntimeRecord | null>((resolvePromise, rejectPromise) => {
        const sig = options.signal!
        if (sig.aborted || this.disposed) {
          resolvePromise(null)
          return
        }
        const onAbort = () => resolvePromise(null)
        sig.addEventListener('abort', onAbort, { once: true })
        this.ensureInFlight!.then(
          (res) => {
            sig.removeEventListener('abort', onAbort)
            resolvePromise(res)
          },
          (err) => {
            sig.removeEventListener('abort', onAbort)
            rejectPromise(err)
          },
        )
      })
    }

    const opSignal = options?.signal
      ? AbortSignal.any([this.disposeController.signal, options.signal])
      : this.disposeController.signal

    const work = async (): Promise<HelperRuntimeRecord | null> => {
      if (this.disposed || opSignal.aborted) return null
      const inst = this.ensureInstalled()
      if (!inst.installed || this.disposed || opSignal.aborted) return null

      if (options?.relaunch) {
        this.stopLocalProcess()
      } else {
        const existing = this.readRuntimeFile()
        if (
          existing &&
          isPidAlive(existing.pid) &&
          (!inst.binarySha || !existing.binarySha || existing.binarySha === inst.binarySha)
        ) {
          const health = await this.probeHealth(
            `http://127.0.0.1:${existing.port}`,
            existing.token,
            opSignal,
          )
          if (health && health.ok) {
            return existing
          }
          if (this.disposed || opSignal.aborted) return null
        }
      }

      if (this.disposed || opSignal.aborted) return null

      // Clean stale runtime file before spawning fresh Helper
      this.stopLocalProcess()

      const execPath = join(this.bundlePath, 'Contents', 'MacOS', HELPER_EXECUTABLE_NAME)
      const helperToken = this.getHelperToken()
      mkdirSync(dirname(this.runtimeFilePath), { recursive: true })

      const args = [
        '--control-port',
        '0',
        '--bridge-url',
        this.bridgeUrl || 'http://127.0.0.1:0',
        '--helper-token',
        helperToken,
        '--runtime-file',
        this.runtimeFilePath,
        ...(inst.binarySha ? ['--binary-sha', inst.binarySha] : []),
      ]

      const child = spawn(execPath, args, {
        stdio: ['ignore', 'pipe', 'ignore'],
        detached: false,
      })
      this.child = child
      child.once('exit', () => {
        if (this.child === child) this.child = null
      })

      let stdoutBuf = ''
      let stdoutReady: HelperRuntimeRecord | null = null
      child.stdout?.on('data', (chunk: Buffer | string) => {
        stdoutBuf += typeof chunk === 'string' ? chunk : chunk.toString('utf8')
        for (const line of stdoutBuf.split(/\r?\n/)) {
          const trimmed = line.trim()
          if (!trimmed.startsWith('{') || !trimmed.endsWith('}')) continue
          try {
            const parsed = JSON.parse(trimmed) as Partial<HelperRuntimeRecord>
            if (typeof parsed.port === 'number' && parsed.port > 0) {
              stdoutReady = {
                pid: typeof parsed.pid === 'number' ? parsed.pid : (child.pid ?? 0),
                port: parsed.port,
                token: typeof parsed.token === 'string' && parsed.token ? parsed.token : helperToken,
                binarySha: parsed.binarySha ?? inst.binarySha,
                capabilities: parsed.capabilities,
              }
            }
          } catch {
            // ignore non-JSON log lines
          }
        }
      })

      const deadline = Date.now() + 6_000
      while (Date.now() < deadline) {
        if (this.disposed || opSignal.aborted) {
          if (!child.killed && child.exitCode === null) {
            try {
              child.kill('SIGTERM')
            } catch {
              // ignore
            }
          }
          return null
        }
        if (child.exitCode !== null) break
        const candidate = stdoutReady ?? this.readRuntimeFile()
        if (candidate && candidate.port > 0) {
          const health = await this.probeHealth(
            `http://127.0.0.1:${candidate.port}`,
            candidate.token || helperToken,
            opSignal,
          )
          if (health && health.ok) {
            return { ...candidate, token: candidate.token || helperToken }
          }
        }
        await this.sleepAbortable(80, opSignal)
      }

      return null
    }

    this.ensureInFlight = work().finally(() => {
      this.ensureInFlight = null
    })
    return this.ensureInFlight
  }

  private async requestHelperRaw<T = Record<string, unknown>>(
    method: 'GET' | 'POST',
    path: string,
    body?: Record<string, unknown>,
    options?: { timeoutMs?: number; signal?: AbortSignal },
  ): Promise<{ status: number; ok: boolean; data: T }> {
    if (this.disposed || options?.signal?.aborted) {
      throw new Error('DSH App Center Helper request aborted.')
    }
    let baseUrl = this.mockControlBaseUrl
    let token = this.getHelperToken()

    if (!baseUrl) {
      const rt = await this.ensureRunning({ signal: options?.signal })
      if (!rt) {
        throw new Error(
          this.disabled
            ? 'DSH App Center Helper is disabled in this environment.'
            : 'DSH App Center Helper is unavailable. Ensure native/bin/dsh-app-helper is built.',
        )
      }
      baseUrl = `http://127.0.0.1:${rt.port}`
      token = rt.token || token
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    }
    let serialized: string | undefined
    if (body !== undefined) {
      headers['Content-Type'] = 'application/json'
      serialized = JSON.stringify(body)
    }

    const { signal: reqSignal, cleanup } = this.buildRequestSignal(
      options?.timeoutMs ?? 10_000,
      options?.signal,
    )
    try {
      const res = await this.fetchImpl(`${baseUrl}${path}`, {
        method,
        headers,
        body: serialized,
        signal: reqSignal,
      })
      const text = await res.text()
      let parsed: Record<string, unknown> = {}
      if (text) {
        try {
          parsed = JSON.parse(text) as Record<string, unknown>
        } catch {
          parsed = { raw: text }
        }
      }
      return { status: res.status, ok: res.ok, data: parsed as T }
    } finally {
      cleanup()
    }
  }

  private async requestHelper<T = Record<string, unknown>>(
    method: 'GET' | 'POST',
    path: string,
    body?: Record<string, unknown>,
    options?: { timeoutMs?: number; signal?: AbortSignal },
  ): Promise<T> {
    const { status, ok, data } = await this.requestHelperRaw<Record<string, unknown>>(
      method,
      path,
      body,
      options,
    )
    if (!ok) {
      const errMsg =
        typeof data.error === 'string'
          ? data.error
          : `Helper HTTP ${status} on ${method} ${path}`
      throw new Error(errMsg)
    }
    return data as T
  }

  async getStatus(options?: { ensure?: boolean; relaunch?: boolean }): Promise<HelperStatusInfo> {
    if (this.mockControlBaseUrl) {
      try {
        const h = await this.requestHelper<Record<string, unknown>>('GET', '/helper/health')
        return {
          installed: true,
          running: Boolean(h.ok),
          pid: typeof h.pid === 'number' ? h.pid : process.pid,
          port: Number(new URL(this.mockControlBaseUrl).port || 80),
          bundlePath: this.bundlePath,
          binarySha: 'mock-sha',
          micPermission: (h.micPermission as HelperStatusInfo['micPermission']) ?? 'unknown',
          ...(typeof h.systemAudioBackend === 'string'
            ? { systemAudioBackend: h.systemAudioBackend as 'coreaudio-tap' | 'screencapturekit' }
            : {}),
          ...(typeof h.screenRecordingGranted === 'boolean'
            ? { screenRecordingGranted: h.screenRecordingGranted }
            : {}),
          accessibilityTrusted: Boolean(h.accessibilityTrusted),
          hotkeys: Array.isArray(h.hotkeys)
            ? h.hotkeys.map((item) =>
                item && typeof item === 'object' && 'id' in item
                  ? String((item as { id?: unknown }).id ?? '')
                  : String(item),
              )
            : [],
          floatingPanels: Array.isArray(h.floatingPanels)
            ? h.floatingPanels.map((item) =>
                item && typeof item === 'object' && 'appId' in item
                  ? String((item as { appId?: unknown }).appId ?? '')
                  : String(item),
              )
            : [],
          hotkeyConflicts: this.getLastHotkeyConflicts(),
        }
      } catch (err) {
        return {
          installed: true,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: err instanceof Error ? err.message : String(err),
        }
      }
    }

    if (options?.ensure) {
      const inst = this.ensureInstalled()
      if (!inst.installed) {
        return {
          installed: false,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: inst.error,
        }
      }
      await this.ensureRunning({ relaunch: options.relaunch })
    }

    const installed = this.isInstalled()
    const installedSha = this.getInstalledBinarySha() ?? undefined
    const rt = this.readRuntimeFile()
    if (!rt || !isPidAlive(rt.pid)) {
      return {
        installed,
        running: false,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts(),
      }
    }

    const health = await this.probeHealth(`http://127.0.0.1:${rt.port}`, rt.token)
    if (!health || !health.ok) {
      return {
        installed,
        running: false,
        pid: rt.pid,
        port: rt.port,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts(),
      }
    }

    return {
      installed,
      running: true,
      pid: typeof health.pid === 'number' ? health.pid : rt.pid,
      port: rt.port,
      bundlePath: this.bundlePath,
      binarySha: installedSha ?? rt.binarySha,
      micPermission:
        health.micPermission === 'authorized' ||
        health.micPermission === 'denied' ||
        health.micPermission === 'notDetermined'
          ? health.micPermission
          : 'unknown',
      ...(typeof health.systemAudioBackend === 'string'
        ? { systemAudioBackend: health.systemAudioBackend as 'coreaudio-tap' | 'screencapturekit' }
        : {}),
      ...(typeof health.screenRecordingGranted === 'boolean'
        ? { screenRecordingGranted: health.screenRecordingGranted }
        : {}),
      accessibilityTrusted: Boolean(health.accessibilityTrusted),
      hotkeys: Array.isArray(health.hotkeys)
        ? health.hotkeys.map((item) =>
            item && typeof item === 'object' && 'id' in item
              ? String((item as { id?: unknown }).id ?? '')
              : String(item),
          )
        : [],
      floatingPanels: Array.isArray(health.floatingPanels)
        ? health.floatingPanels.map((item) =>
            item && typeof item === 'object' && 'appId' in item
              ? String((item as { appId?: unknown }).appId ?? '')
              : String(item),
          )
        : [],
      hotkeyConflicts: this.getLastHotkeyConflicts(),
    }
  }

  async micStart(): Promise<{ ok: boolean; recordingId?: string }> {
    return await this.requestHelper('POST', '/helper/mic/start', {})
  }

  async micLevel(): Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }> {
    return await this.requestHelper('GET', '/helper/mic/level')
  }

  async micStop(): Promise<{ ok: boolean; wavBase64: string; durationMs: number }> {
    return await this.requestHelper('POST', '/helper/mic/stop', {})
  }

  async micCancel(): Promise<{ ok: boolean }> {
    return await this.requestHelper('POST', '/helper/mic/cancel', {})
  }

  async startAutoListen(params: HelperAutoListenStartRequest): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/mic/auto-listen/start', { ...params })
  }

  async pauseAutoListen(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/mic/auto-listen/pause', {})
  }

  async resumeAutoListen(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/mic/auto-listen/resume', {})
  }

  async stopAutoListen(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/mic/auto-listen/stop', {})
  }

  async audioListSources(): Promise<{
    ok: boolean
    systemAudioSupported: boolean
    systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit'
    micPermission?: string
    screenRecordingGranted?: boolean
    microphones: Array<{ id: string; name: string }>
    apps: Array<{ pid: number; name: string; bundleId?: string; isAudioActive?: boolean }>
  }> {
    return await this.requestHelper('GET', '/helper/audio/sources')
  }

  async audioCaptureStatus(): Promise<Record<string, unknown>> {
    return await this.requestHelper('GET', '/helper/audio/capture/status')
  }

  async audioCaptureStart(params: {
    appId: string
    source: 'mic' | 'system' | 'both'
    outputWavPath: string
    targetPid?: number
    silenceMs?: number
    maxSegmentMs?: number
  }): Promise<{
    status: number
    ok: boolean
    data: Record<string, unknown>
  }> {
    return await this.requestHelperRaw('POST', '/helper/audio/capture/start', params)
  }

  async audioCapturePause(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/audio/capture/pause', {})
  }

  async audioCaptureResume(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/audio/capture/resume', {})
  }

  async audioCaptureStop(): Promise<Record<string, unknown>> {
    return await this.requestHelper('POST', '/helper/audio/capture/stop', {})
  }

  async audioCaptureCancel(): Promise<{ ok: boolean }> {
    return await this.requestHelper('POST', '/helper/audio/capture/cancel', {})
  }

  async audioDecode(
    params: { inputPath: string; outputWavPath: string },
    options?: { signal?: AbortSignal },
  ): Promise<{
    ok: boolean
    wavPath?: string
    durationMs?: number
    byteLength?: number
    sampleRate?: number
    channels?: number
    silencePointsMs?: number[]
    code?: string
    error?: string
  }> {
    const res = await this.requestHelperRaw<Record<string, unknown>>(
      'POST',
      '/helper/audio/decode',
      params,
      { timeoutMs: 300_000, signal: options?.signal },
    )
    if (!res.ok || res.data.ok === false) {
      return {
        ok: false,
        code: typeof res.data.code === 'string' ? res.data.code : 'DECODE_FAILED',
        error:
          typeof res.data.error === 'string'
            ? res.data.error
            : `Audio decode failed (HTTP ${res.status}).`,
      }
    }
    return {
      ok: true,
      wavPath: typeof res.data.wavPath === 'string' ? res.data.wavPath : params.outputWavPath,
      durationMs: typeof res.data.durationMs === 'number' ? res.data.durationMs : 0,
      byteLength: typeof res.data.byteLength === 'number' ? res.data.byteLength : 0,
      sampleRate: typeof res.data.sampleRate === 'number' ? res.data.sampleRate : 16000,
      channels: typeof res.data.channels === 'number' ? res.data.channels : 1,
      silencePointsMs: Array.isArray(res.data.silencePointsMs)
        ? res.data.silencePointsMs.filter((n): n is number => typeof n === 'number')
        : [],
    }
  }

  async syncHotkeys(
    bindings: GlobalHotkeyBinding[],
    options?: { signal?: AbortSignal },
  ): Promise<{
    ok: boolean
    registered: string[]
    conflicts: HotkeyConflictInfo[]
  }> {
    if (this.disposed || options?.signal?.aborted) {
      return { ok: false, registered: [], conflicts: this.getLastHotkeyConflicts() }
    }
    if (this.disabled && !this.mockControlBaseUrl) {
      this.lastConflicts = []
      return { ok: true, registered: [], conflicts: [] }
    }
    try {
      const res = await this.requestHelper<{
        ok?: boolean
        registered?: string[]
        conflicts?: HotkeyConflictInfo[]
      }>('POST', '/helper/hotkeys/sync', { bindings }, {
        timeoutMs: 5_000,
        signal: options?.signal,
      })
      const conflicts = Array.isArray(res.conflicts) ? res.conflicts : []
      this.lastConflicts = conflicts
      return {
        ok: Boolean(res.ok ?? true),
        registered: Array.isArray(res.registered) ? res.registered : [],
        conflicts,
      }
    } catch {
      // Non-fatal if Helper isn't running yet
      return { ok: false, registered: [], conflicts: this.getLastHotkeyConflicts() }
    }
  }

  async floatingOpen(opts: FloatingOpenRequest): Promise<{ ok: boolean; visible: boolean }> {
    return await this.requestHelper('POST', '/helper/floating/open', { ...opts })
  }

  async floatingToggle(opts: FloatingToggleRequest): Promise<{ ok: boolean; visible: boolean }> {
    return await this.requestHelper('POST', '/helper/floating/toggle', { ...opts })
  }

  async floatingResize(opts: FloatingResizeRequest): Promise<{ ok: boolean }> {
    return await this.requestHelper('POST', '/helper/floating/resize', { ...opts })
  }

  async floatingClose(
    appIdOrOpts: string | FloatingCloseRequest,
  ): Promise<{ ok: boolean; visible?: boolean }> {
    const payload =
      typeof appIdOrOpts === 'string' ? { appId: appIdOrOpts } : { ...appIdOrOpts }
    return await this.requestHelper('POST', '/helper/floating/close', payload)
  }

  async floatingHide(
    appIdOrOpts: string | FloatingHideRequest,
  ): Promise<{ ok: boolean; visible?: boolean }> {
    const payload =
      typeof appIdOrOpts === 'string' ? { appId: appIdOrOpts } : { ...appIdOrOpts }
    return await this.requestHelper('POST', '/helper/floating/hide', payload)
  }

  async floatingShow(opts: FloatingShowRequest): Promise<{ ok: boolean; visible?: boolean }> {
    return await this.requestHelper('POST', '/helper/floating/show', { ...opts })
  }

  async floatingSetPosition(opts: FloatingSetPositionRequest): Promise<{ ok: boolean }> {
    return await this.requestHelper('POST', '/helper/floating/set-position', { ...opts })
  }

  async openFloating(opts: FloatingOpenRequest): Promise<{ ok: boolean; visible: boolean }> {
    return await this.floatingOpen(opts)
  }

  async resizeFloating(opts: FloatingResizeRequest): Promise<{ ok: boolean }> {
    return await this.floatingResize(opts)
  }

  async closeFloating(
    appIdOrOpts: string | FloatingCloseRequest,
  ): Promise<{ ok: boolean; visible?: boolean }> {
    return await this.floatingClose(appIdOrOpts)
  }

  async hideFloating(
    appIdOrOpts: string | FloatingHideRequest,
  ): Promise<{ ok: boolean; visible?: boolean }> {
    return await this.floatingHide(appIdOrOpts)
  }

  async showFloating(opts: FloatingShowRequest): Promise<{ ok: boolean; visible?: boolean }> {
    return await this.floatingShow(opts)
  }

  async setFloatingPosition(opts: FloatingSetPositionRequest): Promise<{ ok: boolean }> {
    return await this.floatingSetPosition(opts)
  }

  async recognizeTextApple(params: HelperAppleOcrRequest): Promise<HelperAppleOcrResult> {
    const payload: Record<string, unknown> = {}
    if (typeof params.filePath === 'string' && params.filePath.trim()) {
      payload.filePath = params.filePath.trim()
    }
    if (typeof params.base64 === 'string' && params.base64.trim()) {
      payload.base64 = params.base64.trim()
    }
    if (typeof params.dataUrl === 'string' && params.dataUrl.trim()) {
      payload.dataUrl = params.dataUrl.trim()
    }
    if (Array.isArray(params.languages) && params.languages.length > 0) {
      payload.languages = params.languages.filter(
        (l): l is string => typeof l === 'string' && l.trim().length > 0,
      )
    }
    if (params.recognitionLevel === 'accurate' || params.recognitionLevel === 'fast') {
      payload.recognitionLevel = params.recognitionLevel
    }
    if (typeof params.usesLanguageCorrection === 'boolean') {
      payload.usesLanguageCorrection = params.usesLanguageCorrection
    }

    const { status, ok, data } = await this.requestHelperRaw<Record<string, unknown>>(
      'POST',
      '/helper/ocr/apple',
      payload,
    )
    if (!ok || data.ok === false) {
      return {
        ok: false,
        engine: 'apple-vision',
        text: '',
        fullText: '',
        lines: [],
        code:
          typeof data.code === 'string'
            ? data.code
            : status === 400
              ? 'INVALID_INPUT'
              : 'APPLE_OCR_FAILED',
        error:
          typeof data.error === 'string'
            ? data.error
            : `Apple Vision OCR failed (HTTP ${status}).`,
      }
    }
    const text = typeof data.text === 'string' ? data.text : typeof data.fullText === 'string' ? data.fullText : ''
    const rawLines = Array.isArray(data.lines) ? data.lines : []
    const lines: HelperAppleOcrLine[] = []
    for (const item of rawLines) {
      if (!item || typeof item !== 'object') continue
      const rec = item as Record<string, unknown>
      const lineText = typeof rec.text === 'string' ? rec.text : ''
      const confidence =
        typeof rec.confidence === 'number' && Number.isFinite(rec.confidence)
          ? rec.confidence
          : 1
      const rawBox =
        rec.box && typeof rec.box === 'object' ? (rec.box as Record<string, unknown>) : {}
      const box = {
        x: typeof rawBox.x === 'number' && Number.isFinite(rawBox.x) ? rawBox.x : 0,
        y: typeof rawBox.y === 'number' && Number.isFinite(rawBox.y) ? rawBox.y : 0,
        w: typeof rawBox.w === 'number' && Number.isFinite(rawBox.w) ? rawBox.w : 0,
        h: typeof rawBox.h === 'number' && Number.isFinite(rawBox.h) ? rawBox.h : 0,
      }
      lines.push({ text: lineText, confidence, box })
    }
    return {
      ok: true,
      engine: 'apple-vision',
      text,
      fullText: text,
      lines,
      ...(typeof data.durationMs === 'number' && Number.isFinite(data.durationMs)
        ? { durationMs: data.durationMs }
        : {}),
    }
  }

  async openPermissionSettings(
    permission: HelperPermissionKind,
  ): Promise<{ ok: boolean; permission: HelperPermissionKind }> {
    const res = await this.requestHelper<{ ok?: boolean; permission?: HelperPermissionKind }>(
      'POST',
      '/helper/permissions/open',
      { permission },
    )
    return {
      ok: Boolean(res.ok ?? true),
      permission: res.permission ?? permission,
    }
  }

  async captureScreen(
    mode: 'screen' | 'region',
    maxDimension = 1920,
  ): Promise<HelperCaptureScreenResult> {
    const { status, ok, data } = await this.requestHelperRaw<HelperCaptureScreenResult>(
      'POST',
      '/helper/capture/screen',
      { mode, maxDimension },
    )
    if (!ok) {
      return {
        ok: false,
        code: typeof data.code === 'string' ? data.code : status === 403 ? 'PERMISSION_DENIED' : 'CAPTURE_FAILED',
        permission:
          data.permission === 'screen-recording' ||
          data.permission === 'accessibility' ||
          data.permission === 'microphone'
            ? data.permission
            : status === 403
              ? 'screen-recording'
              : undefined,
        error:
          typeof data.error === 'string'
            ? data.error
            : `Screen capture failed (HTTP ${status}).`,
      }
    }
    const region = normalizeCaptureRegion(data.region)
    return {
      ...data,
      ok: Boolean(data.ok ?? true),
      ...(region ? { region } : {}),
    }
  }

  async readClipboard(): Promise<HelperClipboardReadResult> {
    const data = await this.requestHelper<Partial<HelperClipboardReadResult>>(
      'GET',
      '/helper/clipboard/read',
    )
    const kind =
      data.kind === 'image' ||
      data.kind === 'files' ||
      data.kind === 'text' ||
      data.kind === 'empty'
        ? data.kind
        : 'empty'
    return {
      ok: Boolean(data.ok ?? true),
      kind,
      ...(typeof data.text === 'string' ? { text: data.text } : {}),
      ...(typeof data.imageDataUrl === 'string' ? { imageDataUrl: data.imageDataUrl } : {}),
      ...(typeof data.imageMimeType === 'string' ? { imageMimeType: data.imageMimeType } : {}),
      ...(Array.isArray(data.files)
        ? { files: data.files.filter((f): f is string => typeof f === 'string') }
        : {}),
    }
  }

  async writeClipboard(text: string): Promise<{ ok: boolean }> {
    const res = await this.requestHelper<{ ok?: boolean }>('POST', '/helper/clipboard/write', {
      text: String(text ?? ''),
    })
    return { ok: Boolean(res.ok ?? true) }
  }

  async captureSelection(): Promise<HelperCaptureSelectionResult> {
    const { status, ok, data } = await this.requestHelperRaw<HelperCaptureSelectionResult>(
      'POST',
      '/helper/capture/selection',
      {},
    )
    if (!ok) {
      return {
        ok: false,
        code: typeof data.code === 'string' ? data.code : status === 403 ? 'PERMISSION_DENIED' : 'SELECTION_FAILED',
        permission:
          data.permission === 'accessibility' ||
          data.permission === 'screen-recording' ||
          data.permission === 'microphone'
            ? data.permission
            : status === 403
              ? 'accessibility'
              : undefined,
        error:
          typeof data.error === 'string'
            ? data.error
            : `Selection capture failed (HTTP ${status}).`,
      }
    }
    return {
      ...data,
      ok: Boolean(data.ok ?? true),
    }
  }

  dispose(): void {
    this.disposed = true
    if (!this.disposeController.signal.aborted) {
      this.disposeController.abort()
    }
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill('SIGTERM')
      } catch {
        // ignore
      }
      this.child = null
    }
  }
}
