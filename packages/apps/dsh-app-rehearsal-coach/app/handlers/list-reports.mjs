#!/usr/bin/env node
/**
 * Headless capability handler for 实战演练 (`rehearsal-coach/listReports`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { mode?, query?, limit?, includeTurns? }, bridgeUrl, appToken }`
 *   - Reads persisted rehearsal sessions & scorecards from `<appDir>/data/sessions.json`.
 *   - Writes `{ ok: true, result: { reports, total, averageScore, sessionsFile } }` to stdout.
 *
 * Zero external dependencies; gracefully handles missing or empty data files.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function toFiniteNumber(value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

const MAX_SUMMARY_CHARS = 400
const MAX_TURNS_PER_REPORT = 20
const MAX_TURN_TEXT_CHARS = 600

function clipText(raw, maxChars) {
  const s = String(raw || '').trim()
  if (s.length <= maxChars) return s
  return `${s.slice(0, maxChars - 1)}…`
}

function summarizeSession(session, includeTurns) {
  const scorecard = session && typeof session.scorecard === 'object' && session.scorecard !== null ? session.scorecard : null
  const turns = Array.isArray(session?.turns) ? session.turns : []
  const userTurns = turns.filter((t) => t && t.role === 'user')

  const wpmSamples = userTurns
    .map((t) => toFiniteNumber(t?.metrics?.wpm, 0))
    .filter((v) => v > 0)
  const avgWpm =
    wpmSamples.length > 0
      ? Math.round(wpmSamples.reduce((a, b) => a + b, 0) / wpmSamples.length)
      : toFiniteNumber(scorecard?.avgWpm, 0)
  const totalFillers = userTurns.reduce(
    (sum, t) => sum + toFiniteNumber(t?.metrics?.fillerCount, 0),
    0,
  )

  const dims = scorecard?.dimensions && typeof scorecard.dimensions === 'object' ? scorecard.dimensions : null
  const normalizedDims = dims
    ? {
        logic: toFiniteNumber(dims.logic, 0),
        depth: toFiniteNumber(dims.depth, 0),
        conciseness: toFiniteNumber(dims.conciseness, 0),
        pacing: toFiniteNumber(dims.pacing, 0),
        adaptability: toFiniteNumber(dims.adaptability, 0),
      }
    : undefined

  const weaknesses = Array.isArray(scorecard?.weaknesses)
    ? scorecard.weaknesses
        .filter((x) => typeof x === 'string' && x.trim())
        .slice(0, 6)
        .map((x) => clipText(x, 160))
    : []

  const report = {
    id: String(session?.id || ''),
    title: String(session?.title || '未命名演练'),
    mode: String(session?.mode || 'interview'),
    createdAt: String(session?.createdAt || new Date(0).toISOString()),
    updatedAt: String(session?.updatedAt || session?.createdAt || new Date(0).toISOString()),
    durationSec: Math.max(0, Math.round(toFiniteNumber(session?.durationSec, 0))),
    turnCount: userTurns.length,
    overallScore: scorecard ? Math.round(toFiniteNumber(scorecard.overallScore, 0)) : undefined,
    grade: scorecard && typeof scorecard.grade === 'string' ? scorecard.grade : undefined,
    summary: scorecard && typeof scorecard.summary === 'string' ? clipText(scorecard.summary, MAX_SUMMARY_CHARS) : '',
    avgWpm,
    totalFillers,
    dimensions: normalizedDims,
    weaknesses,
  }

  if (includeTurns) {
    const slicedTurns = turns.slice(-MAX_TURNS_PER_REPORT)
    if (turns.length > MAX_TURNS_PER_REPORT) {
      report.turnsTruncated = true
    }
    report.turns = slicedTurns.map((t) => ({
      id: String(t?.id || ''),
      role: String(t?.role || 'user'),
      text: clipText(t?.text || '', MAX_TURN_TEXT_CHARS),
      timestamp: String(t?.timestamp || ''),
      wpm: t?.metrics ? toFiniteNumber(t.metrics.wpm, 0) : undefined,
      fillerCount: t?.metrics ? toFiniteNumber(t.metrics.fillerCount, 0) : undefined,
      slideIndex: typeof t?.slideIndex === 'number' ? t.slideIndex : undefined,
      coaching:
        t?.coaching && typeof t.coaching === 'object'
          ? {
              ...t.coaching,
              upgradedAnswer:
                typeof t.coaching.upgradedAnswer === 'string'
                  ? clipText(t.coaching.upgradedAnswer, MAX_TURN_TEXT_CHARS)
                  : undefined,
            }
          : undefined,
    }))
  }

  return report
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}

  const modeFilter =
    typeof input.mode === 'string' && ['interview', 'presentation', 'pitch'].includes(input.mode)
      ? input.mode
      : 'all'
  const query = typeof input.query === 'string' ? input.query.trim().toLowerCase() : ''
  const rawLimit = typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 10
  const limit = Math.max(1, Math.min(50, rawLimit))
  const includeTurns = Boolean(input.includeTurns)

  const baseDir = typeof payload.appDir === 'string' && payload.appDir.trim() ? resolve(payload.appDir.trim()) : process.cwd()
  const sessionsFile = join(baseDir, 'data', 'sessions.json')

  if (!existsSync(sessionsFile)) {
    process.stdout.write(
      JSON.stringify({
        ok: true,
        result: {
          reports: [],
          total: 0,
          averageScore: 0,
          sessionsFile,
        },
      }),
    )
    return
  }

  let parsed = null
  try {
    parsed = JSON.parse(readFileSync(sessionsFile, 'utf8'))
  } catch {
    parsed = null
  }

  const rawSessions = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.sessions)
      ? parsed.sessions
      : []

  const filtered = rawSessions
    .filter((s) => s && typeof s === 'object')
    .filter((s) => (modeFilter === 'all' ? true : s.mode === modeFilter))
    .filter((s) => {
      if (!query) return true
      const haystack = [
        s.title,
        s.role,
        s.stakeholder,
        s.scorecard?.summary,
        ...(Array.isArray(s.scorecard?.weaknesses) ? s.scorecard.weaknesses : []),
      ]
        .filter((x) => typeof x === 'string')
        .join(' ')
        .toLowerCase()
      return haystack.includes(query)
    })
    .sort((a, b) => {
      const ta = Date.parse(String(b.updatedAt || b.createdAt || '')) || 0
      const tb = Date.parse(String(a.updatedAt || a.createdAt || '')) || 0
      return ta - tb
    })

  const scored = filtered
    .map((s) => toFiniteNumber(s?.scorecard?.overallScore, NaN))
    .filter((v) => Number.isFinite(v))
  const averageScore =
    scored.length > 0 ? Math.round((scored.reduce((a, b) => a + b, 0) / scored.length) * 10) / 10 : 0

  const reports = filtered.slice(0, limit).map((s) => summarizeSession(s, includeTurns))

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        reports,
        total: filtered.length,
        averageScore,
        sessionsFile,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
