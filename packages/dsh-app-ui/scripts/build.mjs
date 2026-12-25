/**
 * Build script for `@deepseek-ai/dsh-app-ui`:
 *   1. esbuild ESM bundle -> `dist/index.js` (external react/react-dom)
 *   2. esbuild standalone browser bundle -> `dist/browser.js` (bundles React+ReactDOM, exposes `window.DSHAppUI`)
 *   3. copy `src/styles.css` -> `dist/styles.css`
 *   4. `tsc -p tsconfig.build.json` -> `dist/index.d.ts`, `dist/browser.d.ts`, etc.
 */
import { build as esbuildBuild } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { copyFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(pkgRoot, 'dist')

function resolveTscBin() {
  const candidates = [
    join(pkgRoot, 'node_modules/.bin/tsc'),
    resolve(pkgRoot, '../../node_modules/.bin/tsc'),
  ]
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return 'tsc'
}

await rm(distDir, { recursive: true, force: true })
await mkdir(distDir, { recursive: true })

// 1. ESM library bundle
await esbuildBuild({
  entryPoints: [join(pkgRoot, 'src/index.ts')],
  outfile: join(distDir, 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
  banner: {
    js: '/* @deepseek-ai/dsh-app-ui — built from src/index.ts */',
  },
  logLevel: 'info',
})

// 2. Standalone browser bundle (for non-React vanilla HTML pages)
await esbuildBuild({
  entryPoints: [join(pkgRoot, 'src/browser.ts')],
  outfile: join(distDir, 'browser.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  banner: {
    js: '/* @deepseek-ai/dsh-app-ui standalone browser mount bundle (window.DSHAppUI) */',
  },
  logLevel: 'info',
})

// 3. Copy unified stylesheet
await copyFile(join(pkgRoot, 'src/styles.css'), join(distDir, 'styles.css'))

// 4. Emit TypeScript declarations (`dist/index.d.ts`, `dist/browser.d.ts`, etc.)
const tscBin = resolveTscBin()
execFileSync(tscBin, ['-p', join(pkgRoot, 'tsconfig.build.json')], {
  cwd: pkgRoot,
  stdio: 'inherit',
})

console.log('[dsh-app-ui] built dist/index.js, dist/index.d.ts, dist/browser.js, dist/browser.d.ts, dist/styles.css')
