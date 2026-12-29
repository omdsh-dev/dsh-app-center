/**
 * React + TypeScript build & typecheck script for 实战演练 (`rehearsal-coach` v1.0.0).
 * Compiles TWO self-contained browser bundles via esbuild:
 *   - `src/main.tsx`     -> `ui/dist/main.js` + `ui/dist/main.css`
 *   - `src/floating.tsx` -> `ui/dist/floating.js` + `ui/dist/floating.css`
 *
 * Includes `dsh-app-center-ui` + `@changfenhuang/dsh-genui/embed` with standalone
 * primitive-adapter redirect & browser shims for optional GenUI devDeps.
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

if (runCheck) {
  const tscBin = resolveTscBin()
  const tc = spawnSync(tscBin, ['-p', join(ROOT, 'tsconfig.json'), '--noEmit'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (tc.status !== 0) {
    process.exit(tc.status ?? 1)
  }
  console.log('[rehearsal-coach] TypeScript typecheck passed.')
  if (typecheckOnly) process.exit(0)
}

const outDir = join(ROOT, 'ui', 'dist')
const mainOutFile = join(outDir, 'main.js')
const mainCssFile = join(outDir, 'main.css')
const floatingOutFile = join(outDir, 'floating.js')
const floatingCssFile = join(outDir, 'floating.css')

const esbuildPath = resolvePackage('esbuild')
const appUiPkgPath = resolvePackage('dsh-app-center-ui/package.json')
const appUiDir = resolveWorkspaceDir('packages/dsh-app-ui') || (appUiPkgPath ? dirname(appUiPkgPath) : null)
const appUiEntry = appUiDir
  ? (existsSync(join(appUiDir, 'src', 'index.ts')) ? join(appUiDir, 'src', 'index.ts') : join(appUiDir, 'dist', 'index.js'))
  : null
const genuiPkgPath = resolvePackage('@changfenhuang/dsh-genui/package.json')
const genuiDir = genuiPkgPath ? dirname(genuiPkgPath) : resolveWorkspaceDir('node_modules/@changfenhuang/dsh-genui')

if (!esbuildPath || !appUiDir || !genuiDir) {
  if (
    !forceBuild &&
    existsSync(mainOutFile) &&
    existsSync(mainCssFile) &&
    existsSync(floatingOutFile) &&
    existsSync(floatingCssFile)
  ) {
    console.log('[rehearsal-coach] Using prebuilt ui/dist/{main,floating}.{js,css} (standalone app dir).')
    process.exit(0)
  }
  console.error('[rehearsal-coach] Could not resolve esbuild, packages/dsh-app-ui, or @changfenhuang/dsh-genui.')
  process.exit(1)
}

const req = createRequire(import.meta.url)
const esbuild = req(esbuildPath)

const nodePaths = [
  ...SEARCH_ROOTS.map((base) => join(base, 'node_modules')),
  join(genuiDir, 'node_modules'),
].filter((dir) => existsSync(dir))

mkdirSync(outDir, { recursive: true })

// Ensure React resolves to a single copy across app + dsh-app-center-ui + dsh-genui
const reactPath = resolvePackage('react')
const reactDomPath = resolvePackage('react-dom')
const reactRoot = reactPath ? dirname(reactPath) : null
const reactDomRoot = reactDomPath ? dirname(reactDomPath) : null

const genuiPrimitiveAdapter = join(genuiDir, 'src', 'client', 'primitive-adapter.ts')
const genuiStandaloneAdapter = join(genuiDir, 'src', 'client', 'standalone', 'primitive-adapter.tsx')

const FLOATING_UI_SHIM = `
import React from 'react';
export function useFloating(opts = {}) {
  const domReference = React.useRef(null);
  const floating = React.useRef(null);
  const refs = React.useMemo(() => ({
    reference: domReference,
    domReference,
    floating,
    setReference(el) { domReference.current = el; },
    setFloating(el) { floating.current = el; },
  }), []);
  return {
    refs,
    floatingStyles: { position: 'fixed', zIndex: 9999 },
    context: { open: !!opts.open, onOpenChange: opts.onOpenChange, refs },
    x: 0,
    y: 0,
    strategy: 'fixed',
    placement: opts.placement || 'top',
    isPositioned: true,
    update() {},
  };
}
export function useClick(context) {
  return {
    reference: {
      onClick() { context?.onOpenChange?.(!context?.open); },
    },
  };
}
export function useHover(context) {
  return {
    reference: {
      onMouseEnter() { context?.onOpenChange?.(true); },
      onMouseLeave() { context?.onOpenChange?.(false); },
    },
  };
}
export function useFocus(context) {
  return {
    reference: {
      onFocus() { context?.onOpenChange?.(true); },
      onBlur() { context?.onOpenChange?.(false); },
    },
  };
}
export function useDismiss() { return {}; }
export function useRole() { return {}; }
export function useInteractions(list = []) {
  return {
    getReferenceProps(userProps = {}) {
      const merged = { ...userProps };
      for (const item of list) {
        if (item?.reference) Object.assign(merged, item.reference);
      }
      return merged;
    },
    getFloatingProps(userProps = {}) {
      const merged = { ...userProps };
      for (const item of list) {
        if (item?.floating) Object.assign(merged, item.floating);
      }
      return merged;
    },
  };
}
export function FloatingPortal({ children }) { return React.createElement(React.Fragment, null, children); }
export function FloatingFocusManager({ children }) { return React.createElement(React.Fragment, null, children); }
export function autoUpdate() { return () => {}; }
export function offset() { return { name: 'offset' }; }
export function flip() { return { name: 'flip' }; }
export function shift() { return { name: 'shift' }; }
export function size() { return { name: 'size' }; }
export function safePolygon() { return () => {}; }
`

const TWITTER_CONFIGS_SHIM = `
export default {
  defaults: {
    version: 3,
    maxWeightedTweetLength: 280,
    scale: 100,
    defaultWeight: 200,
    transformedURLLength: 23,
    emojiParsingEnabled: true,
    ranges: [{ start: 0, end: 4351, weight: 100 }],
  },
};
`

const TWITTER_URLS_SHIM = `
export default function extractUrlsWithIndices(text) {
  if (typeof text !== 'string' || !text) return [];
  const results = [];
  const re = /https?:\\/\\/[^\\s<>"'()]+/giu;
  let m;
  while ((m = re.exec(text)) !== null) {
    results.push({ url: m[0], indices: [m.index, m.index + m[0].length] });
  }
  return results;
}
`

const TWITTER_PARSE_SHIM = `
export default function parseTweet(text, options = {}) {
  const s = typeof text === 'string' ? text.normalize('NFC') : '';
  const limit = options.maxWeightedTweetLength || 280;
  let weightedLength = 0;
  for (const ch of s) {
    weightedLength += ch.codePointAt(0) > 0x10ff ? 2 : 1;
  }
  const permillage = Math.floor((weightedLength / limit) * 1000);
  const valid = s.length > 0 && weightedLength <= limit;
  return {
    weightedLength,
    permillage,
    valid,
    displayRangeStart: 0,
    displayRangeEnd: Math.max(0, s.length - 1),
    validRangeStart: 0,
    validRangeEnd: Math.max(0, s.length - 1),
  };
}
`

const appUiStylesPath = existsSync(join(appUiDir, 'dist', 'styles.css'))
  ? join(appUiDir, 'dist', 'styles.css')
  : join(appUiDir, 'src', 'styles.css')

const genuiEmbedCompatPlugin = {
  name: 'rehearsal-coach-genui-embed-compat',
  setup(build) {
    build.onResolve({ filter: /^dsh-app-center-ui$/ }, () => ({ path: appUiEntry }))
    build.onResolve({ filter: /^dsh-app-center-ui\/styles\.css$/ }, () => ({ path: appUiStylesPath }))
    build.onResolve({ filter: /primitive-adapter(\.ts)?$/ }, (rargs) => {
      if (!rargs.importer) return null
      const candidate = resolve(dirname(rargs.importer), rargs.path)
      const normalized = candidate.endsWith('.ts') ? candidate : `${candidate}.ts`
      if (normalized === genuiPrimitiveAdapter && existsSync(genuiStandaloneAdapter)) {
        return { path: genuiStandaloneAdapter }
      }
      return null
    })
    build.onResolve({ filter: /^@floating-ui\/react$/ }, () => ({
      path: '@floating-ui/react',
      namespace: 'genui-shim',
    }))
    build.onResolve({ filter: /^twitter-text\/dist\// }, (rargs) => ({
      path: rargs.path,
      namespace: 'genui-shim',
    }))
    build.onLoad({ filter: /.*/, namespace: 'genui-shim' }, (largs) => {
      if (largs.path === '@floating-ui/react') {
        return { contents: FLOATING_UI_SHIM, loader: 'js' }
      }
      if (largs.path.endsWith('configs.js')) {
        return { contents: TWITTER_CONFIGS_SHIM, loader: 'js' }
      }
      if (largs.path.endsWith('extractUrlsWithIndices.js')) {
        return { contents: TWITTER_URLS_SHIM, loader: 'js' }
      }
      if (largs.path.endsWith('parseTweet.js')) {
        return { contents: TWITTER_PARSE_SHIM, loader: 'js' }
      }
      return { contents: 'export default {};', loader: 'js' }
    })
  },
}

const sharedEsbuildOpts = {
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'safari16',
  jsx: 'automatic',
  nodePaths,
  plugins: [genuiEmbedCompatPlugin],
  loader: {
    '.module.css': 'local-css',
    '.css': 'css',
  },
  alias: {
    '@changfenhuang/dsh-genui/embed': join(genuiDir, 'src', 'client', 'embed.ts'),
    ...(reactRoot ? { react: reactRoot } : {}),
    ...(reactDomRoot ? { 'react-dom': reactDomRoot } : {}),
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  sourcemap: false,
  minify: false,
}

const appUiCss = join(appUiDir, 'dist', 'styles.css')
const appUiCssFallback = join(appUiDir, 'src', 'styles.css')
const appUiCssText = existsSync(appUiCss)
  ? readFileSync(appUiCss, 'utf8')
  : existsSync(appUiCssFallback)
    ? readFileSync(appUiCssFallback, 'utf8')
    : ''

function finalizeCss(cssPath) {
  const cssParts = []
  if (appUiCssText) {
    cssParts.push('/* dsh-app-center-ui/styles.css */\n' + appUiCssText)
  }
  if (existsSync(cssPath)) {
    const existing = readFileSync(cssPath, 'utf8')
    if (existing.trim()) {
      cssParts.push('/* bundled component & GenUI CSS */\n' + existing)
    }
  }
  writeFileSync(cssPath, cssParts.join('\n\n') + '\n', 'utf8')
}

// 1. Main workspace bundle
await esbuild.build({
  ...sharedEsbuildOpts,
  entryPoints: [join(ROOT, 'src', 'main.tsx')],
  outfile: mainOutFile,
})
finalizeCss(mainCssFile)
const mainKb = (statSync(mainOutFile).size / 1024).toFixed(1)
console.log(`[rehearsal-coach] Built ui/dist/main.js (${mainKb} KiB) + ui/dist/main.css <- src/main.tsx`)

// 2. Floating teleprompter & live coach pill bundle
await esbuild.build({
  ...sharedEsbuildOpts,
  entryPoints: [join(ROOT, 'src', 'floating.tsx')],
  outfile: floatingOutFile,
})
finalizeCss(floatingCssFile)
const floatKb = (statSync(floatingOutFile).size / 1024).toFixed(1)
console.log(`[rehearsal-coach] Built ui/dist/floating.js (${floatKb} KiB) + ui/dist/floating.css <- src/floating.tsx`)
