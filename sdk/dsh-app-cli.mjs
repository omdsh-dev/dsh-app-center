#!/usr/bin/env node
/**
 * DSH App Center CLI (Zero-dependency Node ESM)
 *
 * Allows any language/framework (Swift, Tauri, Python, Bash, Rust, Electron, etc.)
 * to invoke the DSH Desktop Capability Bridge with the exact same contract as dsh-app-sdk.js.
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createDSHApp, base64ToBytes } from './dsh-app-sdk.mjs'

function expandTilde(p) {
  if (!p) return p
  if (p === '~') return homedir()
  if (p.startsWith('~/')) return join(homedir(), p.slice(2))
  return p
}

function parseArgv(argv) {
  const flags = {}
  const positionals = []
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--') {
      positionals.push(...argv.slice(i + 1))
      break
    }
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=')
      if (eq !== -1) {
        flags[arg.slice(2, eq)] = arg.slice(eq + 1)
      } else {
        const key = arg.slice(2)
        const next = argv[i + 1]
        if (next !== undefined && !next.startsWith('--')) {
          flags[key] = next
          i += 1
        } else {
          flags[key] = true
        }
      }
    } else if (arg === '-h') {
      flags.help = true
    } else {
      positionals.push(arg)
    }
  }
  return { flags, positionals }
}

function readJsonSafe(filePath) {
  try {
    if (!filePath || !existsSync(filePath)) return null
    return JSON.parse(readFileSync(filePath, 'utf8'))
  } catch {
    return null
  }
}

function loadContext(flags) {
  let appId = flags['app-id'] || process.env.DSH_APP_ID || ''
  let appToken = flags.token || flags['app-token'] || process.env.DSH_APP_TOKEN || ''
  const appDir = flags['app-dir'] ? resolve(expandTilde(flags['app-dir'])) : process.env.DSH_APP_DIR ? resolve(expandTilde(process.env.DSH_APP_DIR)) : ''
  const runtimeFile = flags['runtime-file']
    ? resolve(expandTilde(flags['runtime-file']))
    : process.env.DSH_APP_CENTER_RUNTIME
      ? resolve(expandTilde(process.env.DSH_APP_CENTER_RUNTIME))
      : join(homedir(), '.dsh', 'app-center', 'runtime.json')

  if (appDir) {
    const localRuntime = readJsonSafe(join(appDir, '.app-runtime.json')) || readJsonSafe(join(appDir, 'app-runtime.json'))
    if (localRuntime) {
      if (!appId && localRuntime.appId) appId = localRuntime.appId
      if (!appToken && localRuntime.appToken) appToken = localRuntime.appToken
    }
    const manifest = readJsonSafe(join(appDir, 'app.json'))
    if (manifest && !appId && manifest.id) {
      appId = manifest.id
    }
  }

  const runtime = readJsonSafe(runtimeFile) || {}
  const httpUrl = flags['http-url'] || process.env.DSH_BRIDGE_HTTP_URL || runtime.httpUrl || ''
  const wsUrl = flags['ws-url'] || process.env.DSH_BRIDGE_WS_URL || runtime.wsUrl || ''

  return { appId, appToken, appDir, runtimeFile, httpUrl, wsUrl }
}

function printJson(value) {
  process.stdout.write(JSON.stringify(value, null, 2) + '\n')
}

function printHelp() {
  const help = `dsh-app-cli — Language-neutral CLI for DSH Desktop Capability Bridge

Global Options:
  --app-id <id>          App ID (or env DSH_APP_ID / --app-dir)
  --token <token>        App Bearer Token (or env DSH_APP_TOKEN / --app-dir)
  --app-dir <path>       App source directory (reads app.json / .app-runtime.json)
  --runtime-file <path>  Override ~/.dsh/app-center/runtime.json
  --http-url <url>       Override Bridge HTTP URL
  --ws-url <url>         Override Bridge WebSocket URL

Commands:
  health
  me
  ensure-dsh [--timeout <ms>] [--no-launch]
  agent create [--preset <preset>] [--title <title>] [--cwd <dir>] [--model <model>]
  agent list
  agent prompt <sessionId> <text> [--mode <mode>]
  agent cancel <sessionId>
  agent state <sessionId>
  agent messages <sessionId> [--max-messages <n>]
  agent wait <sessionId> [--timeout <ms>] [--after-seq <n>]
  agent ask <sessionId> <text> [--timeout <ms>]
  agent models
  agent subscribe <sessionId>
  stt catalog
  stt transcribe <wavFilePath> [--language <lang>] [--provider <provider>]
  tts synthesize <text> [--voice <voice>] [--format <fmt>] [--out <filePath>]
  cua status
  cua run [--code <js>] [--action <name>] [--params <json>]
  schedule list
  schedule create <jsonSpec>
  schedule update <id> <jsonPatch>
  schedule delete <id>
  skills list
  mcp list
`
  process.stdout.write(help)
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function ensureDshCli(ctx, flags) {
  const timeoutMs = Math.max(500, Number(flags.timeout) || 20000)
  const noLaunch = Boolean(flags['no-launch'])

  async function probe() {
    const rt = readJsonSafe(ctx.runtimeFile) || {}
    const httpUrl = flags['http-url'] || process.env.DSH_BRIDGE_HTTP_URL || rt.httpUrl || ''
    const wsUrl = flags['ws-url'] || process.env.DSH_BRIDGE_WS_URL || rt.wsUrl || ''
    if (!httpUrl) return null
    try {
      const client = createDSHApp({ ...ctx, httpUrl, wsUrl })
      const health = await client.health()
      return { httpUrl, wsUrl, health }
    } catch {
      return null
    }
  }

  const initial = await probe()
  if (initial) {
    return { ok: true, httpUrl: initial.httpUrl, wsUrl: initial.wsUrl, started: false, health: initial.health }
  }

  if (noLaunch) {
    return {
      ok: false,
      httpUrl: ctx.httpUrl || '',
      wsUrl: ctx.wsUrl || '',
      started: false,
      error: `DSH Desktop Bridge is not reachable (checked ${ctx.runtimeFile}).`,
    }
  }

  // Launch DeepSeek Harness on macOS
  let launched = false
  if (process.platform === 'darwin') {
    const r1 = spawnSync('/usr/bin/open', ['-g', '-a', 'DeepSeek Harness'], { stdio: 'ignore' })
    if (r1.status === 0) {
      launched = true
    } else {
      const r2 = spawnSync('/usr/bin/open', ['dsh://open'], { stdio: 'ignore' })
      launched = r2.status === 0
    }
  }

  if (!launched) {
    return {
      ok: false,
      httpUrl: '',
      wsUrl: '',
      started: false,
      error: 'Unable to auto-launch DeepSeek Harness. Please open DeepSeek Harness manually.',
    }
  }

  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    const ready = await probe()
    if (ready) {
      return { ok: true, httpUrl: ready.httpUrl, wsUrl: ready.wsUrl, started: true, health: ready.health }
    }
    await sleep(350)
  }

  return {
    ok: false,
    httpUrl: '',
    wsUrl: '',
    started: true,
    error: `DeepSeek Harness launched, but Bridge did not become ready within ${timeoutMs}ms.`,
  }
}

async function main() {
  const { flags, positionals } = parseArgv(process.argv.slice(2))
  if (flags.help || positionals.length === 0 || positionals[0] === 'help') {
    printHelp()
    return
  }

  const ctx = loadContext(flags)
  const client = createDSHApp({
    httpUrl: ctx.httpUrl,
    wsUrl: ctx.wsUrl,
    appId: ctx.appId,
    appToken: ctx.appToken,
    appDir: ctx.appDir,
    runtimeFile: ctx.runtimeFile,
  })

  const [cmd, sub, ...rest] = positionals

  if (cmd === 'health') {
    printJson(await client.health())
    return
  }

  if (cmd === 'me') {
    printJson(await client.me())
    return
  }

  if (cmd === 'ensure-dsh') {
    const res = await ensureDshCli(ctx, flags)
    printJson(res)
    if (!res.ok) process.exitCode = 1
    return
  }

  if (cmd === 'agent') {
    if (sub === 'create') {
      printJson(
        await client.agent.createSession({
          preset: typeof flags.preset === 'string' ? flags.preset : undefined,
          title: typeof flags.title === 'string' ? flags.title : undefined,
          cwd: typeof flags.cwd === 'string' ? flags.cwd : undefined,
          model: typeof flags.model === 'string' ? flags.model : undefined,
        })
      )
      return
    }
    if (sub === 'list') {
      printJson(await client.agent.listSessions())
      return
    }
    if (sub === 'prompt') {
      const [sessionId, ...textParts] = rest
      const text = textParts.join(' ') || (typeof flags.text === 'string' ? flags.text : '')
      if (!sessionId || !text) throw new Error('Usage: dsh-app-cli agent prompt <sessionId> <text>')
      printJson(
        await client.agent.prompt(sessionId, {
          text,
          mode: typeof flags.mode === 'string' ? flags.mode : undefined,
        })
      )
      return
    }
    if (sub === 'cancel') {
      const [sessionId] = rest
      if (!sessionId) throw new Error('Usage: dsh-app-cli agent cancel <sessionId>')
      printJson(await client.agent.cancel(sessionId))
      return
    }
    if (sub === 'state') {
      const [sessionId] = rest
      if (!sessionId) throw new Error('Usage: dsh-app-cli agent state <sessionId>')
      printJson(await client.agent.getState(sessionId))
      return
    }
    if (sub === 'messages') {
      const [sessionId] = rest
      if (!sessionId) throw new Error('Usage: dsh-app-cli agent messages <sessionId>')
      printJson(
        await client.agent.getMessages(sessionId, {
          maxMessages: flags['max-messages'] ? Number(flags['max-messages']) : undefined,
        }),
      )
      return
    }
    if (sub === 'wait') {
      const [sessionId] = rest
      if (!sessionId) throw new Error('Usage: dsh-app-cli agent wait <sessionId>')
      printJson(
        await client.agent.wait(sessionId, {
          timeoutMs: flags.timeout ? Number(flags.timeout) : undefined,
          afterSeq: flags['after-seq'] ? Number(flags['after-seq']) : undefined,
        }),
      )
      return
    }
    if (sub === 'ask') {
      const [sessionId, ...textParts] = rest
      const text = textParts.join(' ') || (typeof flags.text === 'string' ? flags.text : '')
      if (!sessionId || !text) throw new Error('Usage: dsh-app-cli agent ask <sessionId> <text>')
      printJson(
        await client.agent.askAndWait(sessionId, text, {
          timeoutMs: flags.timeout ? Number(flags.timeout) : undefined,
        }),
      )
      return
    }
    if (sub === 'models') {
      printJson(await client.agent.listModels())
      return
    }
    if (sub === 'subscribe') {
      const [sessionId] = rest
      if (!sessionId) throw new Error('Usage: dsh-app-cli agent subscribe <sessionId>')
      const maxEvents = flags['max-events'] ? Number(flags['max-events']) : 0
      let count = 0
      await new Promise((resolveDone) => {
        const off = client.agent.subscribe(
          sessionId,
          (ev) => {
            process.stdout.write(JSON.stringify(ev) + '\n')
            count += 1
            if (maxEvents > 0 && count >= maxEvents) {
              off()
              resolveDone()
            }
          },
          {
            autoReconnect: !flags['no-reconnect'],
            onClose: () => {
              if (flags['no-reconnect']) resolveDone()
            },
          }
        )
        process.on('SIGINT', () => {
          off()
          resolveDone()
        })
      })
      return
    }
    throw new Error(`Unknown agent subcommand: ${sub || '(none)'}`)
  }

  if (cmd === 'stt') {
    if (sub === 'catalog') {
      printJson(await client.stt.catalog())
      return
    }
    if (sub === 'transcribe') {
      const [filePath] = rest
      if (!filePath) throw new Error('Usage: dsh-app-cli stt transcribe <wavFilePath>')
      const wavBase64 = readFileSync(resolve(expandTilde(filePath))).toString('base64')
      printJson(
        await client.stt.transcribe({
          wavBase64,
          language: typeof flags.language === 'string' ? flags.language : undefined,
          provider: typeof flags.provider === 'string' ? flags.provider : undefined,
        })
      )
      return
    }
    throw new Error(`Unknown stt subcommand: ${sub || '(none)'}`)
  }

  if (cmd === 'tts') {
    if (sub === 'synthesize' || sub === 'speak') {
      const text = rest.join(' ') || (typeof flags.text === 'string' ? flags.text : '')
      if (!text) throw new Error('Usage: dsh-app-cli tts synthesize <text> [--out <file>]')
      const res = await client.tts.synthesize({
        text,
        voice: typeof flags.voice === 'string' ? flags.voice : undefined,
        format: typeof flags.format === 'string' ? flags.format : undefined,
        provider: typeof flags.provider === 'string' ? flags.provider : undefined,
      })
      if (typeof flags.out === 'string' && res.audioBase64) {
        const outPath = resolve(expandTilde(flags.out))
        writeFileSync(outPath, base64ToBytes(res.audioBase64))
        printJson({ ok: true, outPath, mimeType: res.mimeType, byteLength: base64ToBytes(res.audioBase64).byteLength })
      } else {
        printJson(res)
      }
      return
    }
    throw new Error(`Unknown tts subcommand: ${sub || '(none)'}`)
  }

  if (cmd === 'cua') {
    if (sub === 'status') {
      printJson(await client.cua.status())
      return
    }
    if (sub === 'run') {
      const params = typeof flags.params === 'string' ? JSON.parse(flags.params) : undefined
      printJson(
        await client.cua.run({
          code: typeof flags.code === 'string' ? flags.code : undefined,
          action: typeof flags.action === 'string' ? flags.action : rest[0],
          params,
        })
      )
      return
    }
    throw new Error(`Unknown cua subcommand: ${sub || '(none)'}`)
  }

  if (cmd === 'schedule') {
    if (sub === 'list') {
      printJson(await client.schedule.list())
      return
    }
    if (sub === 'create') {
      const raw = rest.join(' ') || (typeof flags.spec === 'string' ? flags.spec : '')
      if (!raw) throw new Error('Usage: dsh-app-cli schedule create <jsonSpec>')
      printJson(await client.schedule.create(JSON.parse(raw)))
      return
    }
    if (sub === 'update') {
      const [id, ...patchParts] = rest
      const raw = patchParts.join(' ') || (typeof flags.patch === 'string' ? flags.patch : '')
      if (!id || !raw) throw new Error('Usage: dsh-app-cli schedule update <id> <jsonPatch>')
      printJson(await client.schedule.update(id, JSON.parse(raw)))
      return
    }
    if (sub === 'delete') {
      const [id] = rest
      if (!id) throw new Error('Usage: dsh-app-cli schedule delete <id>')
      printJson(await client.schedule.delete(id))
      return
    }
    throw new Error(`Unknown schedule subcommand: ${sub || '(none)'}`)
  }

  if (cmd === 'skills') {
    if (sub === 'list' || !sub) {
      printJson(await client.skills.list())
      return
    }
    throw new Error(`Unknown skills subcommand: ${sub}`)
  }

  if (cmd === 'mcp') {
    if (sub === 'list' || !sub) {
      printJson(await client.mcp.list())
      return
    }
    throw new Error(`Unknown mcp subcommand: ${sub}`)
  }

  throw new Error(`Unknown command: ${cmd}. Run with --help for usage.`)
}

main().catch((err) => {
  process.stderr.write(
    JSON.stringify({
      ok: false,
      code: err?.code || 'CLI_ERROR',
      status: err?.status || 0,
      error: err?.message || String(err),
    }) + '\n'
  )
  process.exitCode = 1
})
