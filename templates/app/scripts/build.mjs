/**
 * Universal Zero-Wait React + TSX + `dsh-app-center-ui` + TypeScript builder.
 *
 * - Automatically detects BOTH `.tsx` and `.ts` entries:
 *     * `src/main.tsx` (preferred) or `src/main.ts` -> `ui/dist/main.js` (+ `ui/dist/main.css`)
 *     * `src/floating.tsx` (preferred) or `src/floating.ts` -> `ui/dist/floating.js` (+ `ui/dist/floating.css`)
 * - Zero-wait dependency resolution priority:
 *     1. App local `node_modules/`
 *     2. `dsh-app-center` plugin root (`DSH_APP_CENTER_PLUGIN_ROOT` / embedded fallback) & `packages/dsh-app-ui`
 *     3. Shared App Center dependency cache (`~/.dsh/app-center/deps/`)
 *     4. Ancestor `node_modules/` (e.g. DSH Desktop runtime `react` / `react-dom`)
 * - Installs ONLY genuinely missing packages once into the shared cache on demand.
 */
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const EMBEDDED_PLUGIN_ROOT = '__DSH_APP_CENTER_PLUGIN_ROOT_FALLBACK__'
const PLUGIN_ROOT_ENV = process.env.DSH_APP_CENTER_PLUGIN_ROOT || ''
const SHARED_DEPS_DIR = resolve(
  process.env.DSH_APP_CENTER_DEPS_DIR ||
    join(process.env.DSH_APP_CENTER_DIR || join(homedir(), '.dsh', 'app-center'), 'deps'),
)

const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')

function resolvePluginRoot() {
  const candidates = [
    PLUGIN_ROOT_ENV ? resolve(PLUGIN_ROOT_ENV) : null,
    EMBEDDED_PLUGIN_ROOT && !EMBEDDED_PLUGIN_ROOT.startsWith('__DSH_APP_CENTER_')
      ? resolve(EMBEDDED_PLUGIN_ROOT)
      : null,
    resolve(ROOT, '..', '..'),
    resolve(ROOT, '..', '..', '..'),
  ].filter(Boolean)

  for (const dir of candidates) {
    if (existsSync(join(dir, 'package.json'))) {
      try {
        const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
        if (pkg?.name === 'dsh-app-center') return dir
      } catch {
        // ignore invalid package.json
      }
    }
  }
  return candidates[0] || null
}

const PLUGIN_ROOT = resolvePluginRoot()

function collectAncestorRoots(startDir) {
  const out = []
  let cur = resolve(startDir)
  for (let i = 0; i < 6; i += 1) {
    out.push(cur)
    const parent = dirname(cur)
    if (parent === cur) break
    cur = parent
  }
  return out
}

function getCandidateRoots() {
  const roots = [ROOT]
  if (PLUGIN_ROOT) {
    roots.push(PLUGIN_ROOT)
    const monorepoAppUi = join(PLUGIN_ROOT, 'packages', 'dsh-app-ui')
    if (existsSync(monorepoAppUi)) roots.push(monorepoAppUi)
  }
  roots.push(SHARED_DEPS_DIR)
  if (PLUGIN_ROOT) {
    for (const anc of collectAncestorRoots(dirname(PLUGIN_ROOT))) {
      roots.push(anc)
    }
  }
  return Array.from(new Set(roots.filter(Boolean)))
}

function resolvePackage(specifier) {
  for (const base of getCandidateRoots()) {
    const pkgJson = join(base, 'package.json')
    if (existsSync(pkgJson)) {
      try {
        return createRequire(pkgJson).resolve(specifier)
      } catch {
        // try direct node_modules lookup below
      }
    }
    const directDir = join(base, 'node_modules', specifier)
    if (existsSync(directDir)) {
      try {
        return createRequire(join(base, 'noop.js')).resolve(specifier)
      } catch {
        // continue
      }
    }
  }
  return null
}

function resolveAppUiDir() {
  if (PLUGIN_ROOT) {
    const monorepoDir = join(PLUGIN_ROOT, 'packages', 'dsh-app-ui')
    if (existsSync(join(monorepoDir, 'package.json'))) return monorepoDir
  }
  const pkgPath = resolvePackage('dsh-app-center-ui/package.json')
  return pkgPath ? dirname(pkgPath) : null
}

function resolveTscCommand() {
  for (const base of getCandidateRoots()) {
    const c = join(base, 'node_modules', '.bin', 'tsc')
    if (existsSync(c)) return { cmd: c, argsPrefix: [] }
  }
  const tsPkg = resolvePackage('typescript/package.json')
  if (tsPkg) {
    const tscJs = join(dirname(tsPkg), 'bin', 'tsc')
    if (existsSync(tscJs)) return { cmd: process.execPath, argsPrefix: [tscJs] }
  }
  return null
}

function collectSourceFiles(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) collectSourceFiles(full, out)
    else if (/\.(?:ts|tsx|mts|cts)$/.test(entry.name)) out.push(full)
  }
  return out
}

function detectSourceRequirements() {
  const files = collectSourceFiles(join(ROOT, 'src'))
  const imported = new Set()
  let hasTsx = false
  const importRe = /(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"./][^'"]*)['"]/g
  for (const file of files) {
    if (file.endsWith('.tsx')) hasTsx = true
    const text = readFileSync(file, 'utf8')
    let m
    while ((m = importRe.exec(text)) !== null) {
      const spec = m[1]
      if (spec.startsWith('node:')) continue
      const pkg = spec.startsWith('@')
        ? spec.split('/').slice(0, 2).join('/')
        : spec.split('/')[0]
      imported.add(pkg)
    }
  }
  return { imported, hasTsx }
}

function resolveTypeFile(pkgName, relFile) {
  const pkgParts = pkgName.split('/')
  for (const base of getCandidateRoots()) {
    const direct = join(base, 'node_modules', ...pkgParts, relFile)
    if (existsSync(direct)) return direct
  }
  const pkgJsonPath = resolvePackage(`${pkgName}/package.json`)
  if (pkgJsonPath) {
    const candidate = join(dirname(pkgJsonPath), relFile)
    if (existsSync(candidate)) return candidate
  }
  return null
}

function ensureMissingDepsInstalled(needTypecheck) {
  const { imported, hasTsx } = detectSourceRequirements()
  const needsReact =
    hasTsx || imported.has('react') || imported.has('react-dom') || imported.has('dsh-app-center-ui')
  const missing = []

  if (!resolvePackage('esbuild')) missing.push('esbuild@^0.25.0')
  if (needTypecheck && !resolveTscCommand()) {
    missing.push('typescript@^5.8.0')
  }
  if (imported.has('dsh-app-center-ui') && !resolveAppUiDir()) {
    missing.push('dsh-app-center-ui@latest')
  }
  if (needsReact && !resolvePackage('react')) {
    missing.push('react@^19.0.0')
  }
  if (needsReact && !resolvePackage('react-dom')) {
    missing.push('react-dom@^19.0.0')
  }
  if ((imported.has('lucide-react') || imported.has('dsh-app-center-ui')) && !resolvePackage('lucide-react')) {
    missing.push('lucide-react@latest')
  }
  if (needTypecheck && needsReact) {
    if (!resolveTypeFile('@types/react', 'index.d.ts')) missing.push('@types/react@^19.0.0')
    if (!resolveTypeFile('@types/react-dom', 'index.d.ts')) missing.push('@types/react-dom@^19.0.0')
  }

  if (missing.length === 0) return

  let installDir = SHARED_DEPS_DIR
  try {
    mkdirSync(installDir, { recursive: true })
    const cachePkg = join(installDir, 'package.json')
    if (!existsSync(cachePkg)) {
      writeFileSync(
        cachePkg,
        JSON.stringify({ name: 'dsh-app-center-shared-deps', private: true, type: 'module' }, null, 2) + '\n',
        'utf8',
      )
    }
  } catch {
    installDir = ROOT
  }

  console.log(`[app-build] Installing missing shared dependencies (${missing.join(', ')}) into ${installDir}...`)
  const res = spawnSync('npm', ['install', '--no-audit', '--no-fund', '--save', ...missing], {
    cwd: installDir,
    stdio: 'inherit',
  })
  if (res.status !== 0) {
    throw new Error(`Failed to install dependencies: ${missing.join(', ')}`)
  }
}

function buildResolvedTsconfigPaths() {
  const paths = {}
  const appUiDir = resolveAppUiDir()
  if (appUiDir) {
    const dts = existsSync(join(appUiDir, 'dist', 'index.d.ts'))
      ? join(appUiDir, 'dist', 'index.d.ts')
      : join(appUiDir, 'src', 'index.ts')
    if (existsSync(dts)) paths['dsh-app-center-ui'] = [dts]
  }
  const typeTargets = [
    ['react', '@types/react', 'index.d.ts'],
    ['react/jsx-runtime', '@types/react', 'jsx-runtime.d.ts'],
    ['react/jsx-dev-runtime', '@types/react', 'jsx-dev-runtime.d.ts'],
    ['react-dom', '@types/react-dom', 'index.d.ts'],
    ['react-dom/client', '@types/react-dom', 'client.d.ts'],
  ]
  for (const [alias, pkgName, relFile] of typeTargets) {
    const resolved = resolveTypeFile(pkgName, relFile)
    if (resolved) paths[alias] = [resolved]
  }
  const lucideDts = resolveTypeFile('lucide-react', join('dist', 'lucide-react.d.ts'))
  if (lucideDts) paths['lucide-react'] = [lucideDts]
  return paths
}

function runTypecheck() {
  const tsc = resolveTscCommand() ?? { cmd: 'tsc', argsPrefix: [] }
  const resolvedPaths = buildResolvedTsconfigPaths()
  const tempConfigPath = join(ROOT, `.tsconfig.dsh-check.${process.pid}.${Date.now()}.json`)
  const useTemp = Object.keys(resolvedPaths).length > 0

  try {
    let configPath = join(ROOT, 'tsconfig.json')
    if (useTemp) {
      writeFileSync(
        tempConfigPath,
        JSON.stringify(
          {
            extends: './tsconfig.json',
            compilerOptions: {
              baseUrl: '.',
              paths: resolvedPaths,
            },
          },
          null,
          2,
        ) + '\n',
        'utf8',
      )
      configPath = tempConfigPath
    }
    const tc = spawnSync(tsc.cmd, [...tsc.argsPrefix, '-p', configPath, '--noEmit'], {
      cwd: ROOT,
      stdio: 'inherit',
    })
    if (tc.status !== 0) {
      process.exit(tc.status ?? 1)
    }
    console.log('[app-build] TypeScript typecheck passed.')
  } finally {
    if (useTemp) {
      rmSync(tempConfigPath, { force: true })
    }
  }
}

function pickEntry(baseName) {
  for (const ext of ['.tsx', '.ts']) {
    const rel = `src/${baseName}${ext}`
    if (existsSync(join(ROOT, rel))) return { rel, abs: join(ROOT, rel) }
  }
  return null
}

ensureMissingDepsInstalled(runCheck)

if (runCheck) {
  runTypecheck()
  if (typecheckOnly) process.exit(0)
}

const esbuildPath = resolvePackage('esbuild')
if (!esbuildPath) {
  console.error('[app-build] Could not resolve esbuild.')
  process.exit(1)
}
const esbuild = createRequire(import.meta.url)(esbuildPath)

const appUiDir = resolveAppUiDir()
const appUiEntry = appUiDir
  ? existsSync(join(appUiDir, 'dist', 'index.js'))
    ? join(appUiDir, 'dist', 'index.js')
    : join(appUiDir, 'src', 'index.ts')
  : null
const appUiCss = appUiDir
  ? existsSync(join(appUiDir, 'dist', 'styles.css'))
    ? join(appUiDir, 'dist', 'styles.css')
    : join(appUiDir, 'src', 'styles.css')
  : null

const resolvedAliases = {
  react: resolvePackage('react'),
  'react/jsx-runtime': resolvePackage('react/jsx-runtime'),
  'react/jsx-dev-runtime': resolvePackage('react/jsx-dev-runtime'),
  'react-dom': resolvePackage('react-dom'),
  'react-dom/client': resolvePackage('react-dom/client'),
  'lucide-react': resolvePackage('lucide-react'),
}

const dshWorkspacePlugin = {
  name: 'dsh-app-center-workspace',
  setup(build) {
    for (const [spec, target] of Object.entries(resolvedAliases)) {
      if (!target) continue
      const escaped = spec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      build.onResolve({ filter: new RegExp(`^${escaped}$`) }, () => ({ path: target }))
    }
    if (appUiEntry) {
      build.onResolve({ filter: /^dsh-app-center-ui$/ }, () => ({ path: appUiEntry }))
    }
    if (appUiCss && existsSync(appUiCss)) {
      build.onResolve({ filter: /^dsh-app-center-ui\/styles\.css$/ }, () => ({ path: appUiCss }))
    }
  },
}

const nodePaths = Array.from(
  new Set(
    getCandidateRoots()
      .map((base) => join(base, 'node_modules'))
      .filter((p) => existsSync(p)),
  ),
)

const outDir = join(ROOT, 'ui', 'dist')
mkdirSync(outDir, { recursive: true })

for (const name of ['main', 'floating']) {
  const entry = pickEntry(name)
  if (!entry) continue
  const outfile = join(outDir, `${name}.js`)
  const cssFile = join(outDir, `${name}.css`)
  await esbuild.build({
    entryPoints: [entry.abs],
    outfile,
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'safari16',
    jsx: 'automatic',
    sourcemap: false,
    nodePaths,
    plugins: [dshWorkspacePlugin],
    define: {
      'process.env.NODE_ENV': '"production"',
    },
  })
  if (!existsSync(cssFile)) {
    writeFileSync(cssFile, '/* no bundled css */\n', 'utf8')
  }
  console.log(`[app-build] Built ui/dist/${name}.js <- ${entry.rel}`)
}
