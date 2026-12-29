/**
 * TypeScript + React build & typecheck script for 随记 (knowledge-studio v2.1.0).
 * Compiles TWO bundles:
 *   - `src/main.tsx`     -> `ui/dist/main.js` (+ `ui/dist/main.css`)
 *   - `src/floating.tsx` -> `ui/dist/floating.js` (+ `ui/dist/floating.css`)
 *
 * Resolves esbuild, tsc, React, `packages/dsh-app-ui`, and `@changfenhuang/dsh-genui/embed`
 * (with deterministic `.module.css` scoping & lightweight fallbacks for optional devDeps)
 * from local or parent plugin root. Gracefully reuses prebuilt `ui/dist/*` when packaged
 * from an isolated copy outside the monorepo.
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PKG_ROOT = resolve(ROOT, '..')
const MONOREPO_ROOT = resolve(ROOT, '..', '..', '..', '..')
const ENV_PLUGIN_ROOT = process.env.DSH_APP_CENTER_PLUGIN_ROOT
  ? resolve(process.env.DSH_APP_CENTER_PLUGIN_ROOT)
  : null
const CANDIDATE_ROOTS = Array.from(
  new Set([
    ROOT,
    PKG_ROOT,
    ...(ENV_PLUGIN_ROOT
      ? [
          ENV_PLUGIN_ROOT,
          join(ENV_PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-knowledge-studio'),
          join(ENV_PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-knowledge-studio', 'app'),
        ]
      : []),
    MONOREPO_ROOT,
    resolve(ROOT, '..', '..'),
    resolve(ROOT, '..', '..', '..'),
  ]),
)

const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')

function findPluginRoot() {
  for (const base of CANDIDATE_ROOTS) {
    if (existsSync(join(base, 'packages', 'dsh-app-ui', 'src', 'index.ts'))) {
      return base
    }
  }
  return null
}

function resolvePackage(pkgName) {
  for (const base of CANDIDATE_ROOTS) {
    const pkgJson = join(base, 'package.json')
    if (!existsSync(pkgJson)) continue
    try {
      const req = createRequire(pkgJson)
      return req.resolve(pkgName)
    } catch {
      // try next candidate root
    }
  }
  return null
}

function resolveTscBin() {
  for (const base of CANDIDATE_ROOTS) {
    const bin = join(base, 'node_modules', '.bin', 'tsc')
    if (existsSync(bin)) return bin
  }
  return 'tsc'
}

const outDir = join(ROOT, 'ui', 'dist')
const mainOutFile = join(outDir, 'main.js')
const floatingOutFile = join(outDir, 'floating.js')

const pluginRoot = findPluginRoot()
const appUiPkgPath = resolvePackage('dsh-app-center-ui/package.json')
const appUiDir = pluginRoot
  ? join(pluginRoot, 'packages', 'dsh-app-ui')
  : appUiPkgPath
    ? dirname(appUiPkgPath)
    : null
if (pluginRoot) {
  const pkgAppRoot = join(pluginRoot, 'packages', 'apps', 'dsh-app-knowledge-studio')
  if (!CANDIDATE_ROOTS.includes(pkgAppRoot)) {
    CANDIDATE_ROOTS.push(pkgAppRoot)
  }
}
const esbuildPath = resolvePackage('esbuild')
const genuiPkgPath = resolvePackage('@changfenhuang/dsh-genui/package.json')
const genuiRoot = genuiPkgPath ? dirname(genuiPkgPath) : null
const hasTiptap = Boolean(resolvePackage('@tiptap/react'))
const hasLucide = Boolean(resolvePackage('lucide-react'))

if (runCheck) {
  if ((!appUiDir || !genuiRoot || !hasTiptap || !hasLucide) && !args.has('--force-rebuild') && existsSync(mainOutFile) && existsSync(floatingOutFile)) {
    console.log('[knowledge-studio] Workspace/TipTap/lucide-react packages unavailable in isolated copy; skipping tsc check.')
  } else {
    const tscBin = resolveTscBin()
    const tc = spawnSync(tscBin, ['-p', join(ROOT, 'tsconfig.json'), '--noEmit'], {
      cwd: ROOT,
      stdio: 'inherit',
    })
    if (tc.status !== 0) {
      process.exit(tc.status ?? 1)
    }
    console.log('[knowledge-studio] TypeScript typecheck passed.')
  }
  if (typecheckOnly) process.exit(0)
}

if (!esbuildPath || !appUiDir || !genuiRoot || !hasTiptap || !hasLucide) {
  if (!args.has('--force-rebuild') && existsSync(mainOutFile) && existsSync(floatingOutFile)) {
    console.log('[knowledge-studio] esbuild/workspace/tiptap/lucide-react packages not found; reusing prebuilt ui/dist/{main,floating}.js')
    process.exit(0)
  }
  console.error('[knowledge-studio] Could not resolve esbuild, dsh-app-center-ui, @changfenhuang/dsh-genui, @tiptap/react, or lucide-react.')
  process.exit(1)
}

const req = createRequire(import.meta.url)
const esbuild = req(esbuildPath)

mkdirSync(outDir, { recursive: true })

const appUiEntry = existsSync(join(appUiDir, 'src', 'index.ts'))
  ? join(appUiDir, 'src', 'index.ts')
  : join(appUiDir, 'dist', 'index.js')
const appUiCss = existsSync(join(appUiDir, 'dist', 'styles.css'))
  ? join(appUiDir, 'dist', 'styles.css')
  : join(appUiDir, 'src', 'styles.css')
const genuiEmbedEntry = join(genuiRoot, 'src', 'client', 'embed.ts')

/**
 * Deterministic zero-dependency CSS Modules scoping plugin for `@changfenhuang/dsh-genui/*.module.css`.
 */
function transformCssModule(filePath, rawCss) {
  const hash = createHash('sha256').update(basename(filePath)).digest('hex').slice(0, 6)
  const classMap = Object.create(null)

  const stripGlobal = (sel) => sel.replace(/:global\(([^)]+)\)/g, '$1')

  let out = ''
  let i = 0
  const n = rawCss.length
  const blockStack = []

  const scopeSelectorChunk = (chunk) => {
    const globals = []
    const protectedChunk = chunk.replace(/:global\(([^)]+)\)/g, (_m, inner) => {
      const idx = globals.length
      globals.push(inner)
      return `__GENUI_GLOBAL_${idx}__`
    })
    const scoped = protectedChunk.replace(/\.([A-Za-z_][A-Za-z0-9_-]*)/g, (_full, name) => {
      const mapped = `g_${hash}_${name}`
      classMap[name] = mapped
      return `.${mapped}`
    })
    return scoped.replace(/__GENUI_GLOBAL_(\d+)__/g, (_m, idx) => globals[Number(idx)] ?? '')
  }

  let buf = ''
  while (i < n) {
    const ch = rawCss[i]
    if (ch === '/' && rawCss[i + 1] === '*') {
      const end = rawCss.indexOf('*/', i + 2)
      const slice = end >= 0 ? rawCss.slice(i, end + 2) : rawCss.slice(i)
      buf += slice
      i += slice.length
      continue
    }
    if (ch === '"' || ch === "'") {
      const quote = ch
      let j = i + 1
      while (j < n) {
        if (rawCss[j] === '\\') { j += 2; continue }
        if (rawCss[j] === quote) { j += 1; break }
        j += 1
      }
      buf += rawCss.slice(i, j)
      i = j
      continue
    }

    const top = blockStack[blockStack.length - 1]
    if (ch === '{') {
      const trimmed = buf.trim()
      if (top === 'rule' || top === 'raw') {
        out += buf + '{'
        blockStack.push('raw')
      } else if (/^@(?:media|supports|layer|container|document)\b/i.test(trimmed)) {
        out += stripGlobal(buf) + '{'
        blockStack.push('at-nested')
      } else if (/^@/.test(trimmed)) {
        out += buf + '{'
        blockStack.push('raw')
      } else {
        out += scopeSelectorChunk(buf) + '{'
        blockStack.push('rule')
      }
      buf = ''
      i += 1
      continue
    }

    if (ch === '}') {
      out += buf + '}'
      buf = ''
      blockStack.pop()
      i += 1
      continue
    }

    if (ch === ';' && (!top || top === 'at-nested')) {
      out += buf + ';'
      buf = ''
      i += 1
      continue
    }

    buf += ch
    i += 1
  }
  out += buf
  return { css: out, classMap }
}

/**
 * Lightweight zero-dependency fallback shims for dev-only packages imported by
 * `@changfenhuang/dsh-genui/src/client` (`@floating-ui/react` and `twitter-text/dist/*`)
 * when not installed in `node_modules`.
 */
const FLOATING_UI_SHIM = `
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function offset() { return {}; }
export function flip() { return {}; }
export function shift() { return {}; }
export function size() { return {}; }
export function safePolygon() { return () => {}; }
export function autoUpdate() { return () => {}; }

export function useFloating(opts = {}) {
  const domReference = useRef(null);
  const floating = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const open = Boolean(opts.open);

  const updatePos = useCallback(() => {
    const refEl = domReference.current;
    if (!refEl || typeof window === 'undefined') return;
    const r = refEl.getBoundingClientRect();
    const top = Math.min(window.innerHeight - 120, Math.max(12, r.bottom + 8));
    const left = Math.min(window.innerWidth - 260, Math.max(12, r.left));
    setPos({ top, left });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePos();
    window.addEventListener('scroll', updatePos, true);
    window.addEventListener('resize', updatePos);
    return () => {
      window.removeEventListener('scroll', updatePos, true);
      window.removeEventListener('resize', updatePos);
    };
  }, [open, updatePos]);

  const setReference = useCallback((el) => { domReference.current = el; }, []);
  const setFloating = useCallback((el) => { floating.current = el; }, []);

  return {
    refs: { reference: domReference, domReference, floating, setReference, setFloating },
    floatingStyles: { position: 'fixed', top: pos.top, left: pos.left, zIndex: 9999 },
    context: { open, onOpenChange: opts.onOpenChange || (() => {}), refs: { domReference, floating } },
    placement: opts.placement || 'bottom',
    isPositioned: true,
    update: updatePos,
  };
}

export function useClick(context, opts = {}) {
  if (opts.enabled === false) return {};
  return {
    reference: {
      onClick: () => context?.onOpenChange?.(!context.open),
    },
  };
}

export function useHover(context, opts = {}) {
  if (opts.enabled === false) return {};
  return {
    reference: {
      onMouseEnter: () => context?.onOpenChange?.(true),
      onMouseLeave: () => context?.onOpenChange?.(false),
    },
  };
}

export function useFocus(context, opts = {}) {
  if (opts.enabled === false) return {};
  return {
    reference: {
      onFocus: () => context?.onOpenChange?.(true),
      onBlur: () => context?.onOpenChange?.(false),
    },
  };
}

export function useDismiss(context) {
  useEffect(() => {
    if (!context?.open) return;
    const onKey = (e) => { if (e.key === 'Escape') context.onOpenChange?.(false); };
    const onDown = (e) => {
      const refEl = context.refs?.domReference?.current;
      const flEl = context.refs?.floating?.current;
      if (refEl?.contains(e.target) || flEl?.contains(e.target)) return;
      context.onOpenChange?.(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [context?.open]);
  return {};
}

export function useRole(_context, opts = {}) {
  return { floating: { role: opts.role || 'dialog' } };
}

export function useInteractions(list = []) {
  const merge = (slot, userProps = {}) => {
    const merged = { ...userProps };
    for (const item of list) {
      const part = item && item[slot];
      if (!part) continue;
      for (const [k, v] of Object.entries(part)) {
        if (typeof v === 'function' && typeof merged[k] === 'function') {
          const prev = merged[k];
          merged[k] = (...a) => { prev(...a); v(...a); };
        } else if (merged[k] === undefined) {
          merged[k] = v;
        }
      }
    }
    return merged;
  };
  return {
    getReferenceProps: (p) => merge('reference', p),
    getFloatingProps: (p) => merge('floating', p),
  };
}

export function FloatingPortal({ children }) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}

export function FloatingFocusManager({ children }) {
  return React.createElement(React.Fragment, null, children);
}
`

const TWITTER_CONFIGS_SHIM = `
export default { defaults: { maxWeightedTweetLength: 280, transformedURLLength: 23, scale: 100 } };
`

const TWITTER_URLS_SHIM = `
export default function extractUrlsWithIndices(text) {
  const out = [];
  const re = /https?:\\/\\/[^\\s<>()\\[\\]"']+/gi;
  let m;
  while ((m = re.exec(String(text || ''))) !== null) {
    out.push({ url: m[0], indices: [m.index, m.index + m[0].length] });
  }
  return out;
}
`

const TWITTER_PARSE_SHIM = `
export default function parseTweet(text, opts = {}) {
  const s = String(text || '');
  const limit = opts.maxWeightedTweetLength || 280;
  let weightedLength = 0;
  for (const ch of s) {
    weightedLength += ch.codePointAt(0) > 0x10ff ? 2 : 1;
  }
  return {
    weightedLength,
    valid: s.length > 0 && weightedLength <= limit,
    permillage: Math.floor((weightedLength / limit) * 1000),
  };
}
`

const cssModuleCache = new Map()
const hasFloatingUi = Boolean(resolvePackage('@floating-ui/react'))
const hasTwitterText = Boolean(resolvePackage('twitter-text/dist/configs.js'))

// Deduplicate React across ROOT (`@tiptap/react`), `packages/dsh-app-ui`, and `@changfenhuang/dsh-genui`
const resolvedReact = resolvePackage('react')
const resolvedReactJsx = resolvePackage('react/jsx-runtime')
const resolvedReactJsxDev = resolvePackage('react/jsx-dev-runtime')
const resolvedReactDom = resolvePackage('react-dom')
const resolvedReactDomClient = resolvePackage('react-dom/client')

const workspaceAndGenuiPlugin = {
  name: 'suiji-workspace-genui',
  setup(build) {
    if (resolvedReact) build.onResolve({ filter: /^react$/ }, () => ({ path: resolvedReact }))
    if (resolvedReactJsx) build.onResolve({ filter: /^react\/jsx-runtime$/ }, () => ({ path: resolvedReactJsx }))
    if (resolvedReactJsxDev) build.onResolve({ filter: /^react\/jsx-dev-runtime$/ }, () => ({ path: resolvedReactJsxDev }))
    if (resolvedReactDom) build.onResolve({ filter: /^react-dom$/ }, () => ({ path: resolvedReactDom }))
    if (resolvedReactDomClient) build.onResolve({ filter: /^react-dom\/client$/ }, () => ({ path: resolvedReactDomClient }))

    build.onResolve({ filter: /^dsh-app-center-ui$/ }, () => ({ path: appUiEntry }))
    build.onResolve({ filter: /^dsh-app-center-ui\/styles\.css$/ }, () => ({ path: appUiCss }))
    build.onResolve({ filter: /^@changfenhuang\/dsh-genui\/embed$/ }, () => ({ path: genuiEmbedEntry }))

    if (!hasFloatingUi) {
      build.onResolve({ filter: /^@floating-ui\/react$/ }, () => ({
        path: '@floating-ui/react',
        namespace: 'genui-shim',
      }))
    }
    if (!hasTwitterText) {
      build.onResolve({ filter: /^twitter-text\/dist\/.+$/ }, (rargs) => ({
        path: rargs.path,
        namespace: 'genui-shim',
      }))
    }

    // IMPORTANT: Match `genui-css-sheet:` BEFORE `\.module\.css$`!
    build.onResolve({ filter: /^genui-css-sheet:/ }, (rargs) => ({
      path: rargs.path.slice('genui-css-sheet:'.length),
      namespace: 'genui-css-sheet',
    }))

    build.onResolve({ filter: /\.module\.css$/ }, (rargs) => ({
      path: resolve(rargs.resolveDir, rargs.path),
      namespace: 'genui-css-module',
    }))

    build.onLoad({ filter: /.*/, namespace: 'genui-shim' }, (largs) => {
      if (largs.path === '@floating-ui/react') return { contents: FLOATING_UI_SHIM, loader: 'js', resolveDir: pluginRoot || PKG_ROOT }
      if (largs.path.endsWith('configs.js')) return { contents: TWITTER_CONFIGS_SHIM, loader: 'js' }
      if (largs.path.endsWith('extractUrlsWithIndices.js')) return { contents: TWITTER_URLS_SHIM, loader: 'js' }
      if (largs.path.endsWith('parseTweet.js')) return { contents: TWITTER_PARSE_SHIM, loader: 'js' }
      return null
    })

    build.onLoad({ filter: /.*/, namespace: 'genui-css-module' }, (largs) => {
      const raw = readFileSync(largs.path, 'utf8')
      const transformed = transformCssModule(largs.path, raw)
      cssModuleCache.set(largs.path, transformed.css)
      return {
        contents: `import ${JSON.stringify('genui-css-sheet:' + largs.path)};\nexport default ${JSON.stringify(transformed.classMap)};\n`,
        loader: 'js',
      }
    })

    build.onLoad({ filter: /.*/, namespace: 'genui-css-sheet' }, (largs) => ({
      contents: cssModuleCache.get(largs.path) || '',
      loader: 'css',
      resolveDir: dirname(largs.path),
    }))
  },
}

const nodePaths = Array.from(
  new Set(
    [
      join(ROOT, 'node_modules'),
      join(PKG_ROOT, 'node_modules'),
      ...(ENV_PLUGIN_ROOT
        ? [
            join(ENV_PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-knowledge-studio', 'node_modules'),
            join(ENV_PLUGIN_ROOT, 'node_modules'),
          ]
        : []),
      ...(pluginRoot
        ? [
            join(pluginRoot, 'packages', 'apps', 'dsh-app-knowledge-studio', 'node_modules'),
            join(pluginRoot, 'node_modules'),
            join(pluginRoot, 'packages', 'dsh-app-ui', 'node_modules'),
          ]
        : []),
      join(appUiDir, 'node_modules'),
      join(genuiRoot, 'node_modules'),
      resolve(genuiRoot, '..'),
    ].filter((p) => existsSync(p)),
  ),
)

const sharedOpts = {
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'safari16',
  jsx: 'automatic',
  sourcemap: false,
  nodePaths,
  plugins: [workspaceAndGenuiPlugin],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
}

await esbuild.build({
  ...sharedOpts,
  entryPoints: [join(ROOT, 'src', 'main.tsx')],
  outfile: mainOutFile,
})
const mainKb = (statSync(mainOutFile).size / 1024).toFixed(1)
console.log(`[knowledge-studio] Built ui/dist/main.js (${mainKb} KiB) + main.css <- src/main.tsx`)

await esbuild.build({
  ...sharedOpts,
  entryPoints: [join(ROOT, 'src', 'floating.tsx')],
  outfile: floatingOutFile,
})
const floatKb = (statSync(floatingOutFile).size / 1024).toFixed(1)
console.log(`[knowledge-studio] Built ui/dist/floating.js (${floatKb} KiB) + floating.css <- src/floating.tsx`)
