/**
 * React + TypeScript build & typecheck script for 执行悬浮窗 (`live-island` v1.0.0).
 * Compiles BOTH bundles into `ui/dist/`:
 *   - `src/main.tsx`     -> `ui/dist/main.js` + `ui/dist/main.css`
 *   - `src/floating.tsx` -> `ui/dist/floating.js` + `ui/dist/floating.css`
 *
 * Resolves `esbuild`, `tsc`, `react`, `react-dom`, and `packages/dsh-app-ui` from
 * `ROOT`, `DSH_APP_CENTER_PLUGIN_ROOT`, or parent plugin root — ZERO `node_modules`
 * required inside `builtin-apps/live-island/`.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PKG_ROOT = resolve(ROOT, '..')
const MONOREPO_ROOT = resolve(ROOT, '..', '..', '..', '..')
const ENV_PLUGIN_ROOT = process.env.DSH_APP_CENTER_PLUGIN_ROOT
  ? resolve(process.env.DSH_APP_CENTER_PLUGIN_ROOT)
  : null
const SEARCH_ROOTS = Array.from(
  new Set([ROOT, PKG_ROOT, ENV_PLUGIN_ROOT, MONOREPO_ROOT, resolve(ROOT, '..', '..')].filter(Boolean)),
)

const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')
const forceBuild = args.has('--force')

function resolvePackage(pkgName) {
  for (const base of SEARCH_ROOTS) {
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

function resolveWorkspaceDir(relPath) {
  for (const base of SEARCH_ROOTS) {
    const candidate = join(base, relPath)
    if (existsSync(candidate)) return candidate
  }
  return null
}

function resolveTscBin() {
  for (const base of SEARCH_ROOTS) {
    const candidate = join(base, 'node_modules', '.bin', 'tsc')
    if (existsSync(candidate)) return candidate
  }
  return 'tsc'
}

const outDir = join(ROOT, 'ui', 'dist')
const mainOutJs = join(outDir, 'main.js')
const mainOutCss = join(outDir, 'main.css')
const floatOutJs = join(outDir, 'floating.js')
const floatOutCss = join(outDir, 'floating.css')

const esbuildPath = resolvePackage('esbuild')
const appUiPkgPath = resolvePackage('dsh-app-center-ui/package.json')
const appUiDir = resolveWorkspaceDir('packages/dsh-app-ui') || (appUiPkgPath ? dirname(appUiPkgPath) : null)

if (runCheck) {
  if (!appUiDir && !forceBuild && existsSync(mainOutJs) && existsSync(floatOutJs)) {
    console.log('[live-island] Workspace packages unavailable in isolated copy; skipping tsc check.')
  } else {
    const tscBin = resolveTscBin()
    const tc = spawnSync(tscBin, ['-p', join(ROOT, 'tsconfig.json'), '--noEmit'], {
      cwd: ROOT,
      stdio: 'inherit',
    })
    if (tc.status !== 0) {
      process.exit(tc.status ?? 1)
    }
    console.log('[live-island] TypeScript typecheck passed.')
  }
  if (typecheckOnly) process.exit(0)
}

if (!esbuildPath || !appUiDir) {
  if (!forceBuild && existsSync(mainOutJs) && existsSync(mainOutCss) && existsSync(floatOutJs) && existsSync(floatOutCss)) {
    console.log('[live-island] Using prebuilt ui/dist/{main,floating}.{js,css} (standalone app dir).')
    process.exit(0)
  }
  console.error('[live-island] Could not resolve esbuild or packages/dsh-app-ui.')
  process.exit(1)
}

const req = createRequire(import.meta.url)
const esbuild = req(esbuildPath)

const nodePaths = SEARCH_ROOTS.map((base) => join(base, 'node_modules')).filter((dir) => existsSync(dir))
mkdirSync(outDir, { recursive: true })

const resolvedReact = resolvePackage('react')
const resolvedReactJsx = resolvePackage('react/jsx-runtime')
const resolvedReactJsxDev = resolvePackage('react/jsx-dev-runtime')
const resolvedReactDom = resolvePackage('react-dom')
const resolvedReactDomClient = resolvePackage('react-dom/client')

const appUiEntry = existsSync(join(appUiDir, 'src', 'index.ts'))
  ? join(appUiDir, 'src', 'index.ts')
  : join(appUiDir, 'dist', 'index.js')
const appUiCss = existsSync(join(appUiDir, 'dist', 'styles.css'))
  ? join(appUiDir, 'dist', 'styles.css')
  : join(appUiDir, 'src', 'styles.css')

const workspaceResolvePlugin = {
  name: 'live-island-workspace-resolve',
  setup(build) {
    if (resolvedReact) build.onResolve({ filter: /^react$/ }, () => ({ path: resolvedReact }))
    if (resolvedReactJsx) build.onResolve({ filter: /^react\/jsx-runtime$/ }, () => ({ path: resolvedReactJsx }))
    if (resolvedReactJsxDev) build.onResolve({ filter: /^react\/jsx-dev-runtime$/ }, () => ({ path: resolvedReactJsxDev }))
    if (resolvedReactDom) build.onResolve({ filter: /^react-dom$/ }, () => ({ path: resolvedReactDom }))
    if (resolvedReactDomClient) build.onResolve({ filter: /^react-dom\/client$/ }, () => ({ path: resolvedReactDomClient }))
    build.onResolve({ filter: /^dsh-app-center-ui$/ }, () => ({ path: appUiEntry }))
    build.onResolve({ filter: /^dsh-app-center-ui\/styles\.css$/ }, () => ({ path: appUiCss }))
  },
}

const sharedOptions = {
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'safari16',
  jsx: 'automatic',
  nodePaths,
  plugins: [workspaceResolvePlugin],
  loader: {
    '.css': 'css',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  sourcemap: false,
  minify: false,
}

const appUiCssText = existsSync(appUiCss) ? readFileSync(appUiCss, 'utf8') : ''

async function buildBundle(entryRel, outJs, outCss, label) {
  await esbuild.build({
    ...sharedOptions,
    entryPoints: [join(ROOT, entryRel)],
    outfile: outJs,
  })
  // Ensure emitted CSS always exists and contains dsh-app-center-ui styles
  const emittedCss = existsSync(outCss) ? readFileSync(outCss, 'utf8') : ''
  if (!emittedCss.includes('--dui-bg-canvas') && appUiCssText) {
    const merged = [
      '/* dsh-app-center-ui/styles.css */',
      appUiCssText,
      emittedCss ? `/* ${label} bundled CSS */\n${emittedCss}` : '',
    ]
      .filter(Boolean)
      .join('\n\n')
    writeFileSync(outCss, merged + '\n', 'utf8')
  } else if (!existsSync(outCss)) {
    writeFileSync(outCss, appUiCssText + '\n', 'utf8')
  }
  const kb = (statSync(outJs).size / 1024).toFixed(1)
  console.log(`[live-island] Built ${label} (${kb} KiB) + css <- ${entryRel}`)
}

await buildBundle('src/main.tsx', mainOutJs, mainOutCss, 'ui/dist/main.js')
await buildBundle('src/floating.tsx', floatOutJs, floatOutCss, 'ui/dist/floating.js')
