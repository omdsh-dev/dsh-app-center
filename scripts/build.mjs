/**
 * Build script for dsh-app-center (Host ESM bundle -> index.js, Client ModuleLoader bundle -> client.js).
 */
import { build as esbuildBuild } from 'esbuild'
import { existsSync } from 'node:fs'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_ID = 'dsh-app-center'

const args = new Set(process.argv.slice(2))
const buildHostOnly = args.has('--host') && !args.has('--client')
const buildClientOnly = args.has('--client') && !args.has('--host')

async function buildHost() {
  const entry = join(root, 'src/host/index.ts')
  if (!existsSync(entry)) {
    console.log('[build] skipping host: src/host/index.ts not found yet')
    return
  }
  await esbuildBuild({
    entryPoints: [entry],
    outfile: join(root, 'index.js'),
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node22',
    banner: {
      js: '/* Built from src/host/index.ts by scripts/build.mjs — do not edit directly. */',
    },
    external: [
      '@deepseek-ai/*',
      'dsh-better-ptc',
      'dsh-better-ask-user',
    ],
    logLevel: 'info',
  })
  console.log('[build] built index.js')
}

async function buildClient() {
  const entry = join(root, 'src/client/index.ts')
  if (!existsSync(entry)) {
    console.log('[build] skipping client: src/client/index.ts not found yet')
    return
  }
  const tmpCjs = join(root, '.client.tmp.cjs')
  try {
    await esbuildBuild({
      entryPoints: [entry],
      outfile: tmpCjs,
      bundle: true,
      format: 'cjs',
      platform: 'browser',
      target: 'es2022',
      jsx: 'automatic',
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@deepseek-ai/*',
      ],
      logLevel: 'info',
    })
    const cjs = await readFile(tmpCjs, 'utf8')
    const wrapped = [
      '/* Built from src/client/index.ts by scripts/build.mjs — do not edit directly. */',
      'window.__ModuleLoader__.load({',
      `  id: ${JSON.stringify(PLUGIN_ID)},`,
      '  factory(require) {',
      '    var module = { exports: {} };',
      '    var exports = module.exports;',
      cjs,
      '    return module.exports;',
      '  }',
      '});',
      '',
    ].join('\n')
    await writeFile(join(root, 'client.js'), wrapped, 'utf8')
    console.log('[build] built client.js')
  } finally {
    await rm(tmpCjs, { force: true })
  }
}

async function buildBuildPanel() {
  const entry = join(root, 'src/client/build-panel-entry.tsx')
  if (!existsSync(entry)) {
    console.log('[build] skipping build-panel: src/client/build-panel-entry.tsx not found')
    return
  }
  await esbuildBuild({
    entryPoints: [entry],
    outfile: join(root, 'build-panel.js'),
    bundle: true,
    minify: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    logLevel: 'info',
  })
  console.log('[build] built build-panel.js')
}

if (!buildClientOnly) {
  await buildHost()
}
if (!buildHostOnly) {
  await buildClient()
  await buildBuildPanel()
}
