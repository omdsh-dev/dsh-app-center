import { existsSync, readFileSync, statSync } from 'node:fs'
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

const requiredFiles = [
  'README.md',
  'AGENTS.md',
  'package.json',
  'cordis.patch.yml',
  'index.js',
  'client.js',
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
  'templates/app/AGENTS.md',
  'templates/app/README.md',
  'templates/app/app.json',
  'templates/app/docs/README.md',
  'templates/app/icon.svg',
  'scripts/check.mjs',
]
for (const file of requiredFiles) check(existsSync(join(root, file)), 'missing required file: ' + file)

const pkg = readJson('package.json')
if (pkg !== undefined) {
  check(pkg.name === 'dsh-app-center', 'package.json name must be dsh-app-center')
  check(pkg.type === 'module', 'package.json must use type: module')
  check(typeof pkg.engines?.dsh === 'string' && pkg.engines.dsh.length > 0, 'package.json must declare engines.dsh')
  check(pkg.dsh?.manifestVersion === 1, 'package.json must declare dsh.manifestVersion: 1')
  check(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'dsh.bundle.patch must point to ./cordis.patch.yml')
  check(JSON.stringify(pkg.dsh?.bundle?.platforms) === JSON.stringify(['darwin']), 'dsh.bundle.platforms must be exactly [darwin]')
  check(pkg.dsh?.client?.platform === 'web', 'dsh.client.platform must be web')
  check(pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-ui-sidebar'), 'dsh.client.inject must include the sidebar UI')
  check(pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-locale'), 'dsh.client.inject must include the locale client')
  check(pkg.dsh?.client?.inject?.includes('@deepseek-ai/dsh-client-ui-layout'), 'dsh.client.inject must include the layout UI')

  const exportTargets = {
    '.': './index.js',
    './client': './client.js',
    './icon': './icon.svg',
    './package.json': './package.json',
  }
  for (const [key, target] of Object.entries(exportTargets)) {
    check(pkg.exports?.[key] === target, 'package.json export ' + key + ' must point to ' + target)
    check(existsSync(join(root, target)), 'export target missing: ' + target)
  }
  check(pkg.exports?.['./locale/*.json'] === './locale/*.json', 'package.json must export ./locale/*.json')
  check(Array.isArray(pkg.files), 'package.json must declare files')
  for (const entry of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/*.json', 'docs', 'prompts', 'templates', 'scripts', 'README.md', 'AGENTS.md']) {
    check(pkg.files?.includes(entry), 'package.json files must include ' + entry)
  }
}

const patch = read('cordis.patch.yml')
check(/^-\s+insert:/m.test(patch), 'cordis.patch.yml must contain an insert entry')
check(/^\s+- id:\s*app-center\s*$/m.test(patch), 'cordis.patch.yml must insert id app-center')
check(/^\s+name:\s*dsh-app-center\s*$/m.test(patch), 'cordis.patch.yml must insert name dsh-app-center')

for (const [file, expectedTitle] of [['locale/zh.json', 'APP 中心'], ['locale/en.json', 'App Center']]) {
  const locale = readJson(file)
  check(typeof locale?.meta?.title === 'string' && locale.meta.title === expectedTitle, file + ' must have title ' + expectedTitle)
  check(typeof locale?.meta?.description === 'string' && locale.meta.description.length > 20, file + ' must have a descriptive meta.description')
  check(locale?.meta?.detail === undefined, file + ' must not declare an unused detail document')
}

const icon = read('icon.svg')
const iconStat = statSync(join(root, 'icon.svg'))
check(icon.includes('<svg') && icon.includes('viewBox="0 0 36 36"') && icon.includes('width="36"') && icon.includes('height="36"'), 'icon.svg must be a 36x36 svg')
check(iconStat.size < 256 * 1024, 'icon.svg must be smaller than 256 KiB')
check(!/<(script|style|text|image|foreignObject)\b/i.test(icon), 'icon.svg must not use script, text, image, style, or foreignObject')
check(!/https?:\/\//.test(icon.replace('http://www.w3.org/2000/svg', '')), 'icon.svg must not reference remote resources')
check(icon.includes('dsh-app-center-'), 'icon.svg should use uniquely prefixed ids')

const client = read('client.js')
check(client.includes("window.__ModuleLoader__.load({"), 'client.js must use the DSH module loader')
check(client.includes("id: 'dsh-app-center'"), 'client.js module id must equal the package name')
check(client.includes("ctx.slots.inject('sidebar.panellist'"), 'client.js must register sidebar.panellist')
check(client.includes("ctx.slots.inject('main'"), 'client.js must register main')
check(client.includes("id: 'app-center'") && client.includes("key: 'app-center'"), 'client.js sidebar and main ids must match app-center')
check(client.includes("dataset.platform !== 'darwin'"), 'client.js must gate on the macOS desktop platform')
check(!client.includes('dsh-client-ui-primitives'), 'client.js must not import DSH client UI primitives')
check(client.includes("localStorage.getItem(MODE_KEY)") && client.includes("localStorage.setItem(MODE_KEY, value)"), 'client.js must persist the mode via localStorage')
check(!/#[0-9a-fA-F]{3,8}\b/.test(client), 'client.js must not hard-code hex colors')
check(!/\brgba?\(/.test(client), 'client.js must not hard-code rgb colors')
check(client.includes('--dsw-alias-'), 'client.js must consume DSH theme tokens')

function objectLiteral(source, variableName) {
  const marker = 'const ' + variableName + ' = {'
  const markerStart = source.indexOf(marker)
  if (markerStart === -1) return null
  const open = source.indexOf('{', markerStart)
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
    if (ch === "'" || ch === '"') {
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

let dictionaries
try {
  const zh = Function('return (' + objectLiteral(client, 'zh') + ')')()
  const en = Function('return (' + objectLiteral(client, 'en') + ')')()
  dictionaries = { zh, en }
  const zhKeys = Object.keys(zh).sort()
  const enKeys = Object.keys(en).sort()
  check(zhKeys.length > 20, 'client.js should have a complete zh dictionary')
  check(JSON.stringify(zhKeys) === JSON.stringify(enKeys), 'zh and en dictionary keys must match')
  for (const language of ['zh', 'en']) {
    for (const [key, value] of Object.entries(dictionaries[language])) {
      check(typeof value === 'string' && value.trim().length > 0, 'empty ' + language + ' locale value: ' + key)
    }
  }
  for (const key of ['onboardingTitle', 'onboardingOrdinaryDescription', 'onboardingProfessionalDescription', 'emptyTitle', 'newApp', 'dialogDescription']) {
    check(Object.hasOwn(zh, key) && Object.hasOwn(en, key), 'missing UI copy key: ' + key)
  }
} catch (error) {
  check(false, 'could not read client locale dictionaries: ' + error.message)
}

const appTemplate = readJson('templates/app/app.json')
if (appTemplate !== undefined) {
  check(appTemplate.schemaVersion === 1 && appTemplate.id === 'my-app', 'templates/app/app.json must be the draft template manifest')
  check(typeof appTemplate.name === 'string' && typeof appTemplate.description === 'string', 'app template must describe name and description')
  check(appTemplate.icon === 'icon.svg' && existsSync(join(root, 'templates/app/icon.svg')), 'app template icon must exist')
  check(!JSON.stringify(appTemplate).includes('TODO'), 'app template must not contain raw TODO tokens')
}

for (const file of ['client.js', 'index.js', 'scripts/check.mjs']) {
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
