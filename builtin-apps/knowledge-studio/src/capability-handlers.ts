/**
 * Shared self-runtime `ui-rpc` capability handlers for 随记 (`exitAndIngestNote` & `ingestSource`).
 * Registered in BOTH the main workbench (`main.tsx`) and Floating Capsule (`floating.tsx`)
 * so whichever window handles the Bridge `capability:invoke` writes standard Obsidian `.md`
 * files and synchronizes vault state across windows via `suiji.vault.syncTick.v2`.
 */
import { IngestPipeline, isLikelyUrl } from './ingest'
import type { KnowledgeItem } from './types'
import { KnowledgeVault, normalizeFolderPath } from './vault'
import { appendWikilinksSection } from './wikilinks'

export interface ExitAndIngestInput {
  content: string
  title?: string
  folder?: string
  tags?: string[]
  links?: string[]
}

export interface ExitAndIngestResult {
  saved: true
  shouldExit: true
  title: string
  path: string
  folder: string
  tags: string[]
}

export interface IngestSourceInput {
  source: string
  folder?: string
  titleHint?: string
}

export interface IngestSourceResult {
  ingested: true
  title: string
  path: string
  folder: string
  summary: string
  content: string
}

export interface SuijiCapabilityHandlerOptions {
  vault: KnowledgeVault
  ingest: IngestPipeline
  ensureReady?: () => Promise<unknown>
  onVaultMutated?: (item: KnowledgeItem) => void
  sourceRef?: string
}

function cleanFolderArg(raw: unknown): string {
  const norm = normalizeFolderPath(typeof raw === 'string' ? raw : '')
  if (!norm || norm === '全部' || norm === '未分类' || norm === '根目录') return ''
  return norm
}

function cleanStringList(raw: unknown, stripPrefix: 'tag' | 'link'): string[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const entry of raw) {
    if (typeof entry !== 'string') continue
    const cleaned =
      stripPrefix === 'tag'
        ? entry.trim().replace(/^#+/, '').trim()
        : entry.trim().replace(/^\[\[|\]\]$/g, '').trim()
    if (!cleaned || seen.has(cleaned)) continue
    seen.add(cleaned)
    out.push(cleaned)
    if (out.length >= 12) break
  }
  return out
}

function deriveNoteTitle(rawTitle: unknown, content: string): string {
  if (typeof rawTitle === 'string' && rawTitle.trim()) {
    return rawTitle.trim().slice(0, 64)
  }
  const firstLine = content
    .split(/\r?\n/)
    .map((line) => line.replace(/^#+\s*/, '').replace(/^[-*]\s+/, '').trim())
    .find(Boolean)
  if (!firstLine) return '随手记'
  return firstLine.length > 36 ? `${firstLine.slice(0, 36)}…` : firstLine
}

function broadcastVaultSyncTick(): void {
  try {
    localStorage.setItem('suiji.vault.syncTick.v2', String(Date.now()))
  } catch {
    // ignore storage quota / unavailable errors
  }
}

export async function handleExitAndIngestNote(
  opts: SuijiCapabilityHandlerOptions,
  rawInput: Record<string, unknown>,
): Promise<ExitAndIngestResult> {
  if (opts.ensureReady) {
    await opts.ensureReady()
  }

  const content = typeof rawInput.content === 'string' ? rawInput.content.trim() : ''
  if (!content) {
    throw new Error('exitAndIngestNote requires a non-empty `content` string.')
  }

  const title = deriveNoteTitle(rawInput.title, content)
  const folder = cleanFolderArg(rawInput.folder)
  const tags = cleanStringList(rawInput.tags, 'tag')
  const links = cleanStringList(rawInput.links, 'link')

  let body = content.replace(/^#\s+[^\n]+\n+/, '').trim() || content
  if (links.length > 0) {
    body = appendWikilinksSection(body, links)
  }

  const { item } = await opts.vault.createNote({
    title,
    topic: folder,
    tags: tags.length > 0 ? tags : ['随手记'],
    markdown: body,
    sourceType: 'note',
    sourceRef: opts.sourceRef || '随记 AI 智能入库',
  })

  broadcastVaultSyncTick()
  opts.onVaultMutated?.(item)

  return {
    saved: true,
    shouldExit: true,
    title: item.title,
    path: item.notePath,
    folder: item.topic || '',
    tags: item.tags,
  }
}

export async function handleIngestSource(
  opts: SuijiCapabilityHandlerOptions,
  rawInput: Record<string, unknown>,
): Promise<IngestSourceResult> {
  if (opts.ensureReady) {
    await opts.ensureReady()
  }

  const source = typeof rawInput.source === 'string' ? rawInput.source.trim() : ''
  if (!source) {
    throw new Error('ingestSource requires a non-empty `source` URL or file path.')
  }

  const folder = cleanFolderArg(rawInput.folder)
  const titleHint = typeof rawInput.titleHint === 'string' ? rawInput.titleHint.trim() : ''

  const callbacks = {
    onUpdate: (item: KnowledgeItem) => {
      opts.onVaultMutated?.(item)
    },
  }

  let ingestedItem = isLikelyUrl(source)
    ? await opts.ingest.ingestUrl(source, folder, callbacks)
    : await opts.ingest.ingestFilePath(source, folder, callbacks)

  if (ingestedItem.status === 'error') {
    throw new Error(ingestedItem.errorMessage || `无法解析并入库来源：${source}`)
  }

  const patch: { title?: string; topic?: string } = {}
  if (titleHint && titleHint !== ingestedItem.title) {
    patch.title = titleHint
  }
  if (folder && folder !== ingestedItem.topic) {
    patch.topic = folder
    await opts.vault.createFolder(folder).catch(() => {})
  }
  if (patch.title !== undefined || patch.topic !== undefined) {
    const updated = await opts.vault.updateNote(ingestedItem.id, patch)
    if (updated) {
      ingestedItem = updated
    }
  }

  const content = await opts.vault.getNoteContent(ingestedItem)
  broadcastVaultSyncTick()
  opts.onVaultMutated?.(ingestedItem)

  return {
    ingested: true,
    title: ingestedItem.title,
    path: ingestedItem.notePath,
    folder: ingestedItem.topic || '',
    summary: ingestedItem.summary || ingestedItem.excerpt || '',
    content: content.slice(0, 16000),
  }
}

export function registerSuijiAgentCapabilityHandlers(
  opts: SuijiCapabilityHandlerOptions,
): () => void {
  const caps = window.DSHApp?.capabilities
  if (!caps?.registerHandler) {
    return () => {}
  }

  const disposeExit = caps.registerHandler('exitAndIngestNote', async (rawInput) =>
    handleExitAndIngestNote(opts, rawInput && typeof rawInput === 'object' ? rawInput : {}),
  )
  const disposeIngest = caps.registerHandler('ingestSource', async (rawInput) =>
    handleIngestSource(opts, rawInput && typeof rawInput === 'object' ? rawInput : {}),
  )

  return () => {
    disposeExit()
    disposeIngest()
  }
}
