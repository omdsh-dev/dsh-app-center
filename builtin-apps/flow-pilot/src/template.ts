import type { BatchRowRunStatus, ParsedCsvTable } from './types.ts'

export interface TemplateContext {
  input?: string
  prev?: string
  imagePath?: string
  variables?: Record<string, string>
  row?: Record<string, string>
  rowIndex?: number
  rowTotal?: number
  /** Map of nodeId / stepIndex -> output string (powers `{{node.<id>}}` and `{{steps.0.output}}`) */
  steps?: Record<string, string>
  /** Direct alias map of upstream node outputs (`nodeId -> output`) */
  nodes?: Record<string, string>
}

/**
 * Resolves `{{expr}}` placeholders inside workflow prompts, goals, and JSON params:
 * - `{{input}}`: primary run input
 * - `{{prev}}`: combined upstream output (single predecessor or merged parallel outputs)
 * - `{{imagePath}}`: attached screenshot/file path
 * - `{{row.colName}}`: current CSV batch row column
 * - `{{rowIndex}}` / `{{rowTotal}}`: 1-based batch progress
 * - `{{node.<nodeId>}}` / `{{node.<nodeId>.output}}`: specific upstream DAG node output
 * - `{{steps.0.output}}` / `{{steps.<stepId>.output}}`: specific prior step output
 * - `{{varName}}`: workflow variable by key
 */
export function resolveTemplateExpression(expr: string, ctx: TemplateContext): string | undefined {
  const key = expr.trim()
  if (!key) return undefined

  if (key === 'input') return ctx.input ?? ctx.variables?.input ?? ''
  if (key === 'prev') return ctx.prev ?? ''
  if (key === 'imagePath') return ctx.imagePath ?? ctx.variables?.imagePath ?? ''
  if (key === 'rowIndex') return ctx.rowIndex !== undefined ? String(ctx.rowIndex + 1) : ''
  if (key === 'rowTotal') return ctx.rowTotal !== undefined ? String(ctx.rowTotal) : ''

  if (key.startsWith('row.')) {
    const col = key.slice(4).trim()
    if (!col) return ''
    if (ctx.row && Object.prototype.hasOwnProperty.call(ctx.row, col)) {
      return ctx.row[col] ?? ''
    }
    return ''
  }

  if (key.startsWith('node.') || key.startsWith('nodes.')) {
    const rawRest = key.startsWith('nodes.') ? key.slice(6) : key.slice(5)
    const nodeRef = rawRest.split('.')[0]?.trim()
    if (nodeRef) {
      if (ctx.nodes && Object.prototype.hasOwnProperty.call(ctx.nodes, nodeRef)) {
        return ctx.nodes[nodeRef] ?? ''
      }
      if (ctx.steps && Object.prototype.hasOwnProperty.call(ctx.steps, nodeRef)) {
        return ctx.steps[nodeRef] ?? ''
      }
    }
    return ''
  }

  if (key.startsWith('steps.')) {
    const parts = key.slice(6).split('.')
    const stepRef = parts[0]?.trim()
    if (stepRef) {
      if (ctx.steps && Object.prototype.hasOwnProperty.call(ctx.steps, stepRef)) {
        return ctx.steps[stepRef] ?? ''
      }
      if (ctx.nodes && Object.prototype.hasOwnProperty.call(ctx.nodes, stepRef)) {
        return ctx.nodes[stepRef] ?? ''
      }
    }
    return ''
  }

  if (ctx.variables && Object.prototype.hasOwnProperty.call(ctx.variables, key)) {
    return ctx.variables[key] ?? ''
  }

  if (ctx.row && Object.prototype.hasOwnProperty.call(ctx.row, key)) {
    return ctx.row[key] ?? ''
  }

  return undefined
}

export function interpolateTemplate(template: string, ctx: TemplateContext): string {
  if (!template || !template.includes('{{')) return template || ''
  return template.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (raw, expr: string) => {
    const resolved = resolveTemplateExpression(expr, ctx)
    return resolved !== undefined ? resolved : raw
  })
}

export function interpolateJsonValue(value: unknown, ctx: TemplateContext): unknown {
  if (typeof value === 'string') {
    return interpolateTemplate(value, ctx)
  }
  if (Array.isArray(value)) {
    return value.map((item) => interpolateJsonValue(item, ctx))
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = interpolateJsonValue(v, ctx)
    }
    return out
  }
  return value
}

/**
 * RFC-4180 compliant CSV parser supporting quoted commas, escaped `""`,
 * multi-line quoted fields, UTF-8 BOM, and CRLF/LF line endings.
 */
export function parseCsvTable(rawCsv: string): ParsedCsvTable {
  const cleaned = String(rawCsv || '').replace(/^\uFEFF/, '')
  if (!cleaned.trim()) {
    return { headers: [], rows: [] }
  }

  const records: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i]
    if (inQuotes) {
      if (ch === '"') {
        if (cleaned[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
      continue
    }

    if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(field.trim())
      field = ''
    } else if (ch === '\r') {
      if (cleaned[i + 1] === '\n') i += 1
      row.push(field.trim())
      field = ''
      if (row.some((cell) => cell.length > 0)) records.push(row)
      row = []
    } else if (ch === '\n') {
      row.push(field.trim())
      field = ''
      if (row.some((cell) => cell.length > 0)) records.push(row)
      row = []
    } else {
      field += ch
    }
  }

  row.push(field.trim())
  if (row.some((cell) => cell.length > 0)) {
    records.push(row)
  }

  if (records.length === 0) {
    return { headers: [], rows: [] }
  }

  const seenHeaders = new Map<string, number>()
  const headers = records[0].map((rawH, idx) => {
    const base = rawH.trim() || `col_${idx + 1}`
    const count = seenHeaders.get(base) || 0
    seenHeaders.set(base, count + 1)
    return count === 0 ? base : `${base}_${count + 1}`
  })

  const rows: Record<string, string>[] = []
  for (let r = 1; r < records.length; r += 1) {
    const cells = records[r]
    const obj: Record<string, string> = {}
    let nonEmpty = false
    for (let c = 0; c < headers.length; c += 1) {
      const val = (cells[c] ?? '').trim()
      if (val) nonEmpty = true
      obj[headers[c]] = val
    }
    if (nonEmpty) rows.push(obj)
  }

  return { headers, rows }
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '')
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function serializeCsvTable(headers: readonly string[], rows: readonly Record<string, string>[]): string {
  if (headers.length === 0) return ''
  const lines = [headers.map(escapeCsvCell).join(',')]
  for (const r of rows) {
    lines.push(headers.map((h) => escapeCsvCell(r[h] ?? '')).join(','))
  }
  return lines.join('\n')
}

export function selectBatchRowIndices(
  totalRows: number,
  previousStatuses: readonly BatchRowRunStatus[] | undefined,
  retryFailedOnly: boolean,
): number[] {
  const all = Array.from({ length: Math.max(0, totalRows) }, (_, idx) => idx)
  if (!retryFailedOnly || !previousStatuses || previousStatuses.length === 0) {
    return all
  }
  const failed = new Set(
    previousStatuses
      .filter((r) => r.status === 'failed' || r.status === 'pending')
      .map((r) => r.rowIndex),
  )
  return all.filter((idx) => failed.has(idx))
}

export interface CronPreset {
  id: string
  label: string
  cron: string
  hint: string
}

export const CRON_PRESETS: readonly CronPreset[] = [
  { id: 'daily-9', label: '每天早 9:00', cron: '0 9 * * *', hint: '每日晨间巡检与简报' },
  { id: 'weekday-18', label: '工作日晚 18:00', cron: '0 18 * * 1-5', hint: '周一至周五下班汇总' },
  { id: 'hourly', label: '每小时整点', cron: '0 * * * *', hint: '高频状态监控' },
  { id: 'friday-17', label: '每周五 17:30', cron: '30 17 * * 5', hint: '周度归档与复盘' },
]

export function isValidCronExpression(cron: string): boolean {
  const parts = String(cron || '').trim().split(/\s+/)
  if (parts.length !== 5) return false
  const fieldRe = /^(\*|\d+(-\d+)?(,\d+(-\d+)?)*)(\/\d+)?$/
  return parts.every((part) => fieldRe.test(part))
}

export function describeCron(cron: string): string {
  const trimmed = String(cron || '').trim()
  if (!trimmed) return '未设置 Cron 表达式'
  const preset = CRON_PRESETS.find((p) => p.cron === trimmed)
  if (preset) return `${preset.label} (${trimmed})`
  const parts = trimmed.split(/\s+/)
  if (parts.length !== 5) return `自定义 Cron (${trimmed})`
  const [min, hour, dom, mon, dow] = parts
  if (dom === '*' && mon === '*') {
    if (dow === '*' && /^\d+$/.test(min) && /^\d+$/.test(hour)) {
      return `每天 ${hour.padStart(2, '0')}:${min.padStart(2, '0')}`
    }
    if (dow === '1-5' && /^\d+$/.test(min) && /^\d+$/.test(hour)) {
      return `工作日 ${hour.padStart(2, '0')}:${min.padStart(2, '0')}`
    }
    if (hour === '*' && min === '0' && dow === '*') {
      return '每小时整点'
    }
    if (min.startsWith('*/') && hour === '*' && dow === '*') {
      return `每隔 ${min.slice(2)} 分钟`
    }
  }
  return `定时计划 (${trimmed})`
}
