#!/usr/bin/env node
/**
 * DSH App Builder — TypeScript + Git Project Scaffold CLI
 *
 * Initializes a strict TypeScript + esbuild + Git project inside an App Center
 * app directory (`~/.dsh/app-center/apps/<appId>`) for a chosen macOS archetype.
 *
 * Usage:
 *   node skills/dsh-app-builder/scripts/init-app.mjs \
 *     --app-dir <dir> \
 *     --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> \
 *     [--display-mode <sidebar|app|both|floating>] [--name "应用名"] [--description "..."] [--shortcut "Alt+Space"] [--level desktop|floating] [--cua] [--force]
 */
import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const PLUGIN_ROOT = resolve(__dirname, '..', '..', '..')

const ARCHETYPES = new Set([
  'workbench',
  'floating-capsule',
  'menubar-popover',
  'desktop-widget',
  'compact-utility',
  'dual-window',
])

const DISPLAY_MODES = new Set(['sidebar', 'app', 'both', 'floating'])

function hasMainViewForArchetype(archetype) {
  return archetype === 'workbench' || archetype === 'compact-utility' || archetype === 'dual-window'
}

function defaultDisplayModeForArchetype(archetype) {
  if (archetype === 'workbench' || archetype === 'compact-utility') return 'sidebar'
  if (archetype === 'dual-window') return 'both'
  if (archetype === 'floating-capsule') return 'floating'
  return 'app'
}

const SDK_FILES = [
  'dsh-app-sdk.js',
  'dsh-app-sdk.mjs',
  'dsh-app-sdk.d.ts',
  'dsh-ui.css',
  'dsh-ui.js',
  'dsh-quick-edit.js',
]

function parseArgs(argv) {
  const opts = {
    appDir: process.cwd(),
    archetype: 'workbench',
    displayMode: '',
    name: '',
    description: '',
    shortcut: 'Alt+Space',
    level: 'desktop',
    cua: false,
    force: false,
    noBuild: false,
    noGit: false,
  }
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i]
    switch (a) {
      case '--app-dir':
        if (argv[i + 1]) opts.appDir = resolve(argv[++i])
        break
      case '--archetype':
        if (argv[i + 1]) opts.archetype = argv[++i].trim()
        break
      case '--display-mode':
        if (argv[i + 1]) opts.displayMode = argv[++i].trim()
        break
      case '--name':
        if (argv[i + 1]) opts.name = argv[++i].trim()
        break
      case '--description':
        if (argv[i + 1]) opts.description = argv[++i].trim()
        break
      case '--shortcut':
        if (argv[i + 1]) opts.shortcut = argv[++i].trim()
        break
      case '--level':
        if (argv[i + 1]) opts.level = argv[++i].trim()
        break
      case '--cua':
        opts.cua = true
        break
      case '--force':
        opts.force = true
        break
      case '--no-build':
        opts.noBuild = true
        break
      case '--no-git':
        opts.noGit = true
        break
      case '--help':
      case '-h':
        console.log(
          [
            'Usage: node init-app.mjs --app-dir <dir> --archetype <type> [options]',
            'Archetypes: workbench | floating-capsule | menubar-popover | desktop-widget | compact-utility | dual-window',
            'Options: --display-mode <sidebar|app|both|floating> --name <str> --description <str> --shortcut <str> --level <desktop|floating> --cua --force --no-build --no-git',
          ].join('\n'),
        )
        process.exit(0)
      default:
        break
    }
  }
  return opts
}

function readExistingManifest(appDir) {
  const p = join(appDir, 'app.json')
  if (!existsSync(p)) return {}
  try {
    return JSON.parse(readFileSync(p, 'utf8'))
  } catch {
    return {}
  }
}

function buildRuntimeForArchetype(archetype, appId, name, opts) {
  const shortcut = opts.shortcut || 'Alt+Space'
  switch (archetype) {
    case 'floating-capsule':
      return {
        type: 'native-shell',
        entry: 'ui/floating.html',
        window: {
          width: 420,
          height: 68,
          minWidth: 340,
          minHeight: 60,
          resizable: false,
          showOnLaunch: false,
          hideOnClose: true,
          hideOnBlur: true,
          title: name,
          titleBarStyle: 'frameless',
          transparent: true,
          vibrancy: 'hud',
          cornerRadius: 10,
          shadow: true,
          alwaysOnTop: true,
          windowLevel: 'floating',
          movableByBackground: true,
          quickEdit: false,
        },
        floating: {
          enabled: true,
          entry: 'ui/floating.html',
          width: 420,
          height: 68,
          alwaysOnTop: true,
          windowLevel: 'floating',
          nonActivating: true,
          showOnLaunch: true,
          hideOnBlur: true,
          title: name,
          shortcut,
          titleBarStyle: 'frameless',
          transparent: true,
          vibrancy: 'hud',
          cornerRadius: 10,
          shadow: true,
          movableByBackground: true,
        },
        tray: {
          enabled: false,
          tooltip: name,
          hideOnClose: true,
          popover: false,
        },
        hotkeys: [
          {
            id: `${appId}-toggle`,
            shortcut,
            action: 'toggle-floating',
            label: `呼出${name}`,
          },
        ],
      }

    case 'menubar-popover':
      return {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 340,
          height: 400,
          resizable: false,
          showOnLaunch: false,
          hideOnClose: true,
          title: name,
          titleBarStyle: 'frameless',
          quickEdit: false,
        },
        floating: {
          enabled: true,
          entry: 'ui/floating.html',
          width: 340,
          height: 400,
          alwaysOnTop: true,
          windowLevel: 'floating',
          showOnLaunch: false,
          hideOnBlur: true,
          title: name,
          titleBarStyle: 'frameless',
          transparent: true,
          vibrancy: 'popover',
          cornerRadius: 10,
          shadow: true,
          movableByBackground: false,
        },
        tray: {
          enabled: true,
          tooltip: name,
          hideOnClose: true,
          popover: true,
        },
        hotkeys: [],
      }

    case 'desktop-widget':
      return {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 280,
          height: 160,
          minWidth: 200,
          minHeight: 72,
          resizable: false,
          showOnLaunch: true,
          hideOnClose: false,
          title: name,
          titleBarStyle: 'frameless',
          transparent: true,
          vibrancy: 'hud',
          cornerRadius: 10,
          shadow: true,
          alwaysOnTop: opts.level === 'floating',
          windowLevel: opts.level === 'floating' ? 'floating' : 'desktop',
          movableByBackground: true,
          quickEdit: false,
        },
        tray: {
          enabled: false,
        },
        hotkeys: [],
      }

    case 'compact-utility':
      return {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 520,
          height: 420,
          minWidth: 400,
          minHeight: 320,
          resizable: true,
          showOnLaunch: true,
          hideOnClose: false,
          title: name,
          titleBarStyle: 'hiddenInset',
          quickEdit: true,
        },
        tray: {
          enabled: false,
        },
        hotkeys: [],
      }

    case 'dual-window':
      return {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 980,
          height: 680,
          minWidth: 680,
          minHeight: 480,
          resizable: true,
          showOnLaunch: true,
          hideOnClose: true,
          title: name,
          titleBarStyle: 'hiddenInset',
          quickEdit: true,
        },
        floating: {
          enabled: true,
          entry: 'ui/floating.html',
          width: 420,
          height: 68,
          alwaysOnTop: true,
          windowLevel: 'floating',
          nonActivating: true,
          showOnLaunch: false,
          hideOnBlur: true,
          title: name,
          shortcut,
          titleBarStyle: 'frameless',
          transparent: true,
          vibrancy: 'hud',
          cornerRadius: 10,
          shadow: true,
          movableByBackground: true,
        },
        tray: {
          enabled: true,
          tooltip: name,
          hideOnClose: true,
          popover: false,
        },
        hotkeys: [
          {
            id: `${appId}-capsule`,
            shortcut,
            action: 'toggle-floating',
            label: `呼出${name}悬浮窗`,
          },
        ],
      }

    case 'workbench':
    default:
      return {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 980,
          height: 680,
          minWidth: 680,
          minHeight: 480,
          resizable: true,
          showOnLaunch: true,
          hideOnClose: false,
          title: name,
          titleBarStyle: 'hiddenInset',
          quickEdit: true,
        },
        tray: {
          enabled: false,
        },
        hotkeys: [],
      }
  }
}

function buildDefaultSettings() {
  return [
    {
      key: 'workspaceDir',
      type: 'path',
      pathKind: 'directory',
      label: '默认工作目录',
      description: '应用读取与保存本地文件时的默认目录，留空使用应用内置 data/ 目录。',
      group: '常规',
      default: '',
      placeholder: '留空使用默认数据目录',
    },
    {
      key: 'autoSave',
      type: 'boolean',
      label: '自动保存记录',
      description: '处理完成后自动保存到本地数据目录。',
      group: '常规',
      default: true,
    },
  ]
}

function needsFloatingEntry(archetype) {
  return archetype === 'floating-capsule' || archetype === 'menubar-popover' || archetype === 'dual-window'
}

function buildBuildScriptContent(hasFloating) {
  const entries = hasFloating
    ? `{ main: 'src/main.ts', floating: 'src/floating.ts' }`
    : `{ main: 'src/main.ts' }`
  return `/**
 * TypeScript build & typecheck script for this DSH App.
 * Compiles strict TypeScript under \`src/*.ts\` into \`ui/dist/*.js\` via esbuild.
 * Resolves esbuild/tsc from local node_modules, dsh-app-center plugin root, or PATH.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_ROOT_FALLBACK = process.env.DSH_APP_CENTER_PLUGIN_ROOT || ${JSON.stringify(PLUGIN_ROOT)}
const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')

const ENTRIES = ${entries}

function resolvePackage(pkgName) {
  const roots = [ROOT, PLUGIN_ROOT_FALLBACK]
  for (const base of roots) {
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
  const candidates = [
    join(ROOT, 'node_modules', '.bin', 'tsc'),
    join(PLUGIN_ROOT_FALLBACK, 'node_modules', '.bin', 'tsc'),
  ]
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return 'tsc'
}

function ensureLocalDepsIfMissing() {
  if (resolvePackage('esbuild')) return
  console.log('[app-build] esbuild not found in plugin cache; installing devDependencies locally...')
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
    outfile: join(outDir, \`\${name}.js\`),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'safari16',
    sourcemap: 'inline',
  })
  console.log(\`[app-build] Built ui/dist/\${name}.js <- \${relEntry}\`)
}
`
}

function buildTypesDts() {
  const templateTypesPath = join(PLUGIN_ROOT, 'templates', 'app', 'src', 'types.d.ts')
  if (existsSync(templateTypesPath)) {
    return readFileSync(templateTypesPath, 'utf8')
  }
  return `/// <reference path="../sdk/dsh-app-sdk.d.ts" />

export interface DshUiApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
}

declare global {
  interface Window {
    DSHUI?: DshUiApi
  }
}
`
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildMainHtml(archetype, name) {
  const safeName = escapeHtml(name)
  const isWidget = archetype === 'desktop-widget'
  const isFloatingOnly = archetype === 'floating-capsule' || archetype === 'menubar-popover'
  if (isWidget) {
    return `<!doctype html>
<html lang="zh-CN" class="dsh-transparent">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeName}</title>
  <link rel="stylesheet" href="/sdk/dsh-ui.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body class="dsh-transparent">
  <div id="app" class="floating-root"></div>
  <script src="/sdk/dsh-app-sdk.js"></script>
  <script src="/sdk/dsh-ui.js"></script>
  <script src="./dist/main.js"></script>
</body>
</html>
`
  }

  return `<!doctype html>
<html lang="zh-CN"${isFloatingOnly ? ' class="dsh-transparent"' : ''}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeName}</title>
  <link rel="stylesheet" href="/sdk/dsh-ui.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body${isFloatingOnly ? ' class="dsh-transparent"' : ''}>
  <div class="dsh-page">
    <header class="dsh-topbar" data-dsh-drag>
      <div class="dsh-topbar-left" data-dsh-no-drag>
        <span id="app-title" class="dsh-topbar-title">${safeName}</span>
      </div>
      <div class="dsh-topbar-right" data-dsh-no-drag></div>
    </header>
    <main id="app" class="app-shell"></main>
  </div>
  <script src="/sdk/dsh-app-sdk.js"></script>
  <script src="/sdk/dsh-ui.js"></script>
  <script src="./dist/main.js"></script>
</body>
</html>
`
}

function buildFloatingHtml(archetype, name) {
  const safeName = escapeHtml(name)
  return `<!doctype html>
<html lang="zh-CN" class="dsh-transparent">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeName}</title>
  <link rel="stylesheet" href="/sdk/dsh-ui.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body class="dsh-transparent" data-archetype="${escapeHtml(archetype)}">
  <div id="floating-app" class="floating-root"></div>
  <script src="/sdk/dsh-app-sdk.js"></script>
  <script src="/sdk/dsh-ui.js"></script>
  <script src="./dist/floating.js"></script>
</body>
</html>
`
}

function buildStarterCss(archetype) {
  return `:root {
  --dsh-topbar-height: 44px;
  --dsh-host-right-inset: 0px;
  --dsh-safe-top-left: 78px;
  --dsh-safe-top-right: 48px;
}

:root[data-theme="dark"] {
  --ui-canvas: #111214;
  --ui-tray: #17181B;
  --ui-surface: #1E2024;
  --ui-surface-hover: #25282E;
  --ui-surface-muted: #22252B;
  --ui-border: rgba(255, 255, 255, 0.08);
  --ui-border-strong: rgba(255, 255, 255, 0.14);
  --ui-ink: #EBEDF0;
  --ui-ink-2: #A0A6B2;
  --ui-ink-3: #707784;
  --ui-accent: #7AAAFF;
  --ui-accent-hover: #90B8FF;
  --ui-accent-soft: rgba(122, 170, 255, 0.14);
  --ui-accent-fg: #0D1117;
  --ui-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.28), 0 0 0 1px var(--ui-border);
}

:root[data-theme="light"] {
  --ui-canvas: #F6F7F9;
  --ui-tray: #EFF1F5;
  --ui-surface: #FFFFFF;
  --ui-surface-hover: #F2F4F8;
  --ui-surface-muted: #F0F2F6;
  --ui-border: rgba(17, 18, 20, 0.08);
  --ui-border-strong: rgba(17, 18, 20, 0.14);
  --ui-ink: #111214;
  --ui-ink-2: #525866;
  --ui-ink-3: #808694;
  --ui-accent: #4176E6;
  --ui-accent-hover: #3566D1;
  --ui-accent-soft: rgba(65, 118, 230, 0.10);
  --ui-accent-fg: #FFFFFF;
  --ui-shadow-card: 0 1px 2px rgba(17, 18, 20, 0.05), 0 0 0 1px var(--ui-border);
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
}

/* Unified single 44px topbar safe-area rules */
:root[data-shell="hiddenInset"] .dsh-topbar {
  padding-left: var(--dsh-safe-top-left, 78px);
}

:root[data-shell="hiddenInset"][data-quick-edit="1"] .dsh-topbar {
  padding-right: var(--dsh-safe-top-right, 48px);
}

:root[data-dsh-unified-topbar="1"] .dsh-topbar {
  padding-left: 14px;
  padding-right: calc(var(--dsh-host-right-inset, 0px) + 10px);
}

/* Never allow accidental text selection on interactive chrome */
button,
[role="button"],
.dsh-topbar {
  user-select: none;
  -webkit-user-select: none;
}

/* Zero inner input/textarea focus ring — outer wrapper uses :focus-within only */
input:focus,
input:focus-visible,
textarea:focus,
textarea:focus-visible {
  outline: none;
  box-shadow: none;
}

.app-shell {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: ${archetype === 'desktop-widget' ? '14px' : '16px 20px'};
  gap: 12px;
  overflow-y: auto;
}

/* Floating / widget surface — zero double border/shadow against native FloatingContainerView */
.floating-root {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  border: 0;
  box-shadow: none;
  background: var(--ui-surface);
  display: flex;
  flex-direction: column;
  padding: 10px 12px;
  gap: 8px;
  overflow: hidden;
}

.capsule-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}

.capsule-input {
  flex: 1;
  min-width: 0;
  height: 36px;
  border: 0;
  outline: none;
  box-shadow: none;
  background: transparent;
  color: var(--ui-ink);
  font: inherit;
  font-size: 13.5px;
}

.floating-close {
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-2);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.floating-close:hover {
  background: var(--ui-surface-muted);
  color: var(--ui-ink);
}
`
}

function buildMainTs(archetype, appId, name) {
  if (archetype === 'desktop-widget') {
    return `/**
 * ${name} — Desktop Widget / Mini HUD entrypoint (strict TypeScript).
 */
const root = document.getElementById('app')

function syncTheme(): void {
  const el = document.documentElement
  const qTheme = new URLSearchParams(window.location.search).get('theme')
  if (qTheme === 'light' || qTheme === 'dark') {
    el.dataset.theme = qTheme
    el.style.colorScheme = qTheme
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data?.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      el.dataset.theme = data.theme
      el.style.colorScheme = data.theme
    }
  })
}

function render(): void {
  if (!root) return
  root.innerHTML = \`
    <div data-dsh-drag style="display:flex;flex-direction:column;gap:6px;height:100%;justify-content:center;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-size:12px;color:var(--ui-ink-3);font-weight:500;">${escapeHtml(name)}</span>
        <button id="btn-close" type="button" class="floating-close" aria-label="关闭" data-dsh-no-drag>×</button>
      </div>
      <div class="dsh-num" style="font-size:24px;font-weight:600;color:var(--ui-ink);">就绪</div>
    </div>
  \`
  document.getElementById('btn-close')?.addEventListener('click', () => {
    void window.DSHApp?.window?.hide?.().catch(() => {})
  })
}

window.addEventListener('keydown', (ev: KeyboardEvent) => {
  if (ev.key === 'Escape') void window.DSHApp?.window?.hide?.().catch(() => {})
})

syncTheme()
render()
export {}
`
  }

  return `/**
 * ${name} — Main View entrypoint (strict TypeScript).
 *
 * Conventions:
 *  - Unified single 44px topbar honoring \`--dsh-host-right-inset\` (sidebar) &
 *    \`--dsh-safe-top-left\` / \`--dsh-safe-top-right\` (standalone hiddenInset).
 *  - UI prefs use namespaced \`${appId}.*\` localStorage; durable data lives in \`<appDir>/data/*.json\`.
 *  - Declarative settings read via \`DSHApp.settings.get()\`.
 */
const APP_ID = ${JSON.stringify(appId)}
const DATA_FILE = 'data/app-state.json'

function uiPrefKey(key: string): string {
  return \`\${APP_ID}.\${key}\`
}

function initUnifiedTopbar(): void {
  const root = document.documentElement
  const params = new URLSearchParams(window.location.search)
  const embedded = Boolean(
    root.dataset.dshEmbedded === '1' ||
      window.__DSH_APP_EMBED__ ||
      params.get('embedded') === '1' ||
      window.self !== window.top,
  )
  const unified = embedded && (root.dataset.dshUnifiedTopbar === '1' || params.get('unifiedTopbar') === '1')
  const height = Math.max(36, Number(params.get('topbarHeight') || 44) || 44)
  const inset = unified ? Math.max(0, Number(params.get('hostRightInset') || 156) || 156) : 0
  const isNativeShell = Boolean(
    !embedded && (window.dshNative?.meta?.isNativeShell || window.dshNative?.meta?.titleBarStyle === 'hiddenInset'),
  )

  const applyTheme = (theme: 'light' | 'dark'): void => {
    root.dataset.theme = theme
    root.style.colorScheme = theme
  }
  const qTheme = params.get('theme')
  if (qTheme === 'light' || qTheme === 'dark') applyTheme(qTheme)

  if (embedded) {
    root.dataset.dshEmbedded = '1'
    root.dataset.shell = 'embedded'
    delete root.dataset.quickEdit
    if (unified) root.dataset.dshUnifiedTopbar = '1'
  } else if (isNativeShell) {
    root.dataset.shell = window.dshNative?.meta?.titleBarStyle || 'hiddenInset'
    root.dataset.quickEdit = window.dshNative?.meta?.quickEditEnabled === false ? '0' : '1'
  }

  root.style.setProperty('--dsh-topbar-height', \`\${height}px\`)
  root.style.setProperty('--dsh-host-right-inset', \`\${inset}px\`)

  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as {
      type?: string
      theme?: string
      embedded?: boolean
      unifiedTopbar?: boolean
      topbarHeight?: number
      hostRightInset?: number
    } | null
    if (!data || typeof data !== 'object') return
    if (data.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      applyTheme(data.theme)
    } else if (data.type === 'dsh-embedded') {
      const nextEmbedded = data.embedded !== false
      const nextUnified = nextEmbedded && data.unifiedTopbar === true
      root.dataset.dshEmbedded = nextEmbedded ? '1' : ''
      if (nextUnified) root.dataset.dshUnifiedTopbar = '1'
      else delete root.dataset.dshUnifiedTopbar
      if (typeof data.topbarHeight === 'number' && data.topbarHeight >= 36) {
        root.style.setProperty('--dsh-topbar-height', \`\${Math.round(data.topbarHeight)}px\`)
      }
      root.style.setProperty(
        '--dsh-host-right-inset',
        \`\${nextUnified && typeof data.hostRightInset === 'number' ? Math.max(0, Math.round(data.hostRightInset)) : 0}px\`,
      )
    }
  })

  if (window.self !== window.top) {
    try {
      window.parent.postMessage({ type: 'dsh-topbar-ready', height: 44 }, '*')
    } catch {
      // ignore
    }
  }
}

initUnifiedTopbar()

const root = document.getElementById('app')

async function hydrate(): Promise<void> {
  let settingsSummary = ''
  try {
    const current = await window.DSHApp?.settings?.get()
    if (current && typeof current.autoSave === 'boolean') {
      settingsSummary = current.autoSave ? '自动保存已开启' : '手动保存模式'
    }
  } catch {
    // outside Bridge
  }

  try {
    await window.DSHApp?.system?.readFile({ path: DATA_FILE, encoding: 'utf8' })
  } catch {
    // initial run before data/app-state.json exists
  }

  void uiPrefKey('lastOpenedAt')
  if (!root) return
  root.innerHTML = \`
    <section class="dsh-tray">
      <div class="dsh-card" style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:15px;font-weight:600;color:var(--ui-ink);">${escapeHtml(name)}</div>
        <p style="margin:0;font-size:13px;color:var(--ui-ink-2);">TypeScript 工程已就绪\${settingsSummary ? ' · ' + settingsSummary : ''}，可在此实现核心界面与逻辑。</p>
      </div>
    </section>
  \`
}

void hydrate()
export {}
`
}

function buildFloatingTs(archetype, name) {
  const isCapsule = archetype === 'floating-capsule' || archetype === 'dual-window'
  return `/**
 * ${name} — Compact Floating / Popover entrypoint (strict TypeScript).
 *
 * Floating rules:
 *  - Root fills 100% × 100% with border-radius: 10px; border: 0; box-shadow: none.
 *  - Every state keeps an explicit × close button and Escape keyboard dismissal.
 */
const root = document.getElementById('floating-app')

function syncTheme(): void {
  const el = document.documentElement
  const qTheme = new URLSearchParams(window.location.search).get('theme')
  if (qTheme === 'light' || qTheme === 'dark') {
    el.dataset.theme = qTheme
    el.style.colorScheme = qTheme
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data?.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      el.dataset.theme = data.theme
      el.style.colorScheme = data.theme
    }
  })
}

function dismissFloating(): void {
  if (window.dshFloating?.close) {
    window.dshFloating.close()
    return
  }
  void window.DSHApp?.floating?.hide?.().catch(() => {})
}

window.addEventListener('keydown', (ev: KeyboardEvent) => {
  if (ev.key === 'Escape') {
    ev.preventDefault()
    dismissFloating()
  }
})

function render(): void {
  if (!root) return
  root.innerHTML = ${
    isCapsule
      ? `\`
    <div class="capsule-row" data-dsh-drag>
      <input id="capsule-input" class="capsule-input" data-dsh-no-drag placeholder="输入指令或按住说话…" autofocus />
      <dsh-voice-input id="capsule-voice" mode="hold" compact data-dsh-no-drag></dsh-voice-input>
      <button id="btn-close" type="button" class="floating-close" aria-label="关闭" data-dsh-no-drag>×</button>
    </div>
  \``
      : `\`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;" data-dsh-drag>
      <strong style="font-size:13.5px;color:var(--ui-ink);">${escapeHtml(name)}</strong>
      <button id="btn-close" type="button" class="floating-close" aria-label="关闭" data-dsh-no-drag>×</button>
    </div>
    <div style="font-size:12.5px;color:var(--ui-ink-2);">菜单栏贴边 Popover 已就绪。</div>
  \``
  }

  document.getElementById('btn-close')?.addEventListener('click', () => {
    dismissFloating()
  })
}

syncTheme()
render()
export {}
`
}

function buildGitignore() {
  return `node_modules/
ui/dist/
data/
.dsh-feedback/
prototypes/
.DS_Store
*.log
`
}

function buildAppAgentsMd(name, archetype, displayMode, hasMainView) {
  return `# ${name} — 开发与维护约定

- **形态**：\`${archetype}\`（\`displayMode: "${displayMode}"\`，\`hasMainView: ${hasMainView}\`）
- **统一 44px 顶栏**：侧栏与独立窗共享单行 \`44px\` \`.dsh-topbar\`（适配 \`--dsh-host-right-inset\` 与 \`--dsh-safe-top-left\` / \`--dsh-safe-top-right\`）；浮窗填满 \`100% × 100%\`、\`border-radius: 10px; border: 0; box-shadow: none\` 并保留 \`×\` 与 \`Esc\` 退出。
- **存储与设置**：UI 偏好用命名空间 \`<appId>.*\` \`localStorage\`；持久化业务数据写入 \`<appDir>/data/*.json\`（React 推荐 \`createVersionedAppStore\`）；用户可配项声明在 \`app.json\` \`settings\` 并通过 \`DSHApp.settings\` 读取。
- **强制 TypeScript**：所有应用源码必须使用严格 TypeScript 编写在 \`src/\` 下（禁止手写 \`ui/*.js\` 或在 HTML 中塞入大段内联脚本）。
- **构建与检查**：
  \`\`\`sh
  npm run check   # tsc --noEmit 类型检查 + esbuild 构建 ui/dist/*.js
  npm run build   # 编译 src/*.ts -> ui/dist/*.js
  \`\`\`
- **Git 版本控制**：每次完成功能实现或迭代修改，请使用 \`git status\` / \`git diff\` 复核并提交清晰 commit，保障可维护与可回滚。
`
}

function maybeInitGit(appDir, name) {
  const hasGit = spawnSync('git', ['--version'], { encoding: 'utf8' }).status === 0
  if (!hasGit) return { initialized: false, reason: 'git-not-found' }

  const gitDir = join(appDir, '.git')
  if (!existsSync(gitDir)) {
    const initRes = spawnSync('git', ['init', '-b', 'main'], { cwd: appDir, encoding: 'utf8' })
    if (initRes.status !== 0) {
      spawnSync('git', ['init'], { cwd: appDir, encoding: 'utf8' })
    }
  }
  spawnSync('git', ['add', '-A'], { cwd: appDir, encoding: 'utf8' })
  const status = spawnSync('git', ['status', '--porcelain'], { cwd: appDir, encoding: 'utf8' })
  if (status.stdout && status.stdout.trim().length > 0) {
    spawnSync(
      'git',
      [
        '-c', 'user.name=DSH App Center',
        '-c', 'user.email=app-center@dsh.local',
        'commit', '-m', `chore: scaffold ${name} (TypeScript)`,
      ],
      { cwd: appDir, encoding: 'utf8' },
    )
    return { initialized: true, committed: true }
  }
  return { initialized: true, committed: false }
}

function main() {
  const opts = parseArgs(process.argv.slice(2))
  if (!ARCHETYPES.has(opts.archetype)) {
    console.error(`Unsupported archetype "${opts.archetype}". Expected one of: ${[...ARCHETYPES].join(', ')}`)
    process.exit(1)
  }
  if (opts.displayMode && !DISPLAY_MODES.has(opts.displayMode)) {
    console.error(`Unsupported --display-mode "${opts.displayMode}". Expected one of: ${[...DISPLAY_MODES].join(', ')}`)
    process.exit(1)
  }

  const hasMainView = hasMainViewForArchetype(opts.archetype)
  const resolvedDisplayMode = hasMainView
    ? (opts.displayMode || defaultDisplayModeForArchetype(opts.archetype))
    : (opts.displayMode === 'floating' || opts.displayMode === 'app'
        ? opts.displayMode
        : defaultDisplayModeForArchetype(opts.archetype))

  const appDir = opts.appDir
  mkdirSync(appDir, { recursive: true })
  mkdirSync(join(appDir, 'src'), { recursive: true })
  mkdirSync(join(appDir, 'ui'), { recursive: true })
  mkdirSync(join(appDir, 'scripts'), { recursive: true })
  mkdirSync(join(appDir, 'sdk'), { recursive: true })

  // 1. Sync latest SDK files (including dsh-app-sdk.d.ts for strict TS)
  for (const f of SDK_FILES) {
    const src = join(PLUGIN_ROOT, 'sdk', f)
    if (existsSync(src)) {
      copyFileSync(src, join(appDir, 'sdk', f))
    }
  }

  // 2. Merge / write app.json
  const existing = readExistingManifest(appDir)
  const appId = existing.id || basename(appDir)
  const appName = opts.name || existing.name || appId
  const appDesc = opts.description || existing.description || `${appName} — macOS 桌面应用`
  const hasFloating = needsFloatingEntry(opts.archetype)
  const runtime = buildRuntimeForArchetype(opts.archetype, appId, appName, opts)
  const capabilities = {
    agent: existing.capabilities?.agent ?? true,
    stt: existing.capabilities?.stt ?? false,
    tts: existing.capabilities?.tts ?? false,
    cua: opts.cua ? true : Boolean(existing.capabilities?.cua ?? false),
    schedule: existing.capabilities?.schedule ?? false,
    mcp: existing.capabilities?.mcp ?? false,
    skills: existing.capabilities?.skills ?? false,
    workspace: existing.capabilities?.workspace ?? true,
  }
  const manifest = {
    schemaVersion: 2,
    id: appId,
    name: appName,
    description: appDesc,
    version: existing.version || '0.1.0',
    icon: existing.icon || 'icon.svg',
    displayMode: resolvedDisplayMode,
    hasMainView,
    createdAt: existing.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...(existing.mode ? { mode: existing.mode } : {}),
    ...(existing.source ? { source: existing.source } : {}),
    runtime,
    capabilities,
    permissions: {
      cuaPolicy: opts.cua ? 'allow_always' : (existing.permissions?.cuaPolicy ?? 'ask'),
    },
    settings: Array.isArray(existing.settings) ? existing.settings : buildDefaultSettings(),
  }
  writeFileSync(join(appDir, 'app.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8')

  // 3. Write TypeScript project files
  const writeIfAllowed = (relPath, content) => {
    const abs = join(appDir, relPath)
    if (!opts.force && existsSync(abs)) return false
    mkdirSync(dirname(abs), { recursive: true })
    writeFileSync(abs, content, 'utf8')
    return true
  }

  writeFileSync(
    join(appDir, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'bundler',
          moduleDetection: 'force',
          lib: ['ES2022', 'DOM', 'DOM.Iterable'],
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          isolatedModules: true,
          verbatimModuleSyntax: true,
        },
        include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.d.ts'],
      },
      null,
      2,
    ) + '\n',
    'utf8',
  )

  writeFileSync(
    join(appDir, 'package.json'),
    JSON.stringify(
      {
        name: appId,
        version: manifest.version,
        private: true,
        type: 'module',
        scripts: {
          build: 'node scripts/build.mjs',
          typecheck: 'node scripts/build.mjs --typecheck-only',
          check: 'node scripts/build.mjs --check',
        },
        devDependencies: {
          esbuild: '^0.25.0',
          typescript: '^5.8.0',
        },
      },
      null,
      2,
    ) + '\n',
    'utf8',
  )

  writeFileSync(join(appDir, 'scripts', 'build.mjs'), buildBuildScriptContent(hasFloating), 'utf8')
  writeFileSync(join(appDir, 'src', 'types.d.ts'), buildTypesDts(), 'utf8')
  writeFileSync(join(appDir, '.gitignore'), buildGitignore(), 'utf8')
  writeIfAllowed('AGENTS.md', buildAppAgentsMd(appName, opts.archetype, resolvedDisplayMode, hasMainView))

  writeIfAllowed('ui/index.html', buildMainHtml(opts.archetype, appName))
  writeIfAllowed('ui/styles.css', buildStarterCss(opts.archetype))
  writeIfAllowed('src/main.ts', buildMainTs(opts.archetype, appId, appName))

  if (hasFloating) {
    writeIfAllowed('ui/floating.html', buildFloatingHtml(opts.archetype, appName))
    writeIfAllowed('src/floating.ts', buildFloatingTs(opts.archetype, appName))
  }

  // 4. Run initial TypeScript typecheck + esbuild bundle
  let buildOk = true
  if (!opts.noBuild) {
    const res = spawnSync(process.execPath, [join(appDir, 'scripts', 'build.mjs'), '--check'], {
      cwd: appDir,
      encoding: 'utf8',
    })
    buildOk = res.status === 0
    if (!buildOk) {
      console.error('[init-app] Initial TS build failed:', res.stderr || res.stdout)
    }
  }

  // 5. Initialize Git repo when git is available
  const gitResult = opts.noGit ? { initialized: false, reason: 'skipped' } : maybeInitGit(appDir, appName)

  console.log(
    JSON.stringify(
      {
        ok: buildOk,
        appId,
        appDir,
        archetype: opts.archetype,
        displayMode: resolvedDisplayMode,
        hasMainView,
        hasFloating,
        typescript: true,
        git: gitResult,
      },
      null,
      2,
    ),
  )
  if (!buildOk) process.exit(1)
}

main()
