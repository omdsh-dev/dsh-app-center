/**
 * Static consistency & constraint checker for dsh-app-center.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
let passed = 0

function check(condition, message) {
  if (condition) {
    passed += 1
    return true
  }
  failures.push(message)
  return false
}

function read(relativePath) {
  return readFileSync(join(root, relativePath), 'utf8')
}

function readJson(relativePath) {
  try {
    return JSON.parse(read(relativePath))
  } catch (error) {
    check(false, relativePath + ' is valid JSON: ' + error.message)
    return undefined
  }
}

function resolveExportDefault(entry) {
  if (typeof entry === 'string') return entry
  if (entry && typeof entry === 'object' && typeof entry.default === 'string') return entry.default
  return undefined
}

const requiredFiles = [
  'README.md',
  'AGENTS.md',
  'package.json',
  'tsconfig.json',
  'tsconfig.host.json',
  'tsconfig.client.json',
  'cordis.patch.yml',
  'index.js',
  'app-plugin.js',
  'client.js',
  'build-panel.js',
  'typert.host.js',
  'typert.remote-client.js',
  'icon.svg',
  'locale/en.json',
  'locale/zh.json',
  'docs/README.md',
  'docs/product.md',
  'docs/architecture.md',
  'docs/app-format.md',
  'docs/roadmap.md',
  'prompts/ordinary-user.md',
  'prompts/professional-user.md',
  'src/shared/types.ts',
  'src/shared/json-schema-zod.ts',
  'src/shared/schemas.ts',
  'src/shared/typert.ts',
  'src/host/index.ts',
  'src/host/services.ts',
  'src/host/app-capabilities.ts',
  'src/host/plugin-sync.ts',
  'src/host/app-plugin.ts',
  'src/host/registry.ts',
  'src/host/packager.ts',
  'src/host/bridge.ts',
  'src/host/bridge-system.ts',
  'src/host/builtins.ts',
  'src/host/helper-manager.ts',
  'src/host/installer.ts',
  'src/host/presets.ts',
  'src/host/permissions.ts',
  'src/host/visual-files.ts',
  'src/host/voice-setup.ts',
  'src/host/live-activity.ts',
  'src/host/diagnostics.ts',
  'src/client/contract/slots.ts',
  'src/client/store.ts',
  'src/client/SettingsRowEntry.tsx',
  'sdk/dsh-ui.css',
  'sdk/dsh-ui.js',
  'sdk/dsh-quick-edit.js',
  'skills/dsh-app-builder/SKILL.md',
  'skills/dsh-app-builder/scripts/init-app.mjs',
  'skills/dsh-app-builder/references/01-windows-and-frameless.md',
  'skills/dsh-app-builder/references/02-files-and-components.md',
  'skills/dsh-app-builder/references/03-ai-voice-and-quick-edit.md',
  'skills/dsh-app-builder/references/04-uiux-and-interaction-patterns.md',
  'skills/dsh-app-builder/references/05-builtin-reference-samples.md',
  'skills/uiux-design/SKILL.md',
  'skills/uiux-design/assets/tokens.css',
  'skills/uiux-design/references/01-visual-language.md',
  'skills/uiux-design/references/02-layout.md',
  'skills/uiux-design/references/03-components.md',
  'skills/uiux-design/references/04-data-and-ai-patterns.md',
  'skills/uiux-design/references/05-motion-and-visual-engines.md',
  'skills/uiux-design/references/06-patterns-and-audit.md',
  'templates/app/AGENTS.md',
  'templates/app/README.md',
  'templates/app/app.json',
  'templates/app/docs/README.md',
  'templates/app/icon.svg',
  'templates/app/ui/index.html',
  'templates/app/ui/floating.html',
  'native/AppCenterShell.swift',
  'native/AppCenterHelper.swift',
  'native/build.sh',
  'native/bin/dsh-app-shell',
  'native/bin/dsh-app-shell.sha256',
  'native/bin/dsh-app-helper',
  'native/bin/dsh-app-helper.sha256',
  'scripts/build.mjs',
  'scripts/check.mjs',
  'scripts/package-app.mjs',
  'scripts/apps.mjs',
]
for (const file of requiredFiles) {
  check(existsSync(join(root, file)), 'missing required file: ' + file)
}

check(!existsSync(join(root, 'src/host/rpc.ts')), 'legacy src/host/rpc.ts must be removed (migrated to native Typert services)')

/* ---------------- package.json ---------------- */
const pkg = readJson('package.json')
if (pkg !== undefined) {
  check(pkg.name === 'dsh-app-center', 'package.json name must be dsh-app-center')
  check(pkg.type === 'module', 'package.json must use type: module')
  check(typeof pkg.engines?.dsh === 'string' && pkg.engines.dsh.includes('0.4.0-rc.1'), 'package.json engines.dsh must target 0.4.0-rc.1')
  check(pkg.peerDependencies?.['@deepseek-ai/cordis'] === '~4.3.0', 'package.json peerDependencies["@deepseek-ai/cordis"] must be ~4.3.0')
  check(pkg.dsh?.manifestVersion === 1, 'package.json must declare dsh.manifestVersion: 1')
  check(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'dsh.bundle.patch must point to ./cordis.patch.yml')
  check(
    JSON.stringify(pkg.dsh?.bundle?.platforms) === JSON.stringify(['darwin']),
    'dsh.bundle.platforms must be exactly [darwin]',
  )
  check(pkg.dsh?.client?.platform === 'web', 'dsh.client.platform must be web')
  check(pkg.dsh?.client?.immediately === true, 'dsh.client.immediately must be true')
  for (const dep of [
    '@deepseek-ai/dsh-typert-registry',
    '@deepseek-ai/dsh-client-ui-slots',
    '@deepseek-ai/dsh-client-locale',
    '@deepseek-ai/dsh-client-ui-sidebar',
    '@deepseek-ai/dsh-client-ui-layout',
    '@deepseek-ai/dsh-client-ui-workspace',
    '@deepseek-ai/dsh-api-session-controller',
    '@deepseek-ai/dsh-api-gateway',
    '@deepseek-ai/dsh-api-remotes',
    '@deepseek-ai/dsh-client-connection',
  ]) {
    check(pkg.dsh?.client?.inject?.includes(dep), 'dsh.client.inject must include ' + dep)
  }

  const exportTargets = {
    '.': './index.js',
    './client': './client.js',
    './app-plugin': './app-plugin.js',
    './typert': './typert.host.js',
    './remote': './typert.remote-client.js',
    './icon': './icon.svg',
    './package.json': './package.json',
  }
  for (const [key, target] of Object.entries(exportTargets)) {
    const actual = resolveExportDefault(pkg.exports?.[key])
    check(actual === target, 'package.json export ' + key + ' must point to ' + target + ' (got ' + actual + ')')
    check(existsSync(join(root, target)), 'export target missing: ' + target)
  }
  check(Boolean(pkg.exports?.['./types']), 'package.json must export ./types')
  check(pkg.exports?.['./locale/*.json'] === './locale/*.json', 'package.json must export ./locale/*.json')
  check(Array.isArray(pkg.files), 'package.json must declare files')
  for (const entry of [
    'index.js',
    'client.js',
    'build-panel.js',
    'typert.host.js',
    'typert.remote-client.js',
    'cordis.patch.yml',
    'icon.svg',
    'locale/*.json',
    'native/bin/dsh-app-shell',
    'native/bin/dsh-app-shell.sha256',
    'native/bin/dsh-app-helper',
    'native/bin/dsh-app-helper.sha256',
    'packages/apps/dsh-app-*/app/app.json',
    'packages/apps/dsh-app-*/app/src/**',
    'packages/apps/dsh-app-*/app/handlers/**',
    'sdk',
    'skills',
    'docs',
    'prompts',
    'templates',
    'scripts',
    'README.md',
    'AGENTS.md',
  ]) {
    check(pkg.files?.includes(entry), 'package.json files must include ' + entry)
  }
}

/* ---------------- cordis.patch.yml ---------------- */
const patchRaw = read('cordis.patch.yml')
const patch = patchRaw.replace(/^\s*#.*$/gm, '')
check(/^-\s+insert:/m.test(patch), 'cordis.patch.yml must contain an insert entry')
check(/^\s+- id:\s*app-center\s*$/m.test(patch), 'cordis.patch.yml must insert id app-center')
check(/^\s+name:\s*dsh-app-center\s*$/m.test(patch), 'cordis.patch.yml must insert name dsh-app-center')
check(/^[ \t]+- id:\s*app-center-better-ptc\s*$/m.test(patch), 'cordis.patch.yml must insert namespaced app-center-better-ptc')
check(/^[ \t]+- id:\s*app-center-better-ask-user\s*$/m.test(patch), 'cordis.patch.yml must insert namespaced app-center-better-ask-user')
check(
  /^[ \t]+- id:\s*app-center-genui\s*$/m.test(patch) && /name:\s*['"]?@changfenhuang\/dsh-genui['"]?/.test(patch),
  'cordis.patch.yml must insert namespaced app-center-genui (@changfenhuang/dsh-genui)',
)
const insertSectionIdx = patch.search(/^-\s+insert:\s*$/m)
const insertSection = insertSectionIdx >= 0 ? patch.slice(insertSectionIdx) : ''
check(
  !/^[ \t]+- id:\s*(dsh-better-ptc|dsh-better-ask-user|genui)\s*$/m.test(insertSection),
  'cordis.patch.yml must namespace companion rows (app-center-*) to avoid bundle-in-use collision with standalone plugins',
)
check(
  (insertSection.match(/ctx\.get\('loader'\)\?\.root\?\.data/g) || []).length >= 3,
  'cordis.patch.yml companion rows must use disabled: !!js yield-to-standalone guards',
)
check(
  !/^[ \t]+- id:\s*(timeline-experimental|speech-to-text|speech-to-text-deepseek|api-speech-to-text|ui-voice-input|text-to-speech|text-to-speech-deepseek|read-aloud|ui-read-aloud)\s*$/m.test(insertSection),
  'cordis.patch.yml must NOT insert official DSH built-in bundle rows (timeline/STT/TTS) to prevent bundle-in-use uninstall lockups',
)
check(/^\s+- id:\s*preset-app-center-ordinary\s*$/m.test(patch), 'cordis.patch.yml must insert preset-app-center-ordinary')
check(/^\s+- id:\s*preset-app-center-professional\s*$/m.test(patch), 'cordis.patch.yml must insert preset-app-center-professional')
check(/^\s+id:\s*app-center-ordinary\s*$/m.test(patch), 'cordis.patch.yml must define preset id app-center-ordinary')
check(/^\s+id:\s*app-center-professional\s*$/m.test(patch), 'cordis.patch.yml must define preset id app-center-professional')

// Both presets must keep PTC + progress-updates + todo + goal + ask-user + visual-mode and strip ONLY planning & tool-schedule (plus removed 0.3.x workflow/delegation)
const presetCount = (patch.match(/name:\s*['"]?@deepseek-ai\/dsh-agent-preset['"]?/g) || []).length
check(presetCount === 2, 'cordis.patch.yml must declare exactly 2 agent presets (ordinary & professional)')
check((patch.match(/@deepseek-ai\/dsh-progress-updates/g) || []).length === 2, 'both presets must include @deepseek-ai/dsh-progress-updates (0.4.0-rc.1 ptc.patch.yml baseline)')
check((patch.match(/@deepseek-ai\/dsh-tool-registry-ptc/g) || []).length === 2, 'both presets must keep tool-registry-ptc')
check((patch.match(/@deepseek-ai\/dsh-tool-todo/g) || []).length === 2, 'both presets must keep tool-todo for Timeline')
check((patch.match(/@deepseek-ai\/dsh-tool-goal/g) || []).length === 2, 'both presets must keep tool-goal')
check((patch.match(/dsh-better-ask-user\/visual-mode/g) || []).length === 2, 'both presets must mount dsh-better-ask-user/visual-mode')
check((patch.match(/resolve\('dsh-app-center\/package\.json'\)\), 'skills'\)/g) || []).length === 2, 'both creation presets must mount plugin-local skills/uiux-design customSkillDirs')
check(
  /^-\s+id:\s*speech-to-text\s*$/m.test(patch) && /defaultProvider:\s*deepseek-asr/.test(patch),
  'cordis.patch.yml must provide top-level config-only override for remote STT (deepseek-asr)',
)
check(
  /^-\s+id:\s*text-to-speech\s*$/m.test(patch) && /defaultProvider:\s*deepseek-tts/.test(patch),
  'cordis.patch.yml must provide top-level config-only override for remote TTS (deepseek-tts)',
)
check(!patch.includes('tool-schedule'), 'creation presets must strip tool-schedule')
check(!patch.includes('dsh-plan-mode') && !/^\s+- id:\s*planning\s*$/m.test(patch), 'creation presets must strip planning / plan-mode')
check(
  !patch.includes('dsh-workflow-ptc') && !patch.includes('dsh-tool-workflow') && !patch.includes('workflowEngine'),
  'cordis.patch.yml must not reference removed 0.3.x workflow-ptc / tool-workflow / workflowEngine entries',
)
check(
  /^\s*-\s+id:\s*ui-user-questions\b[\s\S]*?^\s*disabled:\s*true\b/m.test(patch),
  'cordis.patch.yml must disable base ui-user-questions (avoiding duplicate slot registration & FIFO starvation; dsh-better-ask-user handles out-of-scope vanilla fallback)',
)

/* ---------------- Submodules (.gitmodules), dsh-app-center-ui & Standalone App Packages ---------------- */
if (existsSync(join(root, '.gitmodules'))) {
  const gm = read('.gitmodules')
  check(gm.includes('packages/dsh-better-ptc'), '.gitmodules must declare packages/dsh-better-ptc')
  check(gm.includes('packages/dsh-better-ask-user'), '.gitmodules must declare packages/dsh-better-ask-user')
}
check(!existsSync(join(root, 'builtin-apps')), 'duplicate builtin-apps/ directory must be removed (packages/apps/dsh-app-* is the single source of truth)')
{
  const uiPkg = readJson('packages/dsh-app-ui/package.json')
  if (uiPkg) {
    check(uiPkg.name === 'dsh-app-center-ui', 'packages/dsh-app-ui/package.json name must be dsh-app-center-ui')
    check(uiPkg.publishConfig?.access === 'public', 'packages/dsh-app-ui publishConfig.access must be public')
  }
}

const packageAppsRoot = join(root, 'packages/apps')
if (existsSync(packageAppsRoot)) {
  for (const entry of readdirSync(packageAppsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || !entry.name.startsWith('dsh-app-')) continue
    const pkgRel = `packages/apps/${entry.name}`
    const relDir = `${pkgRel}/app`
    const appDirAbs = join(root, relDir)
    const pkgJson = readJson(`${pkgRel}/package.json`)
    if (pkgJson) {
      check(pkgJson.name === entry.name, `${pkgRel}/package.json name must equal directory name "${entry.name}"`)
      check(pkgJson.dsh?.manifestVersion === 1, `${pkgRel}/package.json must declare dsh.manifestVersion: 1`)
      check(
        JSON.stringify(pkgJson.dsh?.bundle?.platforms) === JSON.stringify(['darwin']),
        `${pkgRel}/package.json dsh.bundle.platforms must be ["darwin"]`,
      )
      check(
        typeof pkgJson.dependencies?.['dsh-app-center'] === 'string' &&
          !/^(workspace:|file:|link:)/.test(pkgJson.dependencies['dsh-app-center']),
        `${pkgRel}/package.json must depend on published semver dsh-app-center (no workspace:/file:/link:)`,
      )
      for (const reqFile of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json']) {
        check(existsSync(join(root, pkgRel, reqFile)), `${pkgRel} missing required file ${reqFile}`)
      }
      const subPatchPath = join(root, pkgRel, 'cordis.patch.yml')
      if (existsSync(subPatchPath)) {
        const subPatch = readFileSync(subPatchPath, 'utf8').replace(/^\s*#.*$/gm, '')
        const appIdFromPkg = entry.name.slice('dsh-app-'.length)
        const insertedIds = [...subPatch.matchAll(/^\s+- id:\s*([^\s#]+)\s*$/gm)].map((m) => m[1])
        const insertedNames = [...subPatch.matchAll(/^\s+name:\s*['"]?([^\s'"#]+)['"]?\s*$/gm)].map((m) => m[1])
        check(
          insertedIds.length === 1 &&
            insertedIds[0] === `app-${appIdFromPkg}` &&
            insertedNames.length === 1 &&
            insertedNames[0] === entry.name,
          `${pkgRel}/cordis.patch.yml must declare ONLY its own single row (id: app-${appIdFromPkg}, name: ${entry.name}) to prevent bundle-in-use uninstall lockups`,
        )
        check(
          !/\b(app-center|dsh-app-center|dsh-better-ptc|dsh-better-ask-user|dsh-genui|timeline-experimental|speech-to-text|text-to-speech|ui-user-questions)\b/.test(subPatch),
          `${pkgRel}/cordis.patch.yml must NOT duplicate dsh-app-center or shared/official bundle rows`,
        )
      }
      for (const jsFile of ['index.js', 'client.js']) {
        const abs = join(root, pkgRel, jsFile)
        if (!existsSync(abs)) continue
        const res = spawnSync(process.execPath, ['--check', abs], { encoding: 'utf8' })
        check(res.status === 0, `node --check failed for ${pkgRel}/${jsFile}: ${(res.stderr || res.stdout || '').trim()}`)
      }
    }
    const mPath = join(appDirAbs, 'app.json')
    if (!existsSync(mPath)) {
      check(false, `missing ${relDir}/app.json`)
      continue
    }
    const bm = readJson(`${relDir}/app.json`)
    if (bm) {
      check(bm.schemaVersion === 2, `${relDir}/app.json must be schemaVersion 2`)
      check(bm.packageName === entry.name, `${relDir}/app.json packageName must be "${entry.name}"`)
      if (pkgJson) {
        check(pkgJson.version === bm.version, `${pkgRel}/package.json version (${pkgJson.version}) must match ${relDir}/app.json (${bm.version})`)
      }
      check(
        bm.displayMode === 'sidebar' ||
          bm.displayMode === 'app' ||
          bm.displayMode === 'both' ||
          bm.displayMode === 'floating',
        `${relDir}/app.json must declare a valid displayMode`,
      )
      check(typeof bm.hasMainView === 'boolean', `${relDir}/app.json must declare boolean hasMainView`)
      check(existsSync(join(appDirAbs, bm.icon || 'icon.svg')), `${relDir} icon must exist`)
      check(existsSync(join(appDirAbs, 'src')), `${relDir}/src directory must exist`)
      const hasHtmlEntry =
        existsSync(join(appDirAbs, 'ui/index.html')) ||
        existsSync(join(appDirAbs, 'ui/floating.html'))
      check(hasHtmlEntry, `${relDir} must include ui/index.html or ui/floating.html`)
    }
  }
}

/* ---------------- Reference Per-APP Capabilities (knowledge-studio) ---------------- */
{
  const ksManifest = readJson('packages/apps/dsh-app-knowledge-studio/app/app.json')
  const actions = Array.isArray(ksManifest?.provides?.actions) ? ksManifest.provides.actions : []
  check(actions.length >= 2, 'packages/apps/dsh-app-knowledge-studio/app/app.json must declare provides.actions (searchNotes & openNote)')
  const searchNotes = actions.find((a) => a?.name === 'searchNotes')
  const openNote = actions.find((a) => a?.name === 'openNote')
  check(
    searchNotes?.mode === 'headless' &&
      searchNotes?.readOnly === true &&
      searchNotes?.handler === 'handlers/search-notes.mjs' &&
      typeof searchNotes?.inputSchema === 'object',
    'knowledge-studio searchNotes must be headless, readOnly: true, with handlers/search-notes.mjs and inputSchema',
  )
  check(
    openNote?.mode === 'ui-rpc' &&
      openNote?.wakeMode === 'auto' &&
      openNote?.readOnly === false &&
      typeof openNote?.inputSchema === 'object',
    'knowledge-studio openNote must be ui-rpc, wakeMode: auto, readOnly: false, with inputSchema',
  )
  const searchHandlerRel = 'packages/apps/dsh-app-knowledge-studio/app/handlers/search-notes.mjs'
  check(existsSync(join(root, searchHandlerRel)), 'missing headless handler: ' + searchHandlerRel)
  if (existsSync(join(root, searchHandlerRel))) {
    const res = spawnSync(process.execPath, ['--check', join(root, searchHandlerRel)], { encoding: 'utf8' })
    check(res.status === 0, 'node --check failed for ' + searchHandlerRel + ': ' + (res.stderr || res.stdout || 'unknown error'))
  }
  const saveNote = actions.find((a) => a?.name === 'saveNote')
  check(
    Boolean(saveNote) &&
      Array.isArray(saveNote.uiContexts) &&
      saveNote.uiContexts.includes('screenshot') &&
      Boolean(saveNote.screenshotMeta?.label) &&
      saveNote.screenshotMeta?.imageParam === 'source' &&
      saveNote.screenshotMeta?.textParam === 'content',
    'knowledge-studio saveNote must declare uiContexts: ["screenshot"] and screenshotMeta (imageParam: source, textParam: content)',
  )
}

/* ---------------- Reference Per-APP Capabilities (paper-reader) ---------------- */
{
  const prManifest = readJson('packages/apps/dsh-app-paper-reader/app/app.json')
  const actions = Array.isArray(prManifest?.provides?.actions) ? prManifest.provides.actions : []
  check(
    actions.length >= 5,
    'packages/apps/dsh-app-paper-reader/app/app.json must declare provides.actions (searchPapers, getPaperDetails, addPaper, openPaper, discoverPapers)',
  )

  const expectedPaperActions = [
    {
      name: 'searchPapers',
      mode: 'headless',
      readOnly: true,
      handler: 'handlers/search-papers.mjs',
      runtimeToolName: 'paper_reader_search_papers',
    },
    {
      name: 'getPaperDetails',
      mode: 'headless',
      readOnly: true,
      handler: 'handlers/get-paper-details.mjs',
      runtimeToolName: 'paper_reader_get_paper',
    },
    {
      name: 'addPaper',
      mode: 'headless',
      readOnly: false,
      handler: 'handlers/add-paper.mjs',
      runtimeToolName: 'paper_reader_add_paper',
    },
    {
      name: 'openPaper',
      mode: 'ui-rpc',
      readOnly: false,
      wakeMode: 'auto',
      runtimeToolName: 'paper_reader_open_paper',
    },
    {
      name: 'discoverPapers',
      mode: 'headless',
      readOnly: true,
      handler: 'handlers/discover-papers.mjs',
      runtimeToolName: 'paper_reader_discover_papers',
    },
  ]

  for (const spec of expectedPaperActions) {
    const found = actions.find((a) => a?.name === spec.name)
    check(
      Boolean(found) &&
        found.mode === spec.mode &&
        found.readOnly === spec.readOnly &&
        found.exposeToSelfRuntime === true &&
        found.runtimeToolName === spec.runtimeToolName &&
        found.allowOtherApps === true &&
        found.allowDsh === false &&
        found.allowPlugins === true &&
        typeof found.inputSchema === 'object' &&
        (spec.handler ? found.handler === spec.handler : true) &&
        (spec.wakeMode ? found.wakeMode === spec.wakeMode : true),
      `paper-reader ${spec.name} capability declaration must match expected mode/flags/handler/schema`,
    )
    if (spec.handler) {
      const handlerRel = `packages/apps/dsh-app-paper-reader/app/${spec.handler}`
      check(existsSync(join(root, handlerRel)), 'missing headless handler: ' + handlerRel)
      if (existsSync(join(root, handlerRel))) {
        const res = spawnSync(process.execPath, ['--check', join(root, handlerRel)], { encoding: 'utf8' })
        check(res.status === 0, 'node --check failed for ' + handlerRel + ': ' + (res.stderr || res.stdout || 'unknown error'))
      }
    }
  }

  const sharedHelperRel = 'packages/apps/dsh-app-paper-reader/app/handlers/_shared.mjs'
  if (existsSync(join(root, sharedHelperRel))) {
    const res = spawnSync(process.execPath, ['--check', join(root, sharedHelperRel)], { encoding: 'utf8' })
    check(res.status === 0, 'node --check failed for ' + sharedHelperRel + ': ' + (res.stderr || res.stdout || 'unknown error'))
  }
  const addPaper = actions.find((a) => a?.name === 'addPaper')
  check(
    Boolean(addPaper) &&
      Array.isArray(addPaper.uiContexts) &&
      addPaper.uiContexts.includes('screenshot') &&
      Boolean(addPaper.screenshotMeta?.label) &&
      addPaper.screenshotMeta?.imageParam === 'source' &&
      addPaper.screenshotMeta?.textParam === 'title',
    'paper-reader addPaper must declare uiContexts: ["screenshot"] and screenshotMeta (imageParam: source, textParam: title)',
  )
}

/* ---------------- 4 Flagship Apps (live-island, snap-pilot, flow-pilot, rehearsal-coach) ---------------- */
{
  const newBuiltins = [
    {
      id: 'live-island',
      allowedDisplayModes: ['floating', 'sidebar'],
      expectedCuaPolicy: 'ask',
      actions: [
        { name: 'getProgressSummary', mode: 'ui-rpc', readOnly: true, wakeModes: ['none'] },
        { name: 'showIsland', mode: 'ui-rpc', readOnly: false, wakeModes: ['floating'] },
      ],
    },
    {
      id: 'snap-pilot',
      allowedDisplayModes: ['floating', 'sidebar'],
      expectedCuaPolicy: 'allow_always',
      actions: [
        { name: 'captureAndAnalyze', mode: 'ui-rpc', readOnly: false, wakeModes: ['auto', 'floating'] },
      ],
    },
    {
      id: 'flow-pilot',
      allowedDisplayModes: ['sidebar'],
      expectedCuaPolicy: 'allow_always',
      actions: [
        { name: 'listWorkflows', mode: 'headless', readOnly: true, handler: 'handlers/list-workflows.mjs' },
        {
          name: 'runWorkflow',
          mode: 'ui-rpc',
          readOnly: false,
          wakeModes: ['auto'],
          screenshotContext: { imageParam: 'imagePath', textParam: 'input' },
        },
      ],
    },
    {
      id: 'rehearsal-coach',
      allowedDisplayModes: ['sidebar'],
      expectedCuaPolicy: 'allow_always',
      actions: [
        { name: 'listReports', mode: 'headless', readOnly: true, handler: 'handlers/list-reports.mjs' },
        { name: 'startRehearsal', mode: 'ui-rpc', readOnly: false, wakeModes: ['auto'] },
      ],
    },
    {
      id: 'audio-notes',
      allowedDisplayModes: ['sidebar'],
      expectedCuaPolicy: 'ask',
      actions: [
        { name: 'searchTranscripts', mode: 'headless', readOnly: true, handler: 'handlers/search-transcripts.mjs' },
        { name: 'importAudio', mode: 'headless', readOnly: false, handler: 'handlers/import-audio.mjs' },
        { name: 'openRecord', mode: 'ui-rpc', readOnly: false, wakeModes: ['auto'] },
        { name: 'startRecording', mode: 'ui-rpc', readOnly: false, wakeModes: ['auto'] },
      ],
    },
  ]

  for (const appSpec of newBuiltins) {
    const relDir = `packages/apps/dsh-app-${appSpec.id}/app`
    const manifest = readJson(`${relDir}/app.json`)
    check(Boolean(manifest), `missing or invalid ${relDir}/app.json`)
    if (!manifest) continue

    check(manifest.schemaVersion === 2 && manifest.id === appSpec.id, `${relDir}/app.json must be schemaVersion 2 with id "${appSpec.id}"`)
    check(
      appSpec.allowedDisplayModes.includes(manifest.displayMode),
      `${relDir}/app.json displayMode must be one of [${appSpec.allowedDisplayModes.join(', ')}] (got "${manifest.displayMode}")`,
    )
    check(typeof manifest.hasMainView === 'boolean', `${relDir}/app.json must declare boolean hasMainView`)
    check(
      manifest.permissions?.cuaPolicy === appSpec.expectedCuaPolicy,
      `${relDir}/app.json permissions.cuaPolicy must be "${appSpec.expectedCuaPolicy}" (got "${manifest.permissions?.cuaPolicy}")`,
    )
    check(existsSync(join(root, relDir, 'icon.svg')), `${relDir}/icon.svg must exist`)
    check(existsSync(join(root, relDir, 'src')), `${relDir}/src directory must exist`)
    check(existsSync(join(root, relDir, 'ui/floating.html')), `${relDir}/ui/floating.html must exist`)
    if (manifest.hasMainView !== false) {
      check(existsSync(join(root, relDir, 'ui/index.html')), `${relDir}/ui/index.html must exist for main-view app`)
    }

    // Standalone plugin hygiene: built-in apps must never reach into host repo `../../src/`
    const checkStandaloneImports = (dir) => {
      if (!existsSync(dir)) return
      for (const item of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, item.name)
        if (item.isDirectory()) {
          if (item.name === 'node_modules' || item.name === 'dist') continue
          checkStandaloneImports(full)
        } else if (item.isFile() && /\.(ts|tsx|js|mjs|cjs)$/.test(item.name)) {
          const text = readFileSync(full, 'utf8')
          const relFile = full.slice(root.length + 1)
          check(
            !/from\s+['"](?:\.\.\/){2,}src\//.test(text) && !/import\(\s*['"](?:\.\.\/){2,}src\//.test(text),
            `${relFile} must remain standalone-plugin-clean (no ../../src/ host imports)`,
          )
        }
      }
    }
    checkStandaloneImports(join(root, relDir, 'src'))
    checkStandaloneImports(join(root, relDir, 'handlers'))

    // Validate optional declarative hotkey preCapture values
    if (Array.isArray(manifest.runtime?.hotkeys)) {
      for (const hk of manifest.runtime.hotkeys) {
        if (hk && hk.preCapture !== undefined) {
          check(
            hk.preCapture === 'region' || hk.preCapture === 'screen',
            `${relDir} hotkey "${hk.id}" preCapture must be "region" or "screen" (got "${hk.preCapture}")`,
          )
        }
      }
    }

    // Syntax-check all handlers/*.mjs present on disk
    const handlersDir = join(root, relDir, 'handlers')
    if (existsSync(handlersDir)) {
      for (const hEntry of readdirSync(handlersDir, { withFileTypes: true })) {
        if (!hEntry.isFile() || !hEntry.name.endsWith('.mjs')) continue
        const handlerRel = `${relDir}/handlers/${hEntry.name}`
        const res = spawnSync(process.execPath, ['--check', join(root, handlerRel)], { encoding: 'utf8' })
        check(res.status === 0, `node --check failed for ${handlerRel}: ${(res.stderr || res.stdout || 'unknown error')}`)
      }
    }

    const actions = Array.isArray(manifest.provides?.actions) ? manifest.provides.actions : []
    for (const actSpec of appSpec.actions) {
      const found = actions.find((a) => a?.name === actSpec.name)
      check(
        Boolean(found) &&
          found.mode === actSpec.mode &&
          found.readOnly === actSpec.readOnly &&
          typeof found.inputSchema === 'object' &&
          typeof found.outputSchema === 'object' &&
          (actSpec.handler ? found.handler === actSpec.handler : true) &&
          (actSpec.wakeModes ? actSpec.wakeModes.includes(found.wakeMode) : true),
        `${relDir} action "${actSpec.name}" must match expected mode/readOnly/handler/wakeMode/inputSchema/outputSchema`,
      )
      if (actSpec.handler) {
        const handlerRel = `${relDir}/${actSpec.handler}`
        check(existsSync(join(root, handlerRel)), `missing headless handler: ${handlerRel}`)
      }
      if (actSpec.screenshotContext && found) {
        check(
          Array.isArray(found.uiContexts) &&
            found.uiContexts.includes('screenshot') &&
            Boolean(found.screenshotMeta?.label) &&
            found.screenshotMeta?.imageParam === actSpec.screenshotContext.imageParam &&
            found.screenshotMeta?.textParam === actSpec.screenshotContext.textParam,
          `${relDir} action "${actSpec.name}" must declare uiContexts: ["screenshot"] with imageParam "${actSpec.screenshotContext.imageParam}" and textParam "${actSpec.screenshotContext.textParam}"`,
        )
      }
    }
  }
}

/* ---------------- Client Slot & Factory Contracts ---------------- */
if (existsSync(join(root, 'src/client/contract/slots.ts'))) {
  const slotsContract = read('src/client/contract/slots.ts')
  for (const token of [
    'interface SlotMap',
    'interface SlotFactoryMap',
    "'plugins.row.config'",
    "'app-center.header.actions'",
    "'app-center.home.banner'",
    "'app-center.home.sections'",
    "'app-center.app.card.actions'",
    "'app-center.app.detail.sections'",
    "'app-center.embedded.toolbar'",
    "'app-center.settings.sections'",
    "'app-center.create.composer.extra'",
    "'app-center.embedded-app'",
    "'better-ask-user.embedded-panel'",
    'appCenterClient',
  ]) {
    check(slotsContract.includes(token), 'src/client/contract/slots.ts must declare ' + token)
  }
}

/* ---------------- locale/*.json ---------------- */
for (const [file, expectedTitle] of [
  ['locale/zh.json', 'APP 中心'],
  ['locale/en.json', 'App Center'],
]) {
  const locale = readJson(file)
  check(typeof locale?.meta?.title === 'string' && locale.meta.title === expectedTitle, file + ' must have title ' + expectedTitle)
  check(typeof locale?.meta?.description === 'string' && locale.meta.description.length > 20, file + ' must have a descriptive meta.description')
  check(locale?.meta?.detail === undefined, file + ' must not declare an unused detail document')
}

/* ---------------- icon.svg ---------------- */
const icon = read('icon.svg')
const iconStat = statSync(join(root, 'icon.svg'))
check(icon.includes('<svg') && icon.includes('viewBox="0 0 36 36"') && icon.includes('width="36"') && icon.includes('height="36"'), 'icon.svg must be a 36x36 svg')
check(iconStat.size < 256 * 1024, 'icon.svg must be smaller than 256 KiB')
check(!/<(script|style|text|image|foreignObject)\b/i.test(icon), 'icon.svg must not use script, text, image, style, or foreignObject')
check(!/https?:\/\//.test(icon.replace('http://www.w3.org/2000/svg', '')), 'icon.svg must not reference remote resources')
check(icon.includes('dsh-app-center-'), 'icon.svg should use uniquely prefixed ids')

/* ---------------- client.js ---------------- */
const client = read('client.js')
check(client.includes('window.__ModuleLoader__.load({'), 'client.js must use the DSH module loader')
check(
  client.includes("id: 'dsh-app-center'") || client.includes('id: "dsh-app-center"'),
  'client.js module id must equal the package name',
)
check(
  client.includes("sidebar.panellist"),
  'client.js must register sidebar.panellist',
)
check(
  client.includes("'main'") || client.includes('"main"'),
  'client.js must register main',
)
check(
  (client.includes("id: 'app-center'") || client.includes('id: "app-center"')) &&
    (client.includes("key: 'app-center'") || client.includes('key: "app-center"')),
  'client.js sidebar and main ids must match app-center',
)
check(
  client.includes("dataset.platform !== 'darwin'") || client.includes('dataset.platform !== "darwin"'),
  'client.js must gate on the macOS desktop platform',
)
check(!client.includes('dsh-client-ui-primitives'), 'client.js must not import DSH client UI primitives')
check(client.includes('dsh-app-center.mode.v1'), 'client.js must preserve localStorage mode key dsh-app-center.mode.v1')
check(!/#[0-9a-fA-F]{3,8}\b/.test(client), 'client.js must not hard-code hex colors')
check(!/\brgba?\(/.test(client), 'client.js must not hard-code rgb colors')
check(client.includes('--dsw-alias-'), 'client.js must consume DSH theme tokens')
check(
  !/(?<![`'"])\bremote(?:\?\.|\.)(session|speech|userQuestions)\b/.test(client),
  'client.js must resolve dotted remote namespaces via getRemoteNamespace (Cordis 4 strict-inject)',
)
check(
  !client.includes("'/app-center'") && !client.includes('"/app-center"'),
  'client.js must not reference removed legacy /app-center Connection RPC channel',
)

/* ---------------- index.js (Host bundle) ---------------- */
const hostBundle = read('index.js')
check(
  !hostBundle.includes("handle('/app-center'") && !hostBundle.includes('handle("/app-center"'),
  'index.js must not register removed legacy /app-center Connection RPC handler',
)

/* ---------------- Client Locale Dictionaries (src/client/locale.ts or client.js) ---------------- */
function objectLiteral(source, variableName) {
  const regex = new RegExp(`(?:export\\s+)?(?:const|var|let)\\s+${variableName}(?:\\s*:[^=]+)?\\s*=\\s*\\{`)
  const match = regex.exec(source)
  if (!match) return null
  const open = source.indexOf('{', match.index)
  let quote = null
  let escaped = false
  let depth = 0
  for (let i = open; i < source.length; i += 1) {
    const ch = source[i]
    if (quote !== null) {
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === quote) quote = null
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      continue
    }
    if (ch === '{') depth += 1
    if (ch === '}') {
      depth -= 1
      if (depth === 0) return source.slice(open, i + 1)
    }
  }
  return null
}

const localeSourcePath = existsSync(join(root, 'src/client/locale.ts'))
  ? 'src/client/locale.ts'
  : 'client.js'
try {
  const localeSrc = read(localeSourcePath)
  const zhLit = objectLiteral(localeSrc, 'zh')
  const enLit = objectLiteral(localeSrc, 'en')
  if (zhLit && enLit) {
    const zh = Function('return (' + zhLit + ')')()
    const en = Function('return (' + enLit + ')')()
    const zhKeys = Object.keys(zh).sort()
    const enKeys = Object.keys(en).sort()
    check(zhKeys.length > 20, localeSourcePath + ' should have a complete zh dictionary')
    check(JSON.stringify(zhKeys) === JSON.stringify(enKeys), 'zh and en dictionary keys must match')
    for (const [lang, dict] of [['zh', zh], ['en', en]]) {
      for (const [key, value] of Object.entries(dict)) {
        check(typeof value === 'string' && value.trim().length > 0, 'empty ' + lang + ' locale value: ' + key)
      }
    }
  } else {
    check(false, 'could not locate zh/en dictionaries in ' + localeSourcePath)
  }
} catch (error) {
  check(false, 'could not parse client locale dictionaries from ' + localeSourcePath + ': ' + error.message)
}

/* ---------------- Prompts, Skills & SDK API Reference Guards ---------------- */
const ordinaryPrompt = read('prompts/ordinary-user.md')
const professionalPrompt = read('prompts/professional-user.md')
check(ordinaryPrompt.includes('visualPath') && ordinaryPrompt.includes('ask_user_question'), 'prompts/ordinary-user.md must require visualPath with ask_user_question')
check(ordinaryPrompt.includes('DSHApp') && ordinaryPrompt.includes('WKWebView'), 'prompts/ordinary-user.md must specify preset WKWebView shell + DSHApp')
check(professionalPrompt.includes('visualPath') && professionalPrompt.includes('ask_user_question'), 'prompts/professional-user.md must mention visualPath with ask_user_question')
check(professionalPrompt.includes('dsh-app-cli.mjs') && professionalPrompt.includes('runtime.json'), 'prompts/professional-user.md must document language-neutral Bridge/CLI option')

{
  const collectTextFiles = (relDir, exts) => {
    const absDir = join(root, relDir)
    if (!existsSync(absDir)) return []
    const out = []
    const walk = (dir) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name)
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name === 'dist') continue
          walk(full)
        } else if (entry.isFile() && exts.test(entry.name) && !entry.name.endsWith('.test.mjs')) {
          out.push(full)
        }
      }
    }
    walk(absDir)
    return out
  }

  // Guard against wrong SDK method name `DSHApp.capabilities.call(` (real API is `DSHApp.capabilities.invoke(`)
  const capCallTargets = [
    ...collectTextFiles('src', /\.(ts|tsx|mjs)$/),
    ...collectTextFiles('prompts', /\.md$/),
    ...collectTextFiles('skills', /\.(md|mjs|ts|tsx)$/),
    ...collectTextFiles('docs', /\.md$/),
    ...collectTextFiles('templates', /\.(md|ts|tsx|mjs|html)$/),
  ]
  for (const file of capCallTargets) {
    const content = readFileSync(file, 'utf8')
    const rel = file.slice(root.length + 1)
    check(
      !/DSHApp\.capabilities\.call\s*\(/.test(content),
      `${rel} must use DSHApp.capabilities.invoke(...) instead of non-existent DSHApp.capabilities.call(...)`,
    )
  }

  // Guard against stale removed `builtin-apps/` paths in agent prompts, skills, presets & templates
  const stalePathTargets = [
    ...collectTextFiles('prompts', /\.md$/),
    ...collectTextFiles('skills', /\.(md|mjs|ts|tsx)$/),
    ...collectTextFiles('templates', /\.(md|ts|tsx|mjs|html)$/),
    join(root, 'src/host/presets.ts'),
  ]
  for (const file of stalePathTargets) {
    if (!existsSync(file)) continue
    const content = readFileSync(file, 'utf8')
    const rel = file.slice(root.length + 1)
    check(
      !content.includes('builtin-apps/'),
      `${rel} must not reference removed stale path "builtin-apps/" (use packages/apps/dsh-app-*/app/)`,
    )
    check(
      !/src\/\*\.ts\b/.test(content),
      `${rel} must use src/*.{ts,tsx} instead of legacy src/*.ts`,
    )
  }

  // Guard DSH host token bridge for all 4 dsh-app-center-ui portaled overlays
  const clientStyles = read('src/client/styles.ts')
  for (const portalSel of [
    '.dui-root.dui-trigger-popover-portaled',
    '.dui-root.dui-history-drawer-portaled',
    '.dui-root.dui-ui-select-menu-portaled',
    '.dui-root.dui-model-popover-portaled',
  ]) {
    check(
      clientStyles.includes(portalSel),
      `src/client/styles.ts must provide DSH host token bridge for ${portalSel}`,
    )
  }
}

/* ---------------- App Starter Template (v2) ---------------- */
const appTemplate = readJson('templates/app/app.json')
if (appTemplate !== undefined) {
  check(appTemplate.schemaVersion === 2 && appTemplate.id === 'my-app', 'templates/app/app.json must be schemaVersion 2 with id my-app')
  check(typeof appTemplate.name === 'string' && typeof appTemplate.description === 'string', 'app template must describe name and description')
  check(appTemplate.icon === 'icon.svg' && existsSync(join(root, 'templates/app/icon.svg')), 'app template icon must exist')
  check(appTemplate.runtime?.type === 'native-shell' && appTemplate.runtime?.entry === 'ui/index.html', 'app template must declare native-shell runtime entry ui/index.html')
  check(typeof appTemplate.capabilities === 'object' && appTemplate.capabilities?.agent === true, 'app template must declare capabilities with agent enabled')
  check(appTemplate.packageName === undefined, 'templates/app/app.json must NOT declare packageName (local apps are not auto-registered as DSH bundles)')
  check(!JSON.stringify(appTemplate).includes('TODO'), 'app template must not contain raw TODO tokens')
}
for (const forbidden of ['templates/app/cordis.patch.yml', 'templates/app/plugin-host.js', 'templates/app/plugin-client.js']) {
  check(!existsSync(join(root, forbidden)), `${forbidden} must NOT exist in local starter template (only independently published APP plugins use DSH bundle scaffolding)`)
}

/* ---------------- Shared Types & Typert Contracts ---------------- */
const sharedTypes = read('src/shared/types.ts')
for (const token of [
  'AppFormFactor',
  'AppDisplayMode',
  'PluginScopes',
  'CURRENT_ONBOARDING_VERSION',
  'BuiltinAppCatalogItem',
  'InstallPreviewPayload',
  'VoiceStatusInfo',
  'DefaultCuaPolicy',
  'AppModelsState',
  'DEFAULT_LLM_MAX_CONCURRENCY',
  'LlmQueueStats',
  'GlobalHotkeyBinding',
  'HotkeyWorkflowStep',
  'PlanHotkeyWorkflowRequest',
  'PlanHotkeyWorkflowResult',
  'HelperStatusInfo',
  'AppProvidedAction',
  'AppProvidesConfig',
  'ActionExposureFlags',
  'ResolvedAppCapabilityPolicy',
  'AppCapabilityCatalogEntry',
  'DelegatedSessionInfo',
  'ExposedCapabilityInfo',
  'CapabilityInvokeResult',
  'HostScreenshotActionSpec',
  'ScreenshotActionItem',
  'LiveSessionsPayload',
  'AppPendingUpgradeInfo',
  'AppSettingField',
  'AppCenterStreamEvent',
]) {
  check(sharedTypes.includes(token), 'src/shared/types.ts must export/declare ' + token)
}

const typertSrc = read('src/shared/typert.ts')
for (const token of [
  'TYPERT_REMOTE',
  'TYPERT',
  'appCenterApps/getAppSettings',
  'appCenterApps/updateAppSettings',
  'appCenterApps/startUpgradeApp',
  'appCenterApps/resetAppToUpstream',
  'appCenterApps/dismissPendingUpgrade',
  'appCenterCapabilities/listCatalog',
  'appCenterCapabilities/listCapabilities',
  'appCenterCapabilities/getCapabilitySchema',
  'appCenterCapabilities/invokeCapability',
  'appCenterCapabilities/getPolicy',
  'appCenterCapabilities/updatePolicy',
  'appCenterBuilds/listHiddenSessionIds',
  'appCenterHelper/getHelperStatus',
  'appCenterHelper/planHotkeyWorkflow',
  'appCenterSettings/watchEvents',
]) {
  check(typertSrc.includes(token), 'src/shared/typert.ts must declare ' + token)
}

/* ---------------- Cordis 4.3.0 & DSH 0.4.0-rc.1 Regression Guards ---------------- */
{
  const srcFiles = []
  const walkSrc = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) walkSrc(full)
      else if (entry.isFile() && /\.(ts|tsx|mjs)$/.test(entry.name) && !entry.name.endsWith('.test.mjs')) {
        srcFiles.push(full)
      }
    }
  }
  walkSrc(join(root, 'src'))
  for (const file of srcFiles) {
    const content = readFileSync(file, 'utf8')
    const rel = file.slice(root.length + 1)
    check(
      !/['"`]remote\.[a-zA-Z$]/.test(content),
      `${rel} must use Cordis 4.3.0 colon-keyed associated services (remote:<ns>) instead of legacy remote.<ns>`,
    )
    check(
      !/\.on\([^)]+,\s*(?:true|false)\s*\)/.test(content) && !/\.once\([^)]+,\s*(?:true|false)\s*\)/.test(content),
      `${rel} must pass EventOptions object to ctx.on()/ctx.once() instead of removed Cordis 4.2 boolean shorthand`,
    )
  }
}

/* ---------------- Zero-TCC Per-App Info.plist Invariant ---------------- */
{
  const packagerSrc = read('src/host/packager.ts')
  check(
    !packagerSrc.includes('NSMicrophoneUsageDescription'),
    'src/host/packager.ts must NOT include NSMicrophoneUsageDescription in per-app Info.plist (mic permission belongs solely to Helper App)',
  )
}

/* ---------------- Standalone App Build Output Untracked in Git ---------------- */
if (existsSync(join(root, '.git'))) {
  const lsRes = spawnSync('git', ['ls-files', 'packages/apps/*/app/ui/dist'], {
    cwd: root,
    encoding: 'utf8',
  })
  if (lsRes.status === 0) {
    const trackedDist = (lsRes.stdout || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    check(
      trackedDist.length === 0,
      `packages/apps/*/app/ui/dist/ must not be tracked in Git (found ${trackedDist.length} files)`,
    )
  }
}

/* ---------------- Swift Native Binaries Freshness Check ---------------- */
for (const [swiftFile, binFile, hashFile] of [
  ['native/AppCenterShell.swift', 'native/bin/dsh-app-shell', 'native/bin/dsh-app-shell.sha256'],
  ['native/AppCenterHelper.swift', 'native/bin/dsh-app-helper', 'native/bin/dsh-app-helper.sha256'],
]) {
  const swiftSrcPath = join(root, swiftFile)
  const swiftHashPath = join(root, hashFile)
  const swiftBinPath = join(root, binFile)
  if (existsSync(swiftSrcPath) && existsSync(swiftHashPath) && existsSync(swiftBinPath)) {
    const actualHash = createHash('sha256').update(readFileSync(swiftSrcPath)).digest('hex')
    const recordedHash = readFileSync(swiftHashPath, 'utf8').trim()
    check(
      actualHash === recordedHash,
      `${binFile} is stale (${swiftFile} changed). Run \`./native/build.sh\` to recompile & sign!`,
    )
    const binStat = statSync(swiftBinPath)
    check(binStat.size > 10000, `${binFile} binary appears empty or corrupted`)
  }
}

/* ---------------- Syntax Check ---------------- */
for (const file of [
  'index.js',
  'app-plugin.js',
  'client.js',
  'build-panel.js',
  'typert.host.js',
  'typert.remote-client.js',
  'sdk/dsh-app-sdk.js',
  'sdk/dsh-ui.js',
  'sdk/dsh-quick-edit.js',
  'skills/dsh-app-builder/scripts/init-app.mjs',
  'scripts/build.mjs',
  'scripts/check.mjs',
  'scripts/package-app.mjs',
  'scripts/apps.mjs',
]) {
  if (!existsSync(join(root, file))) continue
  const result = spawnSync(process.execPath, ['--check', join(root, file)], { encoding: 'utf8' })
  check(result.status === 0, 'node --check failed for ' + file + ': ' + (result.stderr || result.stdout || 'unknown error'))
}

if (failures.length > 0) {
  console.error('APP 中心 static check failed (' + failures.length + '):')
  for (const failure of failures) console.error(' - ' + failure)
  process.exitCode = 1
} else {
  console.log('APP 中心 static check passed: ' + passed + ' checks.')
}
