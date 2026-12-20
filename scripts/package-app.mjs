#!/usr/bin/env node
/**
 * Package, relaunch, or live-reload UI of a DSH App Center app from ~/.dsh/app-center/apps/<appId>
 * into a signed macOS .app bundle in ~/Applications.
 *
 * Usage:
 *   node scripts/package-app.mjs <appId> [--relaunch] [--applications-dir <dir>] [--data-dir <dir>]
 *   node scripts/package-app.mjs <appId> --reload-ui [--applications-dir <dir>] [--data-dir <dir>]
 */
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { packageAppById, reloadAppUiById } from '../index.js'

const pluginRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const appId = args.find((a) => !a.startsWith('-'))

if (!appId) {
  console.error(
    'Usage: node scripts/package-app.mjs <appId> [--relaunch | --reload-ui] [--applications-dir <dir>] [--data-dir <dir>]',
  )
  process.exit(1)
}

function flagValue(name) {
  const idx = args.indexOf(name)
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : undefined
}

const hasFlag = (name) => args.includes(name)

try {
  if (hasFlag('--reload-ui')) {
    const result = reloadAppUiById(appId, {
      pluginRoot,
      dataDir: flagValue('--data-dir'),
      applicationsDir: flagValue('--applications-dir'),
    })
    console.log(JSON.stringify({ ok: true, ...result }, null, 2))
  } else {
    const result = packageAppById(appId, {
      pluginRoot,
      dataDir: flagValue('--data-dir'),
      applicationsDir: flagValue('--applications-dir'),
      shellBinaryPath: flagValue('--shell-binary'),
      relaunch: hasFlag('--relaunch'),
    })
    console.log(JSON.stringify({ ok: true, ...result }, null, 2))
  }
} catch (error) {
  console.error(
    JSON.stringify({ ok: false, error: error instanceof Error ? error.message : String(error) }, null, 2),
  )
  process.exit(1)
}
