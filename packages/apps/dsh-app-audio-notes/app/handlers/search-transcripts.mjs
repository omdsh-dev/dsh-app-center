#!/usr/bin/env node
/**
 * Headless capability handler for 听记 (`audio-notes/searchTranscripts`).
 * Uses Node 22+ `node:sqlite` FTS5 + substring dual-path indexing over `<appDir>/data/records/*.json`.
 */
import { searchTranscriptsInStore } from './_store.mjs'

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

async function main() {
  const raw = await readStdin()
  const payload = raw.trim() ? JSON.parse(raw) : {}
  const appDir = String(payload.appDir || process.cwd())
  const input = payload.input && typeof payload.input === 'object' ? payload.input : {}

  const result = await searchTranscriptsInStore(appDir, {
    query: typeof input.query === 'string' ? input.query : '',
    source: typeof input.source === 'string' ? input.source : 'all',
    limit: typeof input.limit === 'number' ? input.limit : 10,
  })

  process.stdout.write(JSON.stringify({ ok: true, result }) + '\n')
}

main().catch((err) => {
  process.stdout.write(
    JSON.stringify({ ok: false, error: err instanceof Error ? err.message : String(err) }) + '\n',
  )
  process.exitCode = 1
})
