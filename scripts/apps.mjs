#!/usr/bin/env node
/**
 * Unified monorepo manager for decoupled standalone NPM packages:
 *   - `packages/dsh-app-ui` (`dsh-app-center-ui`)
 *   - `packages/apps/dsh-app-*` (6 flagship DSH APP plugins)
 *
 * Usage:
 *   node scripts/apps.mjs list
 *   node scripts/apps.mjs build [--app=<id|pkg>]
 *   node scripts/apps.mjs check [--app=<id|pkg>]
 *   node scripts/apps.mjs test [--app=<id|pkg>]
 *   node scripts/apps.mjs sync-meta [--app=<id|pkg>]
 *   node scripts/apps.mjs pack-dry-run [--target=all|root|dsh-app-center-ui|dsh-app-<id>]
 */
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const APPS_DIR = join(ROOT, 'packages', 'apps')
const UI_DIR = join(ROOT, 'packages', 'dsh-app-ui')

const rawArgs = process.argv.slice(2)
const command = rawArgs.find((a) => !a.startsWith('-')) || 'check'

function getArgValue(name) {
  const prefix = `--${name}=`
  const direct = rawArgs.find((a) => a.startsWith(prefix))
  if (direct) return direct.slice(prefix.length).trim()
  const idx = rawArgs.indexOf(`--${name}`)
  if (idx >= 0 && rawArgs[idx + 1] && !rawArgs[idx + 1].startsWith('-')) {
    return rawArgs[idx + 1].trim()
  }
  return ''
}

function discoverApps() {
  if (!existsSync(APPS_DIR)) return []
  return readdirSync(APPS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.startsWith('dsh-app-'))
    .map((e) => {
      const packageName = e.name
      const appId = packageName.slice('dsh-app-'.length)
      const pkgDir = join(APPS_DIR, packageName)
      const appDir = join(pkgDir, 'app')
      const pkgJsonPath = join(pkgDir, 'package.json')
      const manifestPath = join(appDir, 'app.json')
      const pkg = existsSync(pkgJsonPath) ? JSON.parse(readFileSync(pkgJsonPath, 'utf8')) : null
      const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : null
      return { appId, packageName, pkgDir, appDir, pkgJsonPath, manifestPath, pkg, manifest }
    })
    .sort((a, b) => a.packageName.localeCompare(b.packageName))
}

function selectApps(apps, filterVal) {
  if (!filterVal || filterVal === 'all') return apps
  const matched = apps.filter(
    (a) => a.appId === filterVal || a.packageName === filterVal,
  )
  if (matched.length === 0) {
    console.error(`[apps] Unknown app "${filterVal}". Available: ${apps.map((a) => a.packageName).join(', ')}`)
    process.exit(1)
  }
  return matched
}

function runOrFail(cmd, args, cwd, label) {
  const res = spawnSync(cmd, args, { cwd, stdio: 'inherit' })
  if (res.status !== 0) {
    console.error(`[apps] FAILED (${label}): ${cmd} ${args.join(' ')} (exit ${res.status})`)
    process.exit(res.status ?? 1)
  }
}

function ensureUiReady() {
  const linkPath = join(ROOT, 'node_modules', 'dsh-app-center-ui')
  let needsLink = false
  try {
    lstatSync(linkPath)
  } catch {
    needsLink = true
  }
  if (needsLink && existsSync(join(UI_DIR, 'package.json'))) {
    mkdirSync(dirname(linkPath), { recursive: true })
    symlinkSync(relative(dirname(linkPath), UI_DIR), linkPath, 'dir')
  }
  const required = ['index.js', 'index.d.ts', 'browser.js', 'browser.d.ts', 'styles.css']
  if (!required.every((f) => existsSync(join(UI_DIR, 'dist', f)))) {
    console.log('[apps] Building dsh-app-center-ui first...')
    runOrFail(process.execPath, [join(UI_DIR, 'scripts', 'build.mjs')], UI_DIR, 'dsh-app-center-ui build')
  }
}

function validateAppMetadata(app, errors) {
  const rel = `packages/apps/${app.packageName}`
  if (!app.pkg) {
    errors.push(`Missing ${rel}/package.json`)
    return
  }
  if (!app.manifest) {
    errors.push(`Missing ${rel}/app/app.json`)
    return
  }
  if (app.pkg.name !== app.packageName) {
    errors.push(`${rel}/package.json name must be "${app.packageName}" (got "${app.pkg.name}")`)
  }
  if (app.manifest.packageName !== app.packageName) {
    errors.push(`${rel}/app/app.json packageName must be "${app.packageName}" (got "${app.manifest.packageName}")`)
  }
  if (app.manifest.id !== app.appId) {
    errors.push(`${rel}/app/app.json id must be "${app.appId}" (got "${app.manifest.id}")`)
  }
  if (app.pkg.version !== app.manifest.version) {
    errors.push(`${rel}/package.json version (${app.pkg.version}) !== app/app.json version (${app.manifest.version})`)
  }
  const dep = app.pkg.dependencies?.['dsh-app-center']
  if (typeof dep !== 'string' || /^(workspace:|file:|link:)/.test(dep)) {
    errors.push(`${rel}/package.json dependencies["dsh-app-center"] must be a published semver range (got "${dep}")`)
  }
  if (!Array.isArray(app.pkg.files) || !app.pkg.files.includes('app/ui/dist')) {
    errors.push(`${rel}/package.json files must explicitly include "app/ui/dist" so prebuilt bundles are packed despite root .gitignore`)
  }
  for (const reqFile of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json']) {
    if (!existsSync(join(app.pkgDir, reqFile))) {
      errors.push(`${rel} missing required file ${reqFile}`)
    }
  }
  const patchPath = join(app.pkgDir, 'cordis.patch.yml')
  if (existsSync(patchPath)) {
    const patchBody = readFileSync(patchPath, 'utf8').replace(/^\s*#.*$/gm, '')
    const ids = [...patchBody.matchAll(/^\s+- id:\s*([^\s#]+)\s*$/gm)].map((m) => m[1])
    const names = [...patchBody.matchAll(/^\s+name:\s*['"]?([^\s'"#]+)['"]?\s*$/gm)].map((m) => m[1])
    if (ids.length !== 1 || ids[0] !== `app-${app.appId}` || names.length !== 1 || names[0] !== app.packageName) {
      errors.push(
        `${rel}/cordis.patch.yml must declare ONLY its own single row (id: app-${app.appId}, name: ${app.packageName}) to avoid DSH bundle-in-use uninstall lockups`,
      )
    }
  }
  const indexSrc = existsSync(join(app.pkgDir, 'index.js')) ? readFileSync(join(app.pkgDir, 'index.js'), 'utf8') : ''
  if (!indexSrc.includes(`version: ${JSON.stringify(app.manifest.version)}`)) {
    errors.push(`${rel}/index.js version is out of sync with app/app.json (${app.manifest.version}); run: node scripts/apps.mjs sync-meta`)
  }
  const appIconRel = existsSync(join(app.appDir, 'icon.svg'))
    ? 'icon.svg'
    : (app.manifest.icon || 'icon.svg')
  const appIconPath = join(app.appDir, appIconRel)
  const pkgIconPath = join(app.pkgDir, 'icon.svg')
  if (existsSync(appIconPath) && existsSync(pkgIconPath)) {
    if (!readFileSync(appIconPath).equals(readFileSync(pkgIconPath))) {
      errors.push(`${rel}/icon.svg differs from ${rel}/app/${appIconRel}; run: node scripts/apps.mjs sync-meta`)
    }
  }
  for (const jsFile of ['index.js', 'client.js']) {
    const abs = join(app.pkgDir, jsFile)
    if (!existsSync(abs)) continue
    const res = spawnSync(process.execPath, ['--check', abs], { encoding: 'utf8' })
    if (res.status !== 0) {
      errors.push(`Syntax error in ${rel}/${jsFile}: ${(res.stderr || res.stdout || '').trim()}`)
    }
  }
}

function syncAppMeta(app) {
  if (!app.pkg || !app.manifest) {
    throw new Error(`Missing package.json or app/app.json for ${app.packageName}`)
  }
  let changed = false
  if (app.pkg.version !== app.manifest.version) {
    app.pkg.version = app.manifest.version
    writeFileSync(app.pkgJsonPath, JSON.stringify(app.pkg, null, 2) + '\n', 'utf8')
    changed = true
  }
  const expectedIndex = `import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: ${JSON.stringify(app.packageName)},
  appId: ${JSON.stringify(app.appId)},
  appDir: new URL('./app', import.meta.url),
  version: ${JSON.stringify(app.manifest.version)},
  name: ${JSON.stringify(app.manifest.name)},
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
`
  const indexPath = join(app.pkgDir, 'index.js')
  if (!existsSync(indexPath) || readFileSync(indexPath, 'utf8') !== expectedIndex) {
    writeFileSync(indexPath, expectedIndex, 'utf8')
    changed = true
  }
  const appIconPath = join(app.appDir, app.manifest.icon || 'icon.svg')
  const pkgIconPath = join(app.pkgDir, 'icon.svg')
  if (existsSync(appIconPath)) {
    const srcBuf = readFileSync(appIconPath)
    if (!existsSync(pkgIconPath) || !readFileSync(pkgIconPath).equals(srcBuf)) {
      writeFileSync(pkgIconPath, srcBuf)
      changed = true
    }
  }
  console.log(`[apps] sync-meta ${app.packageName}@${app.manifest.version}: ${changed ? 'updated' : 'in sync'}`)
}

function npmPackDryRun(pkgDir, label) {
  const res = spawnSync('npm', ['pack', '--dry-run', '--json'], {
    cwd: pkgDir,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  })
  if (res.status !== 0) {
    console.error(`[apps] npm pack --dry-run failed for ${label}:\n${res.stderr || res.stdout}`)
    process.exit(res.status ?? 1)
  }
  const parsed = JSON.parse(res.stdout)
  const info = Array.isArray(parsed) ? parsed[0] : parsed
  const files = (info.files || []).map((f) => f.path)
  return {
    name: info.name,
    version: info.version,
    size: info.size,
    unpackedSize: info.unpackedSize,
    entryCount: info.entryCount,
    files,
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`
}

const allApps = discoverApps()
const filter = getArgValue('app') || getArgValue('target')

if (command === 'list') {
  console.log('dsh-app-center-ui')
  for (const app of allApps) {
    console.log(`${app.packageName}@${app.pkg?.version ?? '?'} (${app.appId})`)
  }
  process.exit(0)
}

if (command === 'sync-meta') {
  const selected = selectApps(allApps, filter)
  for (const app of selected) syncAppMeta(app)
  process.exit(0)
}

if (command === 'build') {
  ensureUiReady()
  const selected = selectApps(allApps, filter)
  for (const app of selected) {
    console.log(`[apps] Building ${app.packageName}@${app.pkg?.version}...`)
    runOrFail(process.execPath, [join(app.appDir, 'scripts', 'build.mjs')], app.pkgDir, `${app.packageName} build`)
  }
  console.log(`[apps] Built ${selected.length} app package(s).`)
  process.exit(0)
}

if (command === 'check') {
  ensureUiReady()
  const selected = selectApps(allApps, filter)
  const errors = []
  for (const app of selected) {
    validateAppMetadata(app, errors)
    console.log(`[apps] Checking & building ${app.packageName}@${app.pkg?.version}...`)
    runOrFail(process.execPath, [join(app.appDir, 'scripts', 'build.mjs'), '--check'], app.pkgDir, `${app.packageName} check`)
  }
  if (errors.length > 0) {
    console.error(`[apps] Metadata check FAILED (${errors.length} issue(s)):`)
    for (const err of errors) console.error(` - ${err}`)
    process.exit(1)
  }
  console.log(`[apps] Check PASSED for all ${selected.length} app package(s).`)
  process.exit(0)
}

if (command === 'test') {
  ensureUiReady()
  const selected = selectApps(allApps, filter)
  for (const app of selected) {
    const testCmd = app.pkg?.scripts?.test
    if (!testCmd) {
      console.log(`[apps] Skipping ${app.packageName} (no test script)`)
      continue
    }
    console.log(`[apps] Testing ${app.packageName}...`)
    runOrFail('sh', ['-c', testCmd], app.pkgDir, `${app.packageName} test`)
  }
  console.log(`[apps] All tests PASSED for ${selected.length} app package(s).`)
  process.exit(0)
}

if (command === 'pack-dry-run') {
  ensureUiReady()
  const target = filter || 'all'
  const errors = []

  if (target === 'all' || target === 'root' || target === 'dsh-app-center') {
    const info = npmPackDryRun(ROOT, 'dsh-app-center')
    const hasSampleManifest = info.files.some((f) => /^packages\/apps\/dsh-app-[^/]+\/app\/app\.json$/.test(f))
    const leakedDist = info.files.filter((f) => /^packages\/apps\/.*\/ui\/dist\//.test(f))
    const leakedPkgJson = info.files.filter((f) => /^packages\/apps\/dsh-app-[^/]+\/package\.json$/.test(f))
    if (!hasSampleManifest) errors.push('dsh-app-center tarball missing source-only demo samples under packages/apps/dsh-app-*/app/')
    if (leakedDist.length > 0) errors.push(`dsh-app-center tarball must NOT include app ui/dist bundles (found ${leakedDist.length})`)
    if (leakedPkgJson.length > 0) errors.push(`dsh-app-center tarball must NOT include nested sub-app plugin package.json (found ${leakedPkgJson.length})`)
    console.log(
      `[pack] ${info.name}@${info.version}: ${info.entryCount} files, tarball ${formatBytes(info.size)}, unpacked ${formatBytes(info.unpackedSize)}`,
    )
  }

  if (target === 'all' || target === 'ui' || target === 'dsh-app-center-ui') {
    const info = npmPackDryRun(UI_DIR, 'dsh-app-center-ui')
    for (const reqFile of ['dist/index.js', 'dist/index.d.ts', 'dist/browser.js', 'dist/browser.d.ts', 'dist/styles.css']) {
      if (!info.files.includes(reqFile)) {
        errors.push(`dsh-app-center-ui tarball missing ${reqFile}`)
      }
    }
    console.log(
      `[pack] ${info.name}@${info.version}: ${info.entryCount} files, tarball ${formatBytes(info.size)}, unpacked ${formatBytes(info.unpackedSize)}`,
    )
  }

  const appsToPack =
    target === 'all'
      ? allApps
      : target === 'root' || target === 'dsh-app-center' || target === 'ui' || target === 'dsh-app-center-ui'
        ? []
        : selectApps(allApps, target)

  for (const app of appsToPack) {
    const info = npmPackDryRun(app.pkgDir, app.packageName)
    for (const reqFile of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json', 'app/app.json']) {
      if (!info.files.includes(reqFile)) {
        errors.push(`${app.packageName} tarball missing ${reqFile}`)
      }
    }
    const hasDistJs = info.files.some((f) => /^app\/ui\/dist\/.+\.js$/.test(f))
    if (!hasDistJs) {
      errors.push(`${app.packageName} tarball missing prebuilt app/ui/dist/*.js (check files/npmignore)`)
    }
    const leaked = info.files.filter((f) => /(^|\/)(node_modules|data|vault|library|\.git)\//.test(f))
    if (leaked.length > 0) {
      errors.push(`${app.packageName} tarball leaked runtime/dep files: ${leaked.slice(0, 5).join(', ')}`)
    }
    console.log(
      `[pack] ${info.name}@${info.version}: ${info.entryCount} files, tarball ${formatBytes(info.size)}, unpacked ${formatBytes(info.unpackedSize)}`,
    )
  }

  if (errors.length > 0) {
    console.error(`[apps] pack-dry-run FAILED (${errors.length} issue(s)):`)
    for (const err of errors) console.error(` - ${err}`)
    process.exit(1)
  }
  console.log('[apps] pack-dry-run PASSED: all tarballs verified cleanly.')
  process.exit(0)
}

console.error(`[apps] Unknown command "${command}". Expected: list | build | check | test | sync-meta | pack-dry-run`)
process.exit(1)
