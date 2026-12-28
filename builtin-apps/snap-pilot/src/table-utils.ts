import type { ExtractedTable } from './types.ts'

function normalizeCell(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

function tryParseJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return null

  const candidates: string[] = [trimmed]
  const fenceRe = /```(?:json)?\s*([\s\S]*?)```/gi
  let match: RegExpExecArray | null
  while ((match = fenceRe.exec(trimmed)) !== null) {
    if (match[1]?.trim()) candidates.unshift(match[1].trim())
  }

  const firstBrace = trimmed.indexOf('{')
  const lastBrace = trimmed.lastIndexOf('}')
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    candidates.push(trimmed.slice(firstBrace, lastBrace + 1))
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // try next candidate
    }
  }
  return null
}

function parseMarkdownPipeTable(raw: string): ExtractedTable | null {
  const lines = String(raw || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.includes('|'))

  if (lines.length < 2) return null

  const splitRow = (line: string): string[] => {
    const stripped = line.replace(/^\|/, '').replace(/\|$/, '')
    return stripped.split('|').map((cell) => cell.trim())
  }

  const headers = splitRow(lines[0]).filter((_, idx, arr) => !(arr.length === 1 && !arr[0]))
  if (headers.length === 0) return null

  let startIdx = 1
  if (lines[1] && /^[\s|:-]+$/.test(lines[1])) {
    startIdx = 2
  }

  const rows: string[][] = []
  for (let i = startIdx; i < lines.length; i += 1) {
    const cells = splitRow(lines[i])
    if (cells.every((c) => !c)) continue
    const aligned = Array.from({ length: headers.length }, (_, idx) => cells[idx] ?? '')
    rows.push(aligned)
  }

  if (rows.length === 0) return null
  return {
    title: '提取的表格',
    headers,
    rows,
  }
}

export function normalizeExtractedTable(input: unknown): ExtractedTable | null {
  if (!input || typeof input !== 'object') return null
  const rec = input as Record<string, unknown>
  const rawHeaders = Array.isArray(rec.headers)
    ? rec.headers
    : Array.isArray(rec.columns)
      ? rec.columns
      : []
  const rawRows = Array.isArray(rec.rows)
    ? rec.rows
    : Array.isArray(rec.data)
      ? rec.data
      : []

  let headers = rawHeaders.map(normalizeCell)
  const rows: string[][] = []

  for (const rawRow of rawRows) {
    if (Array.isArray(rawRow)) {
      rows.push(rawRow.map(normalizeCell))
    } else if (rawRow && typeof rawRow === 'object') {
      const obj = rawRow as Record<string, unknown>
      if (headers.length === 0) {
        headers = Object.keys(obj)
      }
      rows.push(headers.map((h) => normalizeCell(obj[h])))
    }
  }

  if (headers.length === 0 && rows.length > 0) {
    headers = rows[0].map((_, idx) => `列 ${idx + 1}`)
  }

  if (headers.length === 0) return null

  const colCount = Math.max(headers.length, ...rows.map((r) => r.length))
  while (headers.length < colCount) {
    headers.push(`列 ${headers.length + 1}`)
  }
  const normalizedRows = rows.map((row) =>
    Array.from({ length: colCount }, (_, idx) => row[idx] ?? ''),
  )

  const title =
    typeof rec.title === 'string' && rec.title.trim() ? rec.title.trim() : '提取的表格'
  const notes = typeof rec.notes === 'string' && rec.notes.trim() ? rec.notes.trim() : undefined

  return {
    title,
    headers,
    rows: normalizedRows,
    ...(notes ? { notes } : {}),
  }
}

export function parseVisionTableResponse(
  rawText: string,
  parsedJson?: unknown,
): ExtractedTable | null {
  if (parsedJson !== undefined) {
    const direct = normalizeExtractedTable(parsedJson)
    if (direct) return direct
  }
  const obj = tryParseJsonObject(rawText)
  if (obj) {
    const fromJson = normalizeExtractedTable(obj)
    if (fromJson) return fromJson
  }
  return parseMarkdownPipeTable(rawText)
}

export function escapeCsvCell(value: string): string {
  const s = String(value ?? '')
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

export function serializeTableToCsv(
  table: ExtractedTable,
  options?: { includeBom?: boolean },
): string {
  const lines = [
    table.headers.map(escapeCsvCell).join(','),
    ...table.rows.map((row) => row.map(escapeCsvCell).join(',')),
  ]
  const body = lines.join('\r\n')
  return options?.includeBom ? `\uFEFF${body}` : body
}

export function serializeTableToTsv(table: ExtractedTable): string {
  const sanitize = (cell: string) => String(cell ?? '').replace(/[\t\r\n]+/g, ' ').trim()
  const lines = [
    table.headers.map(sanitize).join('\t'),
    ...table.rows.map((row) => row.map(sanitize).join('\t')),
  ]
  return lines.join('\n')
}
