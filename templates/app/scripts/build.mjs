/**
 * TypeScript build & typecheck script for this DSH App.
 * Compiles strict TypeScript under `src/*.ts` into `ui/dist/*.js` via esbuild.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_ROOT_ENV = process.env.DSH_APP_CENTER_PLUGIN_ROOT || ''
const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')

const ENTRIES = {
  main: 'src/main.ts',
  floating: 'src/floating.ts',
}

function candidateRoots() {
  const roots = [ROOT]
  if (PLUGIN_ROOT_ENV) roots.push(resolve(PLUGIN_ROOT_ENV))
  // Also support running directly inside plugin templates/
  roots.push(resolve(ROOT, '..', '..'))
  return roots
}

function resolvePackage(pkgName) {
  for (const base of candidateRoots()) {
    const pkgJson = join(base, 'package.json')
    if (!existsSync(pkgJson)) continue
    try {
      const req = createRequire(pkgJson)
      return req.resolve(pkgName)
    } catch {
      // try next root
    }
  }
  return null
}

function resolveTscBin() {
  for (const base of candidateRoots()) {
    const c = join(base, 'node_modules', '.bin', 'tsc')
    if (existsSync(c)) return c
  }
  return 'tsc'
}

function ensureLocalDepsIfMissing() {
  if (resolvePackage('esbuild')) return
  console.log('[app-build] esbuild not found in cache; installing devDependencies locally...')
  const install = spawnSync('npm', ['install', '--no-audit', '--no-fund'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (install.status !== 0) {
    throw new Error('Failed to install esbuild/typescript devDependencies.')
  }
}

if (runCheck) {
  const tscBin = resolveTscBin()
  const tc = spawnSync(tscBin, ['-p', join(ROOT, 'tsconfig.json'), '--noEmit'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (tc.status !== 0) {
    process.exit(tc.status ?? 1)
  }
  console.log('[app-build] TypeScript typecheck passed.')
  if (typecheckOnly) process.exit(0)
}

ensureLocalDepsIfMissing()
const esbuildPath = resolvePackage('esbuild')
if (!esbuildPath) {
  console.error('[app-build] Could not resolve esbuild.')
  process.exit(1)
}
const req = createRequire(import.meta.url)
const esbuild = req(esbuildPath)

const outDir = join(ROOT, 'ui', 'dist')
mkdirSync(outDir, { recursive: true })

for (const [name, relEntry] of Object.entries(ENTRIES)) {
  const entryAbs = join(ROOT, relEntry)
  if (!existsSync(entryAbs)) continue
  await esbuild.build({
    entryPoints: [entryAbs],
    outfile: join(outDir, `${name}.js`),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'safari16',
    sourcemap: 'inline',
  })
  console.log(`[app-build] Built ui/dist/${name}.js <- ${relEntry}`)
}
