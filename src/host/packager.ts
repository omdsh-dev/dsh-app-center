/**
 * macOS `.app` Bundle Packager, Launcher, and Uninstaller.
 *
 * Assembles a standalone signed macOS `.app` bundle inside `~/Applications`
 * (or a configured target directory for isolated testing):
 *   - Contents/MacOS/<ExecutableName> (copied from native/bin/dsh-app-shell)
 *   - Contents/Info.plist
 *   - Contents/Resources/AppIcon.icns (rasterized from icon.svg/.png via qlmanage/sips/iconutil)
 *   - Contents/Resources/app-runtime.json (0600)
 *   - Contents/Resources/sdk/dsh-app-sdk.js (+ synced into <appDir>/sdk/)
 *   - Ad-hoc code signature via `/usr/bin/codesign --force --deep --sign -`
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { basename, delimiter, extname, isAbsolute, join, relative, resolve } from 'node:path'
import { deflateSync } from 'node:zlib'
import type { AppManifestV2 } from '../shared/types.ts'

export interface PackageAppOptions {
  applicationsDir?: string
  dataDir?: string
  pluginRoot: string
  shellBinaryPath?: string
  skipCodesign?: boolean
}

export interface PackageAppResult {
  bundlePath: string
  executableName: string
  signed: boolean
  iconGenerated: boolean
}

export function sanitizeBundleName(name: string, fallbackId: string): string {
  const cleaned = (name || '')
    .replace(/[/\\:\0]/g, ' ')
    .replace(/^\.+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 64)
  return cleaned || fallbackId || 'DSHApp'
}

export function sanitizeExecutableName(appId: string): string {
  const cleaned = (appId || 'dsh-app')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/^-+|-+$/g, '')
  return cleaned || 'dsh-app'
}

export function getBundleIdentifier(appId: string): string {
  return `com.deepseek.dsh.app.${(appId || 'app').replace(/[^a-zA-Z0-9.-]/g, '-')}`
}

/**
 * Normalizes an SVG root tag to 1024x1024 full-bleed with a valid viewBox and
 * preserveAspectRatio="xMidYMid meet" so small SVGs (e.g. 36x36) scale cleanly
 * when rasterized by macOS QuickLook (`qlmanage -t -s 1024`).
 */
export function normalizeSvgForIcon(svgSource: string): string {
  const openTagMatch = /<svg\b([^>]*)>/i.exec(svgSource)
  if (!openTagMatch) return svgSource

  const fullTag = openTagMatch[0]
  let attrs = openTagMatch[1]

  const widthMatch = /\bwidth\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs)
  const heightMatch = /\bheight\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs)
  const hasViewBox = /\bviewBox\s*=\s*["'][^"']+["']/i.test(attrs)
  const hasPreserveAspect = /\bpreserveAspectRatio\s*=\s*["'][^"']+["']/i.test(attrs)

  if (!hasViewBox) {
    const vbW = widthMatch ? widthMatch[1] : '1024'
    const vbH = heightMatch ? heightMatch[1] : '1024'
    attrs = `${attrs} viewBox="0 0 ${vbW} ${vbH}"`
  }

  if (/\bwidth\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bwidth\s*=\s*["'][^"']*["']/i, 'width="1024"')
  } else {
    attrs = `${attrs} width="1024"`
  }

  if (/\bheight\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bheight\s*=\s*["'][^"']*["']/i, 'height="1024"')
  } else {
    attrs = `${attrs} height="1024"`
  }

  if (hasPreserveAspect) {
    attrs = attrs.replace(
      /\bpreserveAspectRatio\s*=\s*["'][^"']*["']/i,
      'preserveAspectRatio="xMidYMid meet"',
    )
  } else {
    attrs = `${attrs} preserveAspectRatio="xMidYMid meet"`
  }

  const normalizedTag = `<svg${attrs}>`
  return svgSource.slice(0, openTagMatch.index) + normalizedTag + svgSource.slice(openTagMatch.index + fullTag.length)
}

export function getBundlePath(
  appName: string,
  appId: string,
  applicationsDir?: string,
): string {
  const targetDir = resolve(
    applicationsDir ??
      process.env.DSH_APP_CENTER_APPLICATIONS_DIR ??
      join(homedir(), 'Applications'),
  )
  const safeName = sanitizeBundleName(appName, appId)
  return join(targetDir, `${safeName}.app`)
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function buildInfoPlist(params: {
  manifest: AppManifestV2
  executableName: string
}): string {
  const { manifest, executableName } = params
  const bundleId = `com.deepseek.dsh.app.${manifest.id.replace(/[^a-zA-Z0-9.-]/g, '-')}`
  const isAgentTrayOnly =
    manifest.runtime?.window?.showOnLaunch === false &&
    manifest.runtime?.tray?.enabled === true

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
    '  <key>CFBundleDevelopmentRegion</key>',
    '  <string>zh_CN</string>',
    '  <key>CFBundleDisplayName</key>',
    `  <string>${escapeXml(manifest.name)}</string>`,
    '  <key>CFBundleExecutable</key>',
    `  <string>${escapeXml(executableName)}</string>`,
    '  <key>CFBundleIconFile</key>',
    '  <string>AppIcon</string>',
    '  <key>CFBundleIdentifier</key>',
    `  <string>${escapeXml(bundleId)}</string>`,
    '  <key>CFBundleInfoDictionaryVersion</key>',
    '  <string>6.0</string>',
    '  <key>CFBundleName</key>',
    `  <string>${escapeXml(manifest.name)}</string>`,
    '  <key>CFBundlePackageType</key>',
    '  <string>APPL</string>',
    '  <key>CFBundleShortVersionString</key>',
    `  <string>${escapeXml(manifest.version || '0.1.0')}</string>`,
    '  <key>CFBundleVersion</key>',
    `  <string>${escapeXml(manifest.version || '0.1.0')}</string>`,
    '  <key>LSMinimumSystemVersion</key>',
    '  <string>13.0</string>',
    '  <key>NSHighResolutionCapable</key>',
    '  <true/>',
    '  <key>NSUserNotificationAlertStyle</key>',
    '  <string>alert</string>',
    '  <key>DSHAppId</key>',
    `  <string>${escapeXml(manifest.id)}</string>`,
  ]
  if (isAgentTrayOnly) {
    lines.push('  <key>LSUIElement</key>', '  <true/>')
  }
  lines.push('</dict>', '</plist>', '')
  return lines.join('\n')
}

/* ---------------- Pure-JS Fallback PNG Generator (zero deps) ---------------- */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n += 1) {
    let c = n
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buf: Buffer): number {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.alloc(4)
  lenBuf.writeUInt32BE(data.length, 0)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf])
}

/** Generates a clean rounded-square blue-indigo gradient RGBA PNG as icon fallback. */
function generateFallbackIconPng(size = 512): Buffer {
  const stride = size * 4 + 1
  const raw = Buffer.alloc(stride * size)
  const margin = Math.floor(size * 0.09)
  const inner = size - margin * 2
  const radius = Math.floor(inner * 0.22)
  const cx = size / 2
  const cy = size / 2

  for (let y = 0; y < size; y += 1) {
    const rowOff = y * stride
    raw[rowOff] = 0 // filter type None
    for (let x = 0; x < size; x += 1) {
      const px = rowOff + 1 + x * 4
      const lx = x - margin
      const ly = y - margin
      let inside = lx >= 0 && ly >= 0 && lx < inner && ly < inner
      if (inside) {
        const dx = lx < radius ? radius - lx : lx >= inner - radius ? lx - (inner - radius - 1) : 0
        const dy = ly < radius ? radius - ly : ly >= inner - radius ? ly - (inner - radius - 1) : 0
        if (dx > 0 && dy > 0 && dx * dx + dy * dy > radius * radius) {
          inside = false
        }
      }
      if (!inside) {
        raw[px] = 0
        raw[px + 1] = 0
        raw[px + 2] = 0
        raw[px + 3] = 0
        continue
      }

      // Soft blue-to-indigo gradient + crisp white center spark diamond
      const t = (lx + ly) / (inner * 2)
      let r = Math.round(92 + (75 - 92) * t)
      let g = Math.round(183 + (99 - 183) * t)
      let b = Math.round(255 + (222 - 255) * t)

      const nx = Math.abs(x - cx) / (size * 0.22)
      const ny = Math.abs(y - cy) / (size * 0.22)
      if (Math.pow(nx, 0.7) + Math.pow(ny, 0.7) <= 1.0) {
        r = 250
        g = 252
        b = 255
      }
      raw[px] = r
      raw[px + 1] = g
      raw[px + 2] = b
      raw[px + 3] = 255
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  const idat = deflateSync(raw, { level: 6 })
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

function computeIconCacheKey(iconSourcePath: string | null): string {
  const hash = createHash('sha256')
  hash.update('icns-cache-v1:')
  if (iconSourcePath && existsSync(iconSourcePath)) {
    const ext = extname(iconSourcePath).toLowerCase()
    hash.update(ext + ':')
    if (ext === '.svg') {
      hash.update(normalizeSvgForIcon(readFileSync(iconSourcePath, 'utf8')))
    } else {
      hash.update(readFileSync(iconSourcePath))
    }
  } else {
    hash.update('fallback-v1')
  }
  return hash.digest('hex')
}

function generateIcns(
  iconSourcePath: string | null,
  destIcnsPath: string,
  iconCacheDir?: string,
): boolean {
  let cacheFilePath: string | null = null
  if (iconCacheDir) {
    try {
      const cacheKey = computeIconCacheKey(iconSourcePath)
      cacheFilePath = join(iconCacheDir, `${cacheKey}.icns`)
      if (existsSync(cacheFilePath) && statSync(cacheFilePath).size > 0) {
        copyFileSync(cacheFilePath, destIcnsPath)
        return true
      }
    } catch {
      cacheFilePath = null
    }
  }

  const workDir = mkdtempSync(join(tmpdir(), 'dsh-app-icon-'))
  try {
    let basePngPath: string | null = null
    if (iconSourcePath && existsSync(iconSourcePath)) {
      const ext = extname(iconSourcePath).toLowerCase()
      if (ext === '.icns') {
        copyFileSync(iconSourcePath, destIcnsPath)
        return true
      }
      if (ext === '.png') {
        basePngPath = iconSourcePath
      } else if (ext === '.svg') {
        const normalizedSvgPath = join(workDir, 'normalized-icon.svg')
        const rawSvg = readFileSync(iconSourcePath, 'utf8')
        writeFileSync(normalizedSvgPath, normalizeSvgForIcon(rawSvg), 'utf8')
        const ql = spawnSync(
          '/usr/bin/qlmanage',
          ['-t', '-s', '1024', '-o', workDir, normalizedSvgPath],
          { encoding: 'utf8', timeout: 8_000 },
        )
        if (ql.status === 0) {
          const expected = join(workDir, `${basename(normalizedSvgPath)}.png`)
          if (existsSync(expected)) {
            basePngPath = expected
          } else {
            const firstPng = readdirSync(workDir).find((f) => f.endsWith('.png'))
            if (firstPng) basePngPath = join(workDir, firstPng)
          }
        }
      }
    }

    if (!basePngPath || !existsSync(basePngPath)) {
      basePngPath = join(workDir, 'fallback.png')
      writeFileSync(basePngPath, generateFallbackIconPng(512))
    }

    const iconsetDir = join(workDir, 'AppIcon.iconset')
    mkdirSync(iconsetDir, { recursive: true })

    const sizes: Array<[number, string]> = [
      [16, 'icon_16x16.png'],
      [32, 'icon_16x16@2x.png'],
      [32, 'icon_32x32.png'],
      [64, 'icon_32x32@2x.png'],
      [128, 'icon_128x128.png'],
      [256, 'icon_128x128@2x.png'],
      [256, 'icon_256x256.png'],
      [512, 'icon_256x256@2x.png'],
      [512, 'icon_512x512.png'],
      [1024, 'icon_512x512@2x.png'],
    ]

    for (const [px, filename] of sizes) {
      const res = spawnSync(
        '/usr/bin/sips',
        ['-z', String(px), String(px), basePngPath, '--out', join(iconsetDir, filename)],
        { encoding: 'utf8', timeout: 10_000 },
      )
      if (res.status !== 0) {
        return false
      }
    }

    const iconutil = spawnSync(
      '/usr/bin/iconutil',
      ['-c', 'icns', iconsetDir, '-o', destIcnsPath],
      { encoding: 'utf8', timeout: 15_000 },
    )
    const ok = iconutil.status === 0 && existsSync(destIcnsPath)
    if (ok && cacheFilePath) {
      try {
        mkdirSync(iconCacheDir!, { recursive: true })
        copyFileSync(destIcnsPath, cacheFilePath)
      } catch {
        // cache write is best-effort
      }
    }
    return ok
  } finally {
    rmSync(workDir, { recursive: true, force: true })
  }
}

export const SDK_SYNC_FILES = [
  'dsh-app-sdk.js',
  'dsh-app-sdk.mjs',
  'dsh-app-sdk.d.ts',
  'dsh-ui.css',
  'dsh-ui.js',
  'dsh-quick-edit.js',
] as const

export function syncSdkFiles(pluginRoot: string, destDirs: readonly string[]): string[] {
  const synced: string[] = []
  for (const sdkFile of SDK_SYNC_FILES) {
    const sdkSrc = join(pluginRoot, 'sdk', sdkFile)
    if (!existsSync(sdkSrc)) continue
    for (const destDir of destDirs) {
      mkdirSync(destDir, { recursive: true })
      copyFileSync(sdkSrc, join(destDir, sdkFile))
    }
    synced.push(sdkFile)
  }
  return synced
}

function getMaxMtimeMs(dirOrFile: string): number {
  if (!existsSync(dirOrFile)) return 0
  let st
  try {
    st = statSync(dirOrFile)
  } catch {
    return 0
  }
  if (!st.isDirectory()) return st.mtimeMs
  let maxMs = st.mtimeMs
  for (const entry of readdirSync(dirOrFile, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue
    const child = join(dirOrFile, entry.name)
    const childMs = getMaxMtimeMs(child)
    if (childMs > maxMs) maxMs = childMs
  }
  return maxMs
}

function getMinDistJsMtimeMs(distDir: string): number {
  if (!existsSync(distDir)) return 0
  const jsFiles = readdirSync(distDir).filter((f) => f.endsWith('.js'))
  if (jsFiles.length === 0) return 0
  let minMs = Infinity
  for (const f of jsFiles) {
    try {
      const m = statSync(join(distDir, f)).mtimeMs
      if (m < minMs) minMs = m
    } catch {
      return 0
    }
  }
  return Number.isFinite(minMs) ? minMs : 0
}

/**
 * If an app uses the standard TypeScript build script (`scripts/build.mjs`),
 * automatically compile `src/*.ts` -> `ui/dist/*.js` before packaging or UI reload.
 * Skips redundant builds when `ui/dist/*.js` already exists and is newer than all inputs.
 * Passes `DSH_APP_CENTER_PLUGIN_ROOT` and `NODE_PATH` so copied apps outside the repo
 * can always resolve `esbuild` / `typescript` from the plugin root.
 */
export function runAppBuildIfPresent(
  appDir: string,
  options?: { force?: boolean; pluginRoot?: string },
): { ran: boolean; skipped?: boolean } {
  const buildScript = join(appDir, 'scripts', 'build.mjs')
  if (!existsSync(buildScript)) return { ran: false }

  if (!options?.force) {
    const distDir = join(appDir, 'ui', 'dist')
    const minDistMs = getMinDistJsMtimeMs(distDir)
    if (minDistMs > 0) {
      const newestInputMs = Math.max(
        getMaxMtimeMs(join(appDir, 'src')),
        getMaxMtimeMs(buildScript),
        getMaxMtimeMs(join(appDir, 'tsconfig.json')),
      )
      if (newestInputMs > 0 && minDistMs >= newestInputMs) {
        return { ran: false, skipped: true }
      }
    }
  }

  const env: NodeJS.ProcessEnv = { ...process.env }
  const resolvedPluginRoot = options?.pluginRoot
    ? resolve(options.pluginRoot)
    : process.env.DSH_APP_CENTER_PLUGIN_ROOT
  if (resolvedPluginRoot) {
    env.DSH_APP_CENTER_PLUGIN_ROOT = resolvedPluginRoot
    const pluginNodeModules = join(resolvedPluginRoot, 'node_modules')
    if (existsSync(pluginNodeModules)) {
      env.NODE_PATH = env.NODE_PATH
        ? `${pluginNodeModules}${delimiter}${env.NODE_PATH}`
        : pluginNodeModules
    }
  }

  const res = spawnSync(process.execPath, [buildScript], {
    cwd: appDir,
    env,
    encoding: 'utf8',
    timeout: 60_000,
  })
  if (res.status !== 0) {
    throw new Error(
      `App TypeScript build failed (${buildScript}): ${(res.stderr || res.stdout || 'unknown error').trim()}`,
    )
  }
  return { ran: true }
}

export function packageApp(
  appDir: string,
  manifest: AppManifestV2,
  appToken: string,
  options: PackageAppOptions,
): PackageAppResult {
  const applicationsDir = resolve(
    options.applicationsDir ??
      process.env.DSH_APP_CENTER_APPLICATIONS_DIR ??
      join(homedir(), 'Applications'),
  )
  mkdirSync(applicationsDir, { recursive: true })

  const bundlePath = getBundlePath(manifest.name, manifest.id, applicationsDir)
  const executableName = sanitizeExecutableName(manifest.id)

  // Resolve source executable
  let sourceExecutable: string
  if (manifest.runtime?.type === 'custom' && manifest.runtime.executable) {
    const customPath = isAbsolute(manifest.runtime.executable)
      ? manifest.runtime.executable
      : resolve(appDir, manifest.runtime.executable)
    if (!existsSync(customPath)) {
      throw new Error(`Custom app executable not found: ${customPath}`)
    }
    sourceExecutable = customPath
  } else {
    sourceExecutable = resolve(
      options.shellBinaryPath ??
        join(options.pluginRoot, 'native', 'bin', 'dsh-app-shell'),
    )
    if (!existsSync(sourceExecutable)) {
      throw new Error(
        `Native shell binary not found at ${sourceExecutable}. Build it via native/build.sh first.`,
      )
    }
  }

  // Recreate bundle cleanly so stale resources/signatures never linger
  if (existsSync(bundlePath)) {
    rmSync(bundlePath, { recursive: true, force: true })
  }
  const contentsDir = join(bundlePath, 'Contents')
  const macosDir = join(contentsDir, 'MacOS')
  const resourcesDir = join(contentsDir, 'Resources')
  mkdirSync(macosDir, { recursive: true })
  mkdirSync(resourcesDir, { recursive: true })

  // 1. Copy executable & mark +x
  const destExecutable = join(macosDir, executableName)
  copyFileSync(sourceExecutable, destExecutable)
  chmodSync(destExecutable, 0o755)

  // 2. Write Info.plist
  writeFileSync(
    join(contentsDir, 'Info.plist'),
    buildInfoPlist({ manifest, executableName }),
    'utf8',
  )

  // 3. Write app-runtime.json (0600)
  const runtimeJsonPath = join(resourcesDir, 'app-runtime.json')
  writeFileSync(
    runtimeJsonPath,
    JSON.stringify(
      {
        appId: manifest.id,
        appDir: resolve(appDir),
        appToken,
      },
      null,
      2,
    ) + '\n',
    { encoding: 'utf8', mode: 0o600 },
  )
  chmodSync(runtimeJsonPath, 0o600)

  // 4. Sync SDK, type definitions, built-in UI Web Components & Quick-Edit into <appDir>/sdk/ and Contents/Resources/sdk/
  syncSdkFiles(options.pluginRoot, [join(appDir, 'sdk'), join(resourcesDir, 'sdk')])

  // 5. Generate AppIcon.icns (with SHA-256 content cache under <dataDir>/.icon-cache)
  const iconCandidate = manifest.icon ? resolve(appDir, manifest.icon) : null
  const iconCacheDir = join(
    resolve(
      options.dataDir ??
        process.env.DSH_APP_CENTER_DIR ??
        join(homedir(), '.dsh', 'app-center'),
    ),
    '.icon-cache',
  )
  const iconGenerated = generateIcns(iconCandidate, join(resourcesDir, 'AppIcon.icns'), iconCacheDir)

  // 6. Ad-hoc codesign
  let signed = false
  if (!options.skipCodesign && process.platform === 'darwin') {
    const signRes = spawnSync(
      '/usr/bin/codesign',
      ['--force', '--deep', '--sign', '-', bundlePath],
      { encoding: 'utf8', timeout: 30_000 },
    )
    if (signRes.status !== 0) {
      throw new Error(
        `codesign failed for ${bundlePath}: ${signRes.stderr || signRes.stdout || 'unknown error'}`,
      )
    }
    signed = true
  }

  return {
    bundlePath,
    executableName,
    signed,
    iconGenerated,
  }
}

export function launchBundle(bundlePath: string): { bundlePath: string; launched: boolean } {
  if (!existsSync(bundlePath)) {
    throw new Error(`App bundle not found at ${bundlePath}. Package it first.`)
  }
  const res = spawnSync('/usr/bin/open', ['-a', bundlePath], {
    encoding: 'utf8',
    timeout: 15_000,
  })
  if (res.status !== 0) {
    throw new Error(
      `Failed to launch ${bundlePath}: ${res.stderr || res.stdout || 'unknown error'}`,
    )
  }
  return { bundlePath, launched: true }
}

/**
 * Finds running PIDs strictly matching `<bundlePath>/Contents/MacOS/<executableName>`.
 * Never matches DSH Desktop or arbitrary processes.
 */
export function findRunningAppPids(appId: string, bundlePath: string): number[] {
  if (process.platform !== 'darwin') return []
  const executableName = sanitizeExecutableName(appId)
  const exactExecPath = join(resolve(bundlePath), 'Contents', 'MacOS', executableName)
  const res = spawnSync('/usr/bin/pgrep', ['-f', exactExecPath], {
    encoding: 'utf8',
    timeout: 3_000,
  })
  if (res.status !== 0 || !res.stdout) return []
  const pids: number[] = []
  for (const line of res.stdout.split(/\r?\n/)) {
    const pid = Number(line.trim())
    if (Number.isInteger(pid) && pid > 1 && pid !== process.pid) {
      pids.push(pid)
    }
  }
  return pids
}

/**
 * Gracefully quits a running packaged App Center `.app` instance before repacking/relaunching.
 */
export function quitRunningApp(
  appId: string,
  bundlePath: string,
): { quitAttempted: boolean; signaledPids: number[] } {
  if (process.platform !== 'darwin') {
    return { quitAttempted: false, signaledPids: [] }
  }
  const bundleId = getBundleIdentifier(appId)
  // Best-effort AppleScript quit by bundle id (3s timeout)
  spawnSync(
    '/usr/bin/osascript',
    ['-e', `tell application id "${bundleId}" to quit`],
    { encoding: 'utf8', timeout: 3_000 },
  )

  const remaining = findRunningAppPids(appId, bundlePath)
  const signaledPids: number[] = []
  for (const pid of remaining) {
    try {
      process.kill(pid, 'SIGTERM')
      signaledPids.push(pid)
    } catch {
      // process already exited
    }
  }
  return { quitAttempted: true, signaledPids }
}

/**
 * Sends SIGUSR1 to running instance(s) of a packaged app so `dsh-app-shell`
 * live-reloads its WKWebView(s) without restarting the app.
 */
export function reloadRunningAppUi(
  appId: string,
  bundlePath: string,
): { signaled: number; pids: number[] } {
  const pids = findRunningAppPids(appId, bundlePath)
  const signaledPids: number[] = []
  for (const pid of pids) {
    try {
      process.kill(pid, 'SIGUSR1')
      signaledPids.push(pid)
    } catch {
      // process exited concurrently
    }
  }
  return { signaled: signaledPids.length, pids: signaledPids }
}

export function uninstallBundle(bundlePath: string, applicationsDir: string): boolean {
  const absBundle = resolve(bundlePath)
  const absAppsDir = resolve(applicationsDir)
  const rel = relative(absAppsDir, absBundle)
  if (
    !absBundle.endsWith('.app') ||
    !rel ||
    rel.startsWith('..') ||
    isAbsolute(rel)
  ) {
    throw new Error(`Refusing to uninstall bundle outside applicationsDir: ${bundlePath}`)
  }
  if (!existsSync(absBundle)) return false
  rmSync(absBundle, { recursive: true, force: true })
  return true
}
