#!/usr/bin/env node
/**
 * Syncs all 6 flagship built-in APPs (`builtin-apps/<id>`) into independent
 * publishable NPM DSH plugin bundles under `packages/apps/dsh-app-<id>/`.
 *
 * Usage:
 *   node scripts/sync-app-packages.mjs          # Sync all 6 packages cleanly
 *   node scripts/sync-app-packages.mjs --check  # Verify zero drift (exit 1 on mismatch)
 */
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BUILTIN_APPS_DIR = join(ROOT, 'builtin-apps')
const PACKAGES_APPS_DIR = join(ROOT, 'packages', 'apps')

const CHECK_ONLY = process.argv.includes('--check')

const EXCLUDED_TOP_OR_NESTED_DIRS = new Set([
  'node_modules',
  '.git',
  'data',
  'vault',
  'library',
  '.dsh-feedback',
  'prototypes',
])

const FLAGSHIP_APPS = [
  {
    appId: 'knowledge-studio',
    packageName: 'dsh-app-knowledge-studio',
    locale: {
      zh: {
        title: '随记',
        description:
          '100% 兼容 Obsidian 原生 Markdown 工作区的双向链接知识库与全能悬浮胶囊，支持 GenUI 可视化、语音速记与 Word/PPT 导出。',
      },
      en: {
        title: 'Knowledge Studio',
        description:
          '100% Obsidian-native Markdown knowledge base with bidirectional links, interactive graph, GenUI visual cards, voice capsule, and Word/PPT export.',
      },
    },
  },
  {
    appId: 'paper-reader',
    packageName: 'dsh-app-paper-reader',
    locale: {
      zh: {
        title: '论文阅读',
        description:
          'arXiv、Hugging Face 与本地 PDF 论文的全屏书架、保留排版双语翻译与双侧框选语义问答工作台，支持一键委派 DSH 深度研究。',
      },
      en: {
        title: 'Paper Reader',
        description:
          'Full-screen bookshelf for arXiv, Hugging Face, and local PDFs with layout-preserving bilingual translation, visual region Q&A, and DSH research delegation.',
      },
    },
  },
  {
    appId: 'live-island',
    packageName: 'dsh-app-live-island',
    locale: {
      zh: {
        title: '执行悬浮窗',
        description:
          '轻量常驻的 macOS 桌面灵动执行悬浮窗：实时一览并行运行中的 DSH 会话进度与待介入提醒，一键直达或发起新会话。',
      },
      en: {
        title: 'Live Island',
        description:
          'Lightweight floating dynamic island for macOS: monitor parallel DSH sessions and Timeline progress at a glance, get attention alerts, and dispatch prompts.',
      },
    },
  },
  {
    appId: 'snap-pilot',
    packageName: 'dsh-app-snap-pilot',
    locale: {
      zh: {
        title: '智能截图',
        description:
          '轻量原生 macOS 快捷截图、画布标注贴图与即用即弃 AI 动作浮窗：支持 OCR、表格提 CSV、翻译与跨插件生态动作。',
      },
      en: {
        title: 'Snap Pilot',
        description:
          'Lightweight native macOS screenshot, annotation, floating pinboard, and instant AI action hub with OCR, CSV extraction, translation, and cross-app actions.',
      },
    },
  },
  {
    appId: 'flow-pilot',
    packageName: 'dsh-app-flow-pilot',
    locale: {
      zh: {
        title: '智流',
        description:
          '面向 macOS 的可视化并行 DAG 自动化工作台：一句话生成工作流，融合 CUA 桌面操控、Agent 执行、定时巡检与批处理。',
      },
      en: {
        title: 'Flow Pilot',
        description:
          'Visual parallel DAG automation studio for macOS: generate workflows from a prompt with CUA desktop actions, DSH Agent steps, schedules, and CSV batch runs.',
      },
    },
  },
  {
    appId: 'rehearsal-coach',
    packageName: 'dsh-app-rehearsal-coach',
    locale: {
      zh: {
        title: '实战演练',
        description:
          '面向模拟面试、PPT 演讲彩排与汇报谈判的全场景语音教练：支持实时语音打断、CUA 幻灯片跟随与演后 GenUI 五维评分卡。',
      },
      en: {
        title: 'Rehearsal Coach',
        description:
          'Voice-first coach for mock interviews, PPT/Keynote rehearsals with CUA slide sync, and high-stakes pitches, complete with GenUI 5-dimension scorecards.',
      },
    },
  },
]

function shouldExcludePath(relPath, { ignoreUiDist = false } = {}) {
  if (!relPath) return false
  const parts = relPath.split(/[\\/]+/)
  for (const part of parts) {
    if (EXCLUDED_TOP_OR_NESTED_DIRS.has(part)) return true
    if (part === '.DS_Store' || part.endsWith('.log')) return true
  }
  if (ignoreUiDist && parts.length >= 2 && parts[0] === 'ui' && parts[1] === 'dist') {
    return true
  }
  return false
}

function collectFiles(rootDir, { ignoreUiDist = false } = {}) {
  const files = []
  if (!existsSync(rootDir)) return files
  const walk = (dir) => {
    const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    )
    for (const entry of entries) {
      const full = join(dir, entry.name)
      const rel = relative(rootDir, full).split(sep).join('/')
      if (shouldExcludePath(rel, { ignoreUiDist })) continue
      if (entry.isDirectory()) {
        walk(full)
      } else if (entry.isFile()) {
        files.push(rel)
      }
    }
  }
  walk(rootDir)
  return files
}

function renderPackageJson(spec, manifest) {
  const version = typeof manifest.version === 'string' && manifest.version.trim()
    ? manifest.version.trim()
    : '1.0.0'
  const pkg = {
    name: spec.packageName,
    version,
    type: 'module',
    description: spec.locale.zh.description,
    license: 'MIT',
    homepage: 'https://github.com/omdsh-dev/dsh-app-center#readme',
    bugs: {
      url: 'https://github.com/omdsh-dev/dsh-app-center/issues',
    },
    repository: {
      type: 'git',
      url: 'git+https://github.com/omdsh-dev/dsh-app-center.git',
      directory: `packages/apps/${spec.packageName}`,
    },
    keywords: [
      'dsh',
      'dsh-plugin',
      'dsh-app',
      'deepseek-harness',
      'deepseek-harness-plugin',
      'dsh-app-center',
      'macos',
      spec.appId,
    ],
    publishConfig: {
      registry: 'https://registry.npmjs.org/',
      access: 'public',
    },
    engines: {
      node: '>=22',
      dsh: '^0.4.0-rc.1',
    },
    exports: {
      '.': './index.js',
      './client': './client.js',
      './icon': './icon.svg',
      './locale/*.json': './locale/*.json',
      './package.json': './package.json',
    },
    files: [
      'index.js',
      'client.js',
      'cordis.patch.yml',
      'icon.svg',
      'locale/*.json',
      'app',
    ],
    dsh: {
      manifestVersion: 1,
      bundle: {
        patch: './cordis.patch.yml',
        platforms: ['darwin'],
      },
      client: {
        platform: 'web',
        immediately: true,
        inject: [
          '@deepseek-ai/dsh-client-ui-slots',
          '@deepseek-ai/dsh-client-locale',
          '@deepseek-ai/dsh-typert-registry',
        ],
      },
    },
    dependencies: {
      'dsh-app-center': '^0.10.0',
    },
  }
  return JSON.stringify(pkg, null, 2) + '\n'
}

function renderCordisPatch(spec) {
  return `# ${spec.packageName} bundle patch (macOS DSH Desktop 0.4.0-rc.1).
# Mounts singleton dsh-app-center base rows (deduplicated cleanly by row id in Cordis Loader)
# plus this APP plugin's own row so installing this plugin standalone brings up App Center base.

- id: ui-user-questions
  disabled: true

- insert:
    - id: dsh-better-ptc
      name: dsh-better-ptc

    - id: dsh-better-ask-user
      name: dsh-better-ask-user

    - id: genui
      name: '@changfenhuang/dsh-genui'

    - id: timeline-experimental
      name: '@deepseek-ai/dsh-timeline'

    - id: speech-to-text
      name: '@deepseek-ai/dsh-experimental-speech-to-text'
      config:
        defaultProvider: deepseek-asr
        autoOrder:
          - deepseek-asr
          - sensevoice-local
    - id: speech-to-text-deepseek
      name: '@deepseek-ai/dsh-speech-to-text-deepseek'
    - id: api-speech-to-text
      name: '@deepseek-ai/dsh-experimental-api-speech-to-text'
    - id: ui-voice-input
      name: '@deepseek-ai/dsh-experimental-client-ui-voice-input'

    - id: text-to-speech
      name: '@deepseek-ai/dsh-text-to-speech'
      config:
        defaultProvider: deepseek-tts
    - id: text-to-speech-deepseek
      name: '@deepseek-ai/dsh-text-to-speech-deepseek'
    - id: read-aloud
      name: '@deepseek-ai/dsh-read-aloud'
    - id: ui-read-aloud
      name: '@deepseek-ai/dsh-client-ui-read-aloud'

    - id: app-center
      name: dsh-app-center

    - id: app-${spec.appId}
      name: ${spec.packageName}
`
}

function renderHostEntry(spec, manifest) {
  const version = typeof manifest.version === 'string' && manifest.version.trim()
    ? manifest.version.trim()
    : '1.0.0'
  const appName = typeof manifest.name === 'string' && manifest.name.trim()
    ? manifest.name.trim()
    : spec.locale.zh.title
  return `import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: ${JSON.stringify(spec.packageName)},
  appId: ${JSON.stringify(spec.appId)},
  appDir: new URL('./app', import.meta.url),
  version: ${JSON.stringify(version)},
  name: ${JSON.stringify(appName)},
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
`
}

function renderClientEntry(spec, manifest) {
  const title = typeof manifest.name === 'string' && manifest.name.trim()
    ? manifest.name.trim()
    : spec.locale.zh.title
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(spec.packageName)},
  factory() {
    return {
      name: ${JSON.stringify(spec.packageName)},
      inject: ['slots', 'locale'],
      apply(ctx) {
        if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') {
          return
        }
        ctx.inject?.(['appCenterClient'], (acCtx) => {
          const client = typeof acCtx.get === 'function' ? acCtx.get('appCenterClient') : acCtx.appCenterClient
          if (typeof client?.registerAppPluginBundleConfig === 'function') {
            acCtx.effect(() =>
              client.registerAppPluginBundleConfig({
                packageName: ${JSON.stringify(spec.packageName)},
                appId: ${JSON.stringify(spec.appId)},
                title: ${JSON.stringify(title)},
              }),
            )
          }
        })
      },
    }
  },
})
`
}

function renderLocaleJson(meta) {
  return JSON.stringify({ meta }, null, 2) + '\n'
}

function writeIfChanged(filePath, content) {
  mkdirSync(dirname(filePath), { recursive: true })
  const nextBuf = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8')
  if (existsSync(filePath)) {
    const prevBuf = readFileSync(filePath)
    if (prevBuf.equals(nextBuf)) return false
  }
  writeFileSync(filePath, nextBuf)
  return true
}

function syncOneApp(spec) {
  const srcDir = join(BUILTIN_APPS_DIR, spec.appId)
  const manifestPath = join(srcDir, 'app.json')
  if (!existsSync(manifestPath)) {
    throw new Error(`Missing source manifest: ${manifestPath}`)
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  const iconRel = existsSync(join(srcDir, 'icon.svg'))
    ? 'icon.svg'
    : typeof manifest.icon === 'string' && manifest.icon.trim()
      ? manifest.icon.trim()
      : 'icon.svg'
  const srcIconPath = join(srcDir, iconRel)
  if (!existsSync(srcIconPath)) {
    throw new Error(`Missing source icon: ${srcIconPath}`)
  }

  const pkgDir = join(PACKAGES_APPS_DIR, spec.packageName)
  mkdirSync(pkgDir, { recursive: true })
  mkdirSync(join(pkgDir, 'locale'), { recursive: true })

  writeIfChanged(join(pkgDir, 'package.json'), renderPackageJson(spec, manifest))
  writeIfChanged(join(pkgDir, 'cordis.patch.yml'), renderCordisPatch(spec))
  writeIfChanged(join(pkgDir, 'index.js'), renderHostEntry(spec, manifest))
  writeIfChanged(join(pkgDir, 'client.js'), renderClientEntry(spec, manifest))
  writeIfChanged(join(pkgDir, 'locale', 'zh.json'), renderLocaleJson(spec.locale.zh))
  writeIfChanged(join(pkgDir, 'locale', 'en.json'), renderLocaleJson(spec.locale.en))
  writeIfChanged(join(pkgDir, 'icon.svg'), readFileSync(srcIconPath))

  const appDestDir = join(pkgDir, 'app')
  rmSync(appDestDir, { recursive: true, force: true })
  mkdirSync(appDestDir, { recursive: true })

  cpSync(srcDir, appDestDir, {
    recursive: true,
    force: true,
    preserveTimestamps: true,
    filter: (src) => {
      const rel = relative(srcDir, src).split(sep).join('/')
      return !shouldExcludePath(rel)
    },
  })

  const syncedCount = collectFiles(appDestDir).length
  console.log(
    `[sync-app-packages] synced ${spec.packageName}@${manifest.version} (${syncedCount} app files)`,
  )
}

function checkOneApp(spec, errors) {
  const srcDir = join(BUILTIN_APPS_DIR, spec.appId)
  const pkgDir = join(PACKAGES_APPS_DIR, spec.packageName)
  const manifestPath = join(srcDir, 'app.json')
  if (!existsSync(manifestPath)) {
    errors.push(`Missing source manifest: builtin-apps/${spec.appId}/app.json`)
    return
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  if (manifest.packageName !== spec.packageName) {
    errors.push(
      `builtin-apps/${spec.appId}/app.json packageName must be "${spec.packageName}" (got "${manifest.packageName}")`,
    )
  }
  const iconRel = existsSync(join(srcDir, 'icon.svg'))
    ? 'icon.svg'
    : typeof manifest.icon === 'string' && manifest.icon.trim()
      ? manifest.icon.trim()
      : 'icon.svg'
  const srcIconPath = join(srcDir, iconRel)

  const expectedTextFiles = {
    'package.json': renderPackageJson(spec, manifest),
    'cordis.patch.yml': renderCordisPatch(spec),
    'index.js': renderHostEntry(spec, manifest),
    'client.js': renderClientEntry(spec, manifest),
    'locale/zh.json': renderLocaleJson(spec.locale.zh),
    'locale/en.json': renderLocaleJson(spec.locale.en),
  }

  for (const [rel, expected] of Object.entries(expectedTextFiles)) {
    const abs = join(pkgDir, rel)
    if (!existsSync(abs)) {
      errors.push(`Missing ${spec.packageName}/${rel}`)
      continue
    }
    const actual = readFileSync(abs, 'utf8')
    if (actual !== expected) {
      errors.push(`Drift detected in packages/apps/${spec.packageName}/${rel} (run node scripts/sync-app-packages.mjs)`)
    }
  }

  // Verify icon.svg exact match
  const pkgIconPath = join(pkgDir, 'icon.svg')
  if (!existsSync(pkgIconPath)) {
    errors.push(`Missing packages/apps/${spec.packageName}/icon.svg`)
  } else if (existsSync(srcIconPath) && !readFileSync(pkgIconPath).equals(readFileSync(srcIconPath))) {
    errors.push(`Drift detected in packages/apps/${spec.packageName}/icon.svg vs builtin-apps/${spec.appId}/${iconRel}`)
  }

  // Syntax-check index.js and client.js
  for (const jsFile of ['index.js', 'client.js']) {
    const abs = join(pkgDir, jsFile)
    if (!existsSync(abs)) continue
    const res = spawnSync(process.execPath, ['--check', abs], { encoding: 'utf8' })
    if (res.status !== 0) {
      errors.push(`Syntax error in packages/apps/${spec.packageName}/${jsFile}: ${(res.stderr || res.stdout || '').trim()}`)
    }
  }

  // Compare app/ payload against builtin-apps/<id>/
  const srcHasUiDist = existsSync(join(srcDir, 'ui', 'dist'))
  const ignoreUiDist = !srcHasUiDist
  const srcFiles = collectFiles(srcDir, { ignoreUiDist })
  const destDir = join(pkgDir, 'app')
  const destFiles = collectFiles(destDir, { ignoreUiDist })

  const srcSet = new Set(srcFiles)
  const destSet = new Set(destFiles)
  for (const rel of srcFiles) {
    if (!destSet.has(rel)) {
      errors.push(`Missing synced file packages/apps/${spec.packageName}/app/${rel}`)
    } else {
      const a = readFileSync(join(srcDir, rel))
      const b = readFileSync(join(destDir, rel))
      if (!a.equals(b)) {
        errors.push(`Content drift in packages/apps/${spec.packageName}/app/${rel}`)
      }
    }
  }
  for (const rel of destFiles) {
    if (!srcSet.has(rel)) {
      errors.push(`Extra stale file in packages/apps/${spec.packageName}/app/${rel}`)
    }
  }
}

if (CHECK_ONLY) {
  const errors = []
  for (const spec of FLAGSHIP_APPS) {
    checkOneApp(spec, errors)
  }
  if (errors.length > 0) {
    console.error(`[sync-app-packages] check FAILED (${errors.length} issue(s)):`)
    for (const err of errors) console.error(` - ${err}`)
    process.exit(1)
  }
  console.log(`[sync-app-packages] check PASSED: all ${FLAGSHIP_APPS.length} app packages are in sync.`)
} else {
  for (const spec of FLAGSHIP_APPS) {
    syncOneApp(spec)
  }
  console.log(`[sync-app-packages] Done: synced ${FLAGSHIP_APPS.length} app packages cleanly.`)
}
