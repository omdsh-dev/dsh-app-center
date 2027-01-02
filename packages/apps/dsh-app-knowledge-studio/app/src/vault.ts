/**
 * 100% Native Obsidian Markdown Vault Engine (`src/vault.ts`).
 *
 * - ZERO proprietary `index.json` required! Recursively scans standard `.md` files
 *   inside ANY active vault root (built-in `<appDir>/vault` OR any user-selected
 *   local Obsidian workspace folder).
 * - Never touches `.obsidian/`, `.trash/`, `.git/`, or any dot-directory.
 * - Direct filesystem operations via `DSHApp.system.{listDir,readFile,writeFile,deleteFile,renameFile,mkdir}`.
 * - Preserves subfolders, YAML frontmatter (`tags`, `aliases`, `created`, `updated`, `source`),
 *   inline `#tags`, `[[Note]]`, `[[Note|Alias]]`, and `![[embed]]`.
 * - Persists `activeVaultPath` + `recentVaults[]` in `localStorage` (plus graceful
 *   browser-only fallback when `DSHApp.system.listDir` is unavailable).
 */
import type { BacklinkIndex, ExportRecord, FolderTreeNode, KnowledgeItem, VaultDescriptor, VaultIndex } from './types'
import { broadcastVaultSync } from './capability-handlers'
import {
  buildBacklinkIndex,
  extractInlineTags,
  parseFrontmatter,
  resolveWikilinkTarget,
  serializeObsidianMarkdown,
} from './wikilinks'

const LS_ACTIVE_VAULT_KEY = 'suiji.activeVaultPath.v2'
const LS_RECENT_VAULTS_KEY = 'suiji.recentVaults.v2'
const LS_EXPORTS_PREFIX = 'suiji.exports.v2.'
const LS_FALLBACK_NOTES_KEY = 'suiji.fallbackNotes.v2'

export function createId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8)
  return `${prefix}-${Date.now().toString(36)}-${rand}`
}

export function slugifyFilename(input: string, fallback = 'document'): string {
  const cleaned = String(input || '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64)
  return cleaned || fallback
}

export function sanitizeNoteFileName(title: string): string {
  const cleaned = String(title || '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\.+/, '')
    .slice(0, 80)
    .trim()
  return cleaned || '未命名笔记'
}

export function sanitizeAttachmentFileName(filename: string): string {
  const raw = String(filename || '').trim().replace(/^.*[\\/]/, '')
  const dotIdx = raw.lastIndexOf('.')
  const rawBase = dotIdx > 0 ? raw.slice(0, dotIdx) : raw
  const rawExt = dotIdx > 0 ? raw.slice(dotIdx).replace(/[^a-zA-Z0-9.]/g, '').slice(0, 16) : ''
  const cleanBase = rawBase
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\.+/, '')
    .slice(0, 80)
    .trim()
  return `${cleanBase || 'attachment'}${rawExt}`
}

export function countWords(text: string): number {
  const s = String(text || '').trim()
  if (!s) return 0
  const cjk = (s.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length
  const latin = (s.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[a-zA-Z0-9_]+/g) || []).length
  return cjk + latin
}

export function extractExcerpt(markdown: string, maxLen = 140): string {
  const plain = String(markdown || '')
    .replace(/^---[\s\S]*?---\s*/m, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[\[[^\]|\n]+\|([^\]\n]+)\]\]/g, '$1')
    .replace(/!?\[\[([^\]#\n]+)(?:#[^\]\n]*)?\]\]/g, '$1')
    .replace(/[#>*`_\-\[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.length > maxLen ? plain.slice(0, maxLen) + '…' : plain
}

/**
 * Guard against `.obsidian/`, `.trash/`, `.git/`, hidden dot-files, and `_inbox/`.
 */
export function isVisibleObsidianRelPath(relPath: string): boolean {
  const normalized = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '')
  if (!normalized) return false
  const parts = normalized.split('/').filter(Boolean)
  if (parts.length === 0) return false
  for (const seg of parts) {
    if (seg.startsWith('.')) return false
    if (seg === '_inbox' || seg === 'node_modules') return false
  }
  return true
}

/**
 * Normalize a relative folder path (`A\\B//C/` -> `A/B/C`). Empty string means vault root.
 */
export function normalizeFolderPath(folderPath: string): string {
  return String(folderPath || '')
    .trim()
    .replace(/\\/g, '/')
    .replace(/[:*?"<>|]/g, '')
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean)
    .join('/')
}

/**
 * Expand a nested folder path into itself and all ancestor prefixes:
 * `"A/B/C"` -> `["A", "A/B", "A/B/C"]`.
 */
export function expandFolderAncestors(folderPath: string): string[] {
  const clean = normalizeFolderPath(folderPath)
  if (!clean) return []
  const parts = clean.split('/')
  const out: string[] = []
  for (let i = 0; i < parts.length; i += 1) {
    out.push(parts.slice(0, i + 1).join('/'))
  }
  return out
}

/**
 * Build a true recursive multi-level folder tree (`FolderTreeNode[]`) from flat
 * folder paths and notes. Supports arbitrary nesting depth (`A/B/C/...`).
 * When `searchQuery` is non-empty, prunes empty branches cleanly.
 */
export function buildFolderTree(
  folders: string[],
  items: KnowledgeItem[],
  searchQuery = '',
): { rootItems: KnowledgeItem[]; tree: FolderTreeNode[] } {
  const rootItems: KnowledgeItem[] = []
  const nodeMap = new Map<string, FolderTreeNode>()

  const ensureNode = (folderPath: string): FolderTreeNode | null => {
    const clean = normalizeFolderPath(folderPath)
    if (!clean) return null
    const existing = nodeMap.get(clean)
    if (existing) return existing
    const parts = clean.split('/')
    let parent: FolderTreeNode | null = null
    for (let i = 0; i < parts.length; i += 1) {
      const segPath = parts.slice(0, i + 1).join('/')
      let cur = nodeMap.get(segPath)
      if (!cur) {
        cur = {
          path: segPath,
          name: parts[i],
          depth: i,
          children: [],
          items: [],
          totalCount: 0,
        }
        nodeMap.set(segPath, cur)
        if (parent) {
          parent.children.push(cur)
        }
      }
      parent = cur
    }
    return parent
  }

  for (const f of folders) {
    if (f && isVisibleObsidianRelPath(f)) {
      ensureNode(f)
    }
  }

  for (const item of items) {
    const folder = normalizeFolderPath(item.topic || '')
    if (!folder) {
      rootItems.push(item)
    } else {
      const node = ensureNode(folder)
      if (node) node.items.push(item)
      else rootItems.push(item)
    }
  }

  const pruneEmpty = Boolean(searchQuery.trim())
  const finalize = (node: FolderTreeNode): number => {
    node.children.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
    let count = node.items.length
    const keptChildren: FolderTreeNode[] = []
    for (const child of node.children) {
      const childCount = finalize(child)
      count += childCount
      if (!pruneEmpty || childCount > 0) {
        keptChildren.push(child)
      }
    }
    node.children = keptChildren
    node.totalCount = count
    return count
  }

  const topLevel = Array.from(nodeMap.values())
    .filter((n) => n.depth === 0)
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))

  const keptTop: FolderTreeNode[] = []
  for (const n of topLevel) {
    const total = finalize(n)
    if (!pruneEmpty || total > 0) {
      keptTop.push(n)
    }
  }

  return { rootItems, tree: keptTop }
}

function getParentFolder(relPath: string): string {
  const norm = relPath.replace(/\\/g, '/').replace(/^\/+/, '')
  const idx = norm.lastIndexOf('/')
  return idx >= 0 ? norm.slice(0, idx) : ''
}

function getBaseNameNoExt(relPath: string): string {
  const norm = relPath.replace(/\\/g, '/').replace(/^\/+/, '')
  const idx = norm.lastIndexOf('/')
  const file = idx >= 0 ? norm.slice(idx + 1) : norm
  return file.replace(/\.md$/i, '')
}

function folderLabelFromPath(absPath: string, isDefault: boolean): string {
  if (isDefault || !absPath) return '随记默认工作区'
  const clean = absPath.replace(/\/+$/, '')
  const idx = clean.lastIndexOf('/')
  return idx >= 0 ? clean.slice(idx + 1) || clean : clean
}

function buildStarterNotes(): Array<{ relPath: string; content: string }> {
  const today = new Date().toISOString().slice(0, 10)
  return [
    {
      relPath: '欢迎使用随记.md',
      content: serializeObsidianMarkdown(
        { tags: ['使用指南', '随记'], aliases: ['Welcome', '随记指南'], created: today, updated: today },
        `把任何文件、网页链接、音频或灵感拖入「随记」，自动以 **100% 原生 Obsidian Markdown** 格式沉淀为本地双向链接知识库。

## 核心特性

1. **原生兼容 Obsidian**：无需专有数据库，支持点击左上角切换器直接打开你已有的本地 Obsidian 工作区文件夹（自动保护 \`.obsidian/\` 与 \`.trash/\`）。
2. **主页万能投递 + 关系图谱**：在 **主页** 一站式输入文字、语音、粘贴链接或拖入任意文件；未知或复杂格式（如 \`.xlsx\`、\`.pptx\`、\`.epub\`、\`.zip\`、\`.sqlite\`）自动交由后台 Agent 工具解析入库。
3. **双向链接与反链**：编辑时输入 \`[[\` 自动补全笔记与别名，支持 \`[[笔记|别名]]\` 与 \`![[嵌入]]\`。详见 [[双向链接与工作流]]。
4. **拖拽上下文与 GenUI**：把左侧任意笔记拖入右侧 AI 面板，或在正文中划词「丢给右侧 AI」，支持持久化历史对话、GenUI 交互图表与一键导出 **Word (.docx)** / **PPT (.pptx)**。`,
      ),
    },
    {
      relPath: '产品方案/双向链接与工作流.md',
      content: serializeObsidianMarkdown(
        { tags: ['工作流', '双向链接'], aliases: ['双链指南'], created: today, updated: today },
        `「随记」完全遵循 Obsidian 文件与语法约定，所有笔记均为标准 \`.md\` 文件，可随时用 Obsidian、VS Code 或任意编辑器共同打开。

## 双向链接与别名

- 输入 \`[[\` 即可按标题或别名快速链接已有笔记，例如返回 [[欢迎使用随记|随记主页引导]]。
- 笔记底部的 **反向链接** 会实时汇总所有引用当前笔记的上下文片段。
- 回到左侧顶部的 **主页**，即可在交互式关系图谱中全局漫游与按 \`#标签\` 筛选。

## 悬浮胶囊（Alt+Space）

- 按 \`Alt+Space\` 随时呼出全能桌面悬浮胶囊，支持拖拽文件、语音/文字输入与自动意图分流（记录先预览确认再入库，问答直接展开并可回到主界面继续）。`,
      ),
    },
  ]
}

export class KnowledgeVault {
  private appDir = ''
  private activeVaultPath = '' // '' means built-in `<appDir>/vault`
  private recentVaults: VaultDescriptor[] = []
  private index: VaultIndex = {
    version: 2,
    vaultPath: 'vault',
    vaultName: '随记默认工作区',
    updatedAt: new Date().toISOString(),
    topics: [],
    folders: [],
    items: [],
    exports: [],
  }
  private rawContentCache = new Map<string, string>()
  private bodyCache = new Map<string, string>()
  /** Vault-wide shortest-path index for non-MD media/attachment files: lowercase basename -> vault relPath. */
  private mediaFileByBasename = new Map<string, string>()
  private extraFolders = new Set<string>()
  private fsAvailable = true

  async init(): Promise<VaultIndex> {
    await this.resolveAppDir()
    this.loadVaultPrefs()
    await this.scanVault()
    return this.index
  }

  private async resolveAppDir(): Promise<void> {
    if (window.dshNative?.meta?.appDir) {
      this.appDir = window.dshNative.meta.appDir.replace(/\/+$/, '')
      return
    }
    if (window.__DSH_APP_EMBED__?.appDir) {
      this.appDir = window.__DSH_APP_EMBED__.appDir.replace(/\/+$/, '')
      return
    }
    try {
      const cfg = await window.DSHApp?.getRuntimeConfig?.()
      if (cfg?.appDir) {
        this.appDir = cfg.appDir.replace(/\/+$/, '')
      }
    } catch {
      // Relative mode
    }
  }

  private getDefaultVaultRoot(): string {
    return this.appDir ? `${this.appDir}/vault` : 'vault'
  }

  getVaultDiskPath(): string {
    return this.activeVaultPath || this.getDefaultVaultRoot()
  }

  isDefaultVault(): boolean {
    return !this.activeVaultPath
  }

  getActiveVaultDescriptor(): VaultDescriptor {
    const isDef = this.isDefaultVault()
    const p = this.getVaultDiskPath()
    return {
      path: p,
      name: folderLabelFromPath(p, isDef),
      isDefault: isDef,
      lastOpenedAt: new Date().toISOString(),
    }
  }

  getRecentVaults(): VaultDescriptor[] {
    return this.recentVaults
  }

  private loadVaultPrefs(): void {
    try {
      this.activeVaultPath = (localStorage.getItem(LS_ACTIVE_VAULT_KEY) || '').trim()
      const raw = localStorage.getItem(LS_RECENT_VAULTS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          this.recentVaults = parsed.filter(
            (v): v is VaultDescriptor => Boolean(v && typeof v.path === 'string' && typeof v.name === 'string'),
          )
        }
      }
    } catch {
      this.activeVaultPath = ''
      this.recentVaults = []
    }
  }

  private saveVaultPrefs(): void {
    try {
      if (this.activeVaultPath) {
        localStorage.setItem(LS_ACTIVE_VAULT_KEY, this.activeVaultPath)
      } else {
        localStorage.removeItem(LS_ACTIVE_VAULT_KEY)
      }
      localStorage.setItem(LS_RECENT_VAULTS_KEY, JSON.stringify(this.recentVaults.slice(0, 8)))
    } catch {
      // ignore
    }
  }

  private recordRecentVault(absPath: string): void {
    if (!absPath) return
    const clean = absPath.replace(/\/+$/, '')
    const entry: VaultDescriptor = {
      path: clean,
      name: folderLabelFromPath(clean, false),
      isDefault: false,
      lastOpenedAt: new Date().toISOString(),
    }
    this.recentVaults = [entry, ...this.recentVaults.filter((v) => v.path !== clean)].slice(0, 8)
    this.saveVaultPrefs()
  }

  async openExternalVault(absDirPath: string): Promise<VaultIndex> {
    const clean = absDirPath.trim().replace(/\/+$/, '')
    this.activeVaultPath = clean
    this.extraFolders.clear()
    if (clean) this.recordRecentVault(clean)
    else this.saveVaultPrefs()
    await this.scanVault()
    return this.index
  }

  async switchToDefaultVault(): Promise<VaultIndex> {
    this.activeVaultPath = ''
    this.extraFolders.clear()
    this.saveVaultPrefs()
    await this.scanVault()
    return this.index
  }

  async pickAndOpenObsidianVault(): Promise<VaultIndex | null> {
    if (!window.DSHApp?.system?.pickFile) {
      throw new Error('当前环境不支持选择本地文件夹。')
    }
    const res = await window.DSHApp.system.pickFile({
      title: '选择 Obsidian 工作区文件夹',
      buttonLabel: '打开工作区',
      directories: true,
      files: false,
      multiple: false,
    })
    if (!res || res.canceled || !res.paths || res.paths.length === 0) return null
    return await this.openExternalVault(res.paths[0])
  }

  resolvePath(relPath: string): string {
    const clean = relPath.replace(/^\/+/, '')
    const root = this.getVaultDiskPath().replace(/\/+$/, '')
    return root ? `${root}/${clean}` : clean
  }

  private getExportsStorageKey(): string {
    return `${LS_EXPORTS_PREFIX}${this.getVaultDiskPath()}`
  }

  private loadExportRecords(): ExportRecord[] {
    try {
      const raw = localStorage.getItem(this.getExportsStorageKey())
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed as ExportRecord[]
      }
    } catch {
      // ignore
    }
    return []
  }

  private saveExportRecords(exportsList: ExportRecord[]): void {
    try {
      localStorage.setItem(this.getExportsStorageKey(), JSON.stringify(exportsList))
    } catch {
      // ignore
    }
  }

  private buildItemFromRawMarkdown(relPath: string, rawMarkdown: string, mtimeMs?: number): KnowledgeItem {
    const normRel = relPath.replace(/\\/g, '/').replace(/^\/+/, '')
    const parsed = parseFrontmatter(rawMarkdown)
    const folder = getParentFolder(normRel)
    const fileBase = getBaseNameNoExt(normRel)
    const title = parsed.obsidian.title || fileBase
    const inlineTags = extractInlineTags(parsed.body)
    const tags = Array.from(new Set([...parsed.obsidian.tags, ...inlineTags]))
    const isoNow = new Date(mtimeMs && mtimeMs > 0 ? mtimeMs : Date.now()).toISOString()

    return {
      id: normRel,
      title,
      aliases: parsed.obsidian.aliases,
      summary: parsed.obsidian.summary || extractExcerpt(parsed.body, 110),
      topic: folder,
      tags,
      sourceType: parsed.obsidian.source?.startsWith('http') ? 'url' : 'note',
      sourceRef: parsed.obsidian.source || normRel,
      attachmentPath: parsed.obsidian.attachment,
      notePath: normRel,
      excerpt: extractExcerpt(parsed.body, 140),
      wordCount: countWords(parsed.body),
      status: 'ready',
      createdAt: parsed.obsidian.created || isoNow,
      updatedAt: parsed.obsidian.updated || isoNow,
    }
  }

  /**
   * Recursively scan the active vault root for standard Obsidian `.md` files & folders.
   * Never touches `.obsidian/` or `.trash/`.
   */
  async scanVault(): Promise<VaultIndex> {
    const vaultRoot = this.getVaultDiskPath()
    const vaultName = folderLabelFromPath(vaultRoot, this.isDefaultVault())
    const sys = window.DSHApp?.system

    this.rawContentCache.clear()
    this.bodyCache.clear()
    this.mediaFileByBasename.clear()

    const items: KnowledgeItem[] = []
    const folderSet = new Set<string>(this.extraFolders)

    if (sys?.listDir && sys?.readFile) {
      try {
        // Ensure default vault directory exists on first run
        if (this.isDefaultVault() && sys.mkdir) {
          await sys.mkdir({ path: vaultRoot }).catch(() => {})
        }

        const listed = await sys.listDir({
          path: vaultRoot,
          recursive: true,
          maxDepth: 8,
          includeHidden: false,
        })
        this.fsAvailable = true

        const entries = Array.isArray(listed?.entries) ? listed.entries : []
        const mdEntries: Array<{ relPath: string; absPath: string; mtimeMs: number }> = []

        for (const entry of entries) {
          const rel = (
            entry.relativePath ||
            (entry.path.startsWith(vaultRoot) ? entry.path.slice(vaultRoot.length).replace(/^\/+/, '') : entry.name)
          ).replace(/\\/g, '/')

          if (!isVisibleObsidianRelPath(rel)) continue

          if (entry.isDirectory) {
            if (
              rel !== 'Exports' &&
              !rel.startsWith('Exports/') &&
              rel !== 'attachments' &&
              !rel.startsWith('attachments/')
            ) {
              for (const anc of expandFolderAncestors(rel)) folderSet.add(anc)
            }
            continue
          }
          if (/\.md$/i.test(entry.name)) {
            mdEntries.push({ relPath: rel, absPath: entry.path || this.resolvePath(rel), mtimeMs: entry.mtimeMs || 0 })
            const parent = getParentFolder(rel)
            if (parent) {
              for (const anc of expandFolderAncestors(parent)) folderSet.add(anc)
            }
          } else if (entry.name) {
            const key = entry.name.toLowerCase()
            // Prefer `attachments/` over arbitrary subfolders on basename collision
            if (!this.mediaFileByBasename.has(key) || rel.startsWith('attachments/')) {
              this.mediaFileByBasename.set(key, rel)
            }
          }
        }

        // Seed starter notes ONLY on empty built-in default vault (never pollute user's external Obsidian vault!)
        if (mdEntries.length === 0 && this.isDefaultVault()) {
          for (const starter of buildStarterNotes()) {
            await this.writeRawTextFile(starter.relPath, starter.content)
            const parsed = parseFrontmatter(starter.content)
            this.rawContentCache.set(starter.relPath, starter.content)
            this.bodyCache.set(starter.relPath, parsed.body)
            items.push(this.buildItemFromRawMarkdown(starter.relPath, starter.content))
            const parent = getParentFolder(starter.relPath)
            if (parent) {
              for (const anc of expandFolderAncestors(parent)) folderSet.add(anc)
            }
          }
        } else {
          await Promise.all(
            mdEntries.map(async (f) => {
              try {
                const res = await sys.readFile({ path: f.absPath, encoding: 'utf8' })
                const raw = typeof res?.content === 'string' ? res.content : ''
                const parsed = parseFrontmatter(raw)
                this.rawContentCache.set(f.relPath, raw)
                this.bodyCache.set(f.relPath, parsed.body)
                items.push(this.buildItemFromRawMarkdown(f.relPath, raw, f.mtimeMs))
              } catch {
                // Skip unreadable file safely
              }
            }),
          )
        }
      } catch {
        this.fsAvailable = false
      }
    } else {
      this.fsAvailable = false
    }

    // Browser-only localStorage fallback when system FS is unavailable
    if (!this.fsAvailable) {
      const fallbackNotes = this.loadFallbackNotes()
      for (const [relPath, raw] of Object.entries(fallbackNotes)) {
        if (!isVisibleObsidianRelPath(relPath)) continue
        const parsed = parseFrontmatter(raw)
        this.rawContentCache.set(relPath, raw)
        this.bodyCache.set(relPath, parsed.body)
        items.push(this.buildItemFromRawMarkdown(relPath, raw))
        const parent = getParentFolder(relPath)
        if (parent) {
          for (const anc of expandFolderAncestors(parent)) folderSet.add(anc)
        }
      }
    }

    items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title, 'zh-CN'))

    const folders = Array.from(folderSet).sort((a, b) => a.localeCompare(b, 'zh-CN'))
    this.index = {
      version: 2,
      vaultPath: vaultRoot,
      vaultName,
      updatedAt: new Date().toISOString(),
      topics: folders,
      folders,
      items,
      exports: this.loadExportRecords(),
    }
    return this.index
  }

  async reload(): Promise<VaultIndex> {
    return await this.scanVault()
  }

  private loadFallbackNotes(): Record<string, string> {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_NOTES_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') return parsed as Record<string, string>
      }
    } catch {
      // ignore
    }
    const seed: Record<string, string> = {}
    for (const s of buildStarterNotes()) seed[s.relPath] = s.content
    this.saveFallbackNotes(seed)
    return seed
  }

  private saveFallbackNotes(map: Record<string, string>): void {
    try {
      localStorage.setItem(LS_FALLBACK_NOTES_KEY, JSON.stringify(map))
    } catch {
      // ignore
    }
  }

  getIndex(): VaultIndex {
    return this.index
  }

  getTopics(): string[] {
    return this.index.folders
  }

  getFolders(): string[] {
    return this.index.folders
  }

  getAllTags(): Array<{ tag: string; count: number }> {
    const counts = new Map<string, number>()
    for (const item of this.index.items) {
      const merged = new Set<string>(item.tags || [])
      const body = this.bodyCache.get(item.id)
      if (body) {
        for (const t of extractInlineTags(body)) merged.add(t)
      }
      for (const tag of merged) {
        const clean = tag.trim()
        if (!clean) continue
        counts.set(clean, (counts.get(clean) || 0) + 1)
      }
    }
    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'))
  }

  getBacklinkIndex(): BacklinkIndex {
    return buildBacklinkIndex(this.index.items, this.bodyCache)
  }

  getItemById(id: string): KnowledgeItem | undefined {
    return this.index.items.find((it) => it.id === id)
  }

  findItemByTitle(title: string): KnowledgeItem | undefined {
    return resolveWikilinkTarget(this.index.items, title)
  }

  getExportById(id: string): ExportRecord | undefined {
    return this.index.exports.find((ex) => ex.id === id)
  }

  getCachedNoteBody(id: string): string | undefined {
    return this.bodyCache.get(id)
  }

  getNoteFrontmatter(id: string): ReturnType<typeof parseFrontmatter>['obsidian'] | null {
    const raw = this.rawContentCache.get(id)
    if (!raw) return null
    return parseFrontmatter(raw).obsidian
  }

  /**
   * Vault-wide Obsidian shortest-path lookup for attachments/media:
   * e.g. `3.jpeg` -> `attachments/3.jpeg` (or `folder/3.jpeg`).
   */
  resolveVaultMediaRelPath(rawSrc: string): string | null {
    const clean = String(rawSrc || '').trim().split(/[?#]/)[0].replace(/\\/g, '/').replace(/^\.\//, '')
    if (!clean) return null
    const base = (clean.split('/').pop() || clean).toLowerCase()
    return this.mediaFileByBasename.get(base) ?? null
  }

  async getNoteContent(item: KnowledgeItem): Promise<string> {
    const cached = this.bodyCache.get(item.id)
    if (cached !== undefined) return cached

    const sys = window.DSHApp?.system
    if (sys?.readFile) {
      try {
        const res = await sys.readFile({ path: this.resolvePath(item.notePath), encoding: 'utf8' })
        if (res && typeof res.content === 'string') {
          const parsed = parseFrontmatter(res.content)
          this.rawContentCache.set(item.id, res.content)
          this.bodyCache.set(item.id, parsed.body)
          return parsed.body
        }
      } catch {
        // ignore
      }
    }
    return `${item.summary || ''}\n`
  }

  private async writeRawTextFile(relPath: string, content: string): Promise<string | null> {
    const sys = window.DSHApp?.system
    if (sys?.writeFile && this.fsAvailable) {
      try {
        const res = await sys.writeFile({
          path: this.resolvePath(relPath),
          content,
          encoding: 'utf8',
        })
        return res.path || this.resolvePath(relPath)
      } catch (err) {
        // Do NOT permanently flip `this.fsAvailable = false` on a transient write failure!
        console.error('[suiji:vault] writeFile failed:', relPath, err)
        throw err instanceof Error ? err : new Error(String(err))
      }
    }
    if (!this.fsAvailable) {
      const map = this.loadFallbackNotes()
      map[relPath] = content
      this.saveFallbackNotes(map)
    }
    return null
  }

  async writeBinaryFile(relPath: string, bytes: Uint8Array): Promise<string | null> {
    const sys = window.DSHApp?.system
    if (sys?.writeFile && this.fsAvailable) {
      try {
        const res = await sys.writeFile({
          path: this.resolvePath(relPath),
          content: this.bytesToBase64(bytes),
          encoding: 'base64',
        })
        return res.path || this.resolvePath(relPath)
      } catch (err) {
        console.error('[suiji:vault] writeBinaryFile failed:', relPath, err)
        throw err instanceof Error ? err : new Error(String(err))
      }
    }
    return null
  }

  bytesToBase64(bytes: Uint8Array): string {
    if (window.DSHApp?.bytesToBase64) {
      return window.DSHApp.bytesToBase64(bytes)
    }
    let bin = ''
    const chunk = 0x8000
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode(...bytes.subarray(i, Math.min(i + chunk, bytes.length)))
    }
    return btoa(bin)
  }

  private allocateUniqueRelPath(folder: string, desiredTitle: string, excludeRelPath?: string): string {
    const cleanFolder = folder.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '')
    const baseName = sanitizeNoteFileName(desiredTitle)
    const build = (suffix = '') => (cleanFolder ? `${cleanFolder}/${baseName}${suffix}.md` : `${baseName}${suffix}.md`)

    const existing = new Set(
      this.index.items
        .map((i) => i.notePath.toLowerCase())
        .filter((p) => !excludeRelPath || p !== excludeRelPath.toLowerCase()),
    )

    let candidate = build()
    let counter = 2
    while (existing.has(candidate.toLowerCase())) {
      candidate = build(` ${counter}`)
      counter += 1
    }
    return candidate
  }

  private registerFolderWithAncestors(folderPath: string): void {
    const ancestors = expandFolderAncestors(folderPath)
    if (ancestors.length === 0) return
    let changed = false
    const set = new Set(this.index.folders)
    for (const anc of ancestors) {
      if (!set.has(anc)) {
        set.add(anc)
        changed = true
      }
    }
    if (changed) {
      this.index.folders = Array.from(set).sort((a, b) => a.localeCompare(b, 'zh-CN'))
      this.index.topics = this.index.folders
    }
  }

  async createFolder(folderName: string): Promise<string> {
    const clean = normalizeFolderPath(folderName)
    if (!clean || !isVisibleObsidianRelPath(clean)) {
      throw new Error('请输入有效的文件夹名称（不能以点号开头）。')
    }
    if (window.DSHApp?.system?.mkdir) {
      await window.DSHApp.system.mkdir({ path: this.resolvePath(clean) })
    }
    for (const anc of expandFolderAncestors(clean)) {
      this.extraFolders.add(anc)
    }
    this.registerFolderWithAncestors(clean)
    return clean
  }

  /**
   * Move a note into any target folder (`""` for vault root, or nested `"A/B/C"`).
   */
  async moveNoteToFolder(id: string, targetFolder: string): Promise<KnowledgeItem | null> {
    const item = this.getItemById(id)
    if (!item) return null
    const cleanTarget = normalizeFolderPath(targetFolder)
    if (cleanTarget && !isVisibleObsidianRelPath(cleanTarget)) {
      throw new Error('目标文件夹路径无效。')
    }
    const currentFolder = getParentFolder(item.notePath)
    if (cleanTarget === currentFolder) {
      return item
    }
    if (cleanTarget && window.DSHApp?.system?.mkdir) {
      await window.DSHApp.system.mkdir({ path: this.resolvePath(cleanTarget) }).catch(() => {})
    }
    return await this.updateNote(id, { topic: cleanTarget })
  }

  /**
   * Rename a folder at any nesting depth (e.g. `A/B` with new name `B2` -> `A/B2`,
   * or full relative path). Updates disk directory, caches, and all descendant notes/folders.
   */
  async renameFolder(oldFolderPath: string, nextNameOrPath: string): Promise<string> {
    const oldClean = normalizeFolderPath(oldFolderPath)
    if (!oldClean) throw new Error('不能重命名根目录。')

    const rawNext = normalizeFolderPath(nextNameOrPath)
    if (!rawNext || !isVisibleObsidianRelPath(rawNext)) {
      throw new Error('请输入有效的文件夹名称。')
    }

    const parent = getParentFolder(oldClean)
    const nextClean = rawNext.includes('/') ? rawNext : parent ? `${parent}/${rawNext}` : rawNext
    if (!isVisibleObsidianRelPath(nextClean)) {
      throw new Error('目标文件夹名称无效。')
    }
    if (nextClean === oldClean) return oldClean
    if (nextClean.startsWith(`${oldClean}/`)) {
      throw new Error('不能将文件夹移动到自身子目录中。')
    }

    const prefix = `${oldClean}/`
    if (window.DSHApp?.system?.renameFile) {
      const nextParent = getParentFolder(nextClean)
      if (nextParent && window.DSHApp?.system?.mkdir) {
        await window.DSHApp.system.mkdir({ path: this.resolvePath(nextParent) }).catch(() => {})
      }
      await window.DSHApp.system.renameFile({
        from: this.resolvePath(oldClean),
        to: this.resolvePath(nextClean),
      })
    } else if (!this.fsAvailable) {
      const map = this.loadFallbackNotes()
      const nextMap: Record<string, string> = {}
      for (const [k, v] of Object.entries(map)) {
        if (k.startsWith(prefix)) {
          nextMap[`${nextClean}/${k.slice(prefix.length)}`] = v
        } else {
          nextMap[k] = v
        }
      }
      this.saveFallbackNotes(nextMap)
    }

    const remapPath = (p: string): string => {
      if (p === oldClean) return nextClean
      if (p.startsWith(prefix)) return `${nextClean}/${p.slice(prefix.length)}`
      return p
    }

    const nextExtra = new Set<string>()
    for (const f of this.extraFolders) nextExtra.add(remapPath(f))
    for (const anc of expandFolderAncestors(nextClean)) nextExtra.add(anc)
    this.extraFolders = nextExtra

    const nextFolderSet = new Set<string>()
    for (const f of this.index.folders) {
      for (const anc of expandFolderAncestors(remapPath(f))) nextFolderSet.add(anc)
    }
    for (const anc of expandFolderAncestors(nextClean)) nextFolderSet.add(anc)
    this.index.folders = Array.from(nextFolderSet).sort((a, b) => a.localeCompare(b, 'zh-CN'))
    this.index.topics = this.index.folders

    const nextRaw = new Map<string, string>()
    const nextBody = new Map<string, string>()
    for (const [k, v] of this.rawContentCache.entries()) nextRaw.set(remapPath(k), v)
    for (const [k, v] of this.bodyCache.entries()) nextBody.set(remapPath(k), v)
    this.rawContentCache = nextRaw
    this.bodyCache = nextBody

    this.index.items = this.index.items.map((it) => {
      if (!it.notePath.startsWith(prefix)) return it
      const nextRel = `${nextClean}/${it.notePath.slice(prefix.length)}`
      return {
        ...it,
        id: nextRel,
        notePath: nextRel,
        topic: getParentFolder(nextRel),
        sourceRef: it.sourceRef === it.notePath ? nextRel : it.sourceRef,
      }
    })

    this.notifyStorageSync()
    return nextClean
  }

  /**
   * Delete a folder and all notes/subfolders inside it.
   */
  async deleteFolder(folderPath: string): Promise<void> {
    const clean = normalizeFolderPath(folderPath)
    if (!clean) return
    const prefix = `${clean}/`

    if (window.DSHApp?.system?.deleteFile) {
      await window.DSHApp.system
        .deleteFile({ path: this.resolvePath(clean), recursive: true })
        .catch(() => {})
    } else if (!this.fsAvailable) {
      const map = this.loadFallbackNotes()
      for (const k of Object.keys(map)) {
        if (k.startsWith(prefix)) delete map[k]
      }
      this.saveFallbackNotes(map)
    }

    for (const f of Array.from(this.extraFolders)) {
      if (f === clean || f.startsWith(prefix)) this.extraFolders.delete(f)
    }
    this.index.folders = this.index.folders.filter((f) => f !== clean && !f.startsWith(prefix))
    this.index.topics = this.index.folders

    for (const it of this.index.items) {
      if (it.notePath.startsWith(prefix)) {
        this.rawContentCache.delete(it.id)
        this.bodyCache.delete(it.id)
      }
    }
    this.index.items = this.index.items.filter((it) => !it.notePath.startsWith(prefix))
    this.notifyStorageSync()
  }

  async createNote(opts: {
    title: string
    topic?: string
    tags?: string[]
    aliases?: string[]
    markdown?: string
    sourceType?: KnowledgeItem['sourceType']
    sourceRef?: string
    summary?: string
    attachmentPath?: string
    extraFrontmatter?: Record<string, string | string[]>
  }): Promise<{ item: KnowledgeItem; markdown: string }> {
    const folder = normalizeFolderPath(opts.topic || '')
    const cleanFolder = folder === '全部' || folder === '未分类' ? '' : folder
    if (cleanFolder && window.DSHApp?.system?.mkdir) {
      await window.DSHApp.system.mkdir({ path: this.resolvePath(cleanFolder) }).catch(() => {})
    }
    const relPath = this.allocateUniqueRelPath(cleanFolder, opts.title)
    const today = new Date().toISOString().slice(0, 10)
    const body = opts.markdown ?? ''

    const fullMd = serializeObsidianMarkdown(
      {
        tags: opts.tags && opts.tags.length > 0 ? opts.tags : undefined,
        aliases: opts.aliases,
        created: today,
        updated: today,
        source: opts.sourceRef && opts.sourceRef !== '手动创建' ? opts.sourceRef : undefined,
        summary: opts.summary,
        attachment: opts.attachmentPath,
        extra: opts.extraFrontmatter,
      },
      body,
    )

    await this.writeRawTextFile(relPath, fullMd)
    const item = this.buildItemFromRawMarkdown(relPath, fullMd)
    item.title = opts.title.trim() || item.title
    if (opts.sourceType) item.sourceType = opts.sourceType
    if (opts.summary) item.summary = opts.summary
    if (opts.attachmentPath) item.attachmentPath = opts.attachmentPath

    this.rawContentCache.set(item.id, fullMd)
    this.bodyCache.set(item.id, body)
    this.index.items = [item, ...this.index.items.filter((x) => x.id !== item.id)]
    if (cleanFolder) {
      this.registerFolderWithAncestors(cleanFolder)
    }
    this.notifyStorageSync()
    return { item, markdown: body }
  }

  /**
   * Save an original non-MD source file into `<vaultRoot>/attachments/` without overwriting
   * existing files, returning the vault-relative path (e.g. `attachments/report.pdf`).
   */
  async saveAttachmentBytes(filename: string, bytes: Uint8Array): Promise<string | null> {
    const cleanName = sanitizeAttachmentFileName(filename)
    const relPath = await this.allocateUniqueAttachmentRelPath(cleanName)
    if (window.DSHApp?.system?.mkdir) {
      await window.DSHApp.system.mkdir({ path: this.resolvePath('attachments') }).catch(() => {})
    }
    const saved = await this.writeBinaryFile(relPath, bytes)
    if (saved) {
      const base = (relPath.split('/').pop() || '').toLowerCase()
      if (base) this.mediaFileByBasename.set(base, relPath)
      return relPath
    }
    return null
  }

  /**
   * Save a base64-encoded original file into `<vaultRoot>/attachments/`.
   */
  async saveAttachmentBase64(filename: string, base64: string): Promise<string | null> {
    const sys = window.DSHApp?.system
    if (!sys?.writeFile || !this.fsAvailable) return null
    const cleanName = sanitizeAttachmentFileName(filename)
    const relPath = await this.allocateUniqueAttachmentRelPath(cleanName)
    if (sys.mkdir) {
      await sys.mkdir({ path: this.resolvePath('attachments') }).catch(() => {})
    }
    await sys.writeFile({
      path: this.resolvePath(relPath),
      content: base64,
      encoding: 'base64',
    })
    const base = (relPath.split('/').pop() || '').toLowerCase()
    if (base) this.mediaFileByBasename.set(base, relPath)
    return relPath
  }

  /**
   * Copy a local file from disk into `<vaultRoot>/attachments/` so non-MD originals stay
   * self-contained inside the Obsidian workspace.
   */
  async copyLocalFileToAttachments(sourceAbsPath: string, filename?: string): Promise<string | null> {
    const sys = window.DSHApp?.system
    if (!sys?.readFile || !sys?.writeFile || !this.fsAvailable) return null
    const baseName = filename || sourceAbsPath.replace(/\/+$/, '').split('/').pop() || 'attachment'
    const res = await sys.readFile({ path: sourceAbsPath, encoding: 'base64' })
    if (!res?.content) return null
    return await this.saveAttachmentBase64(baseName, res.content)
  }

  private async allocateUniqueAttachmentRelPath(cleanFileName: string): Promise<string> {
    const dotIdx = cleanFileName.lastIndexOf('.')
    const base = dotIdx > 0 ? cleanFileName.slice(0, dotIdx) : cleanFileName
    const ext = dotIdx > 0 ? cleanFileName.slice(dotIdx) : ''
    const existing = new Set<string>()
    const sys = window.DSHApp?.system
    if (sys?.listDir && this.fsAvailable) {
      try {
        const listed = await sys.listDir({
          path: this.resolvePath('attachments'),
          recursive: false,
          includeHidden: false,
        })
        for (const e of listed?.entries || []) {
          if (!e.isDirectory && e.name) existing.add(e.name.toLowerCase())
        }
      } catch {
        // attachments dir may not exist yet
      }
    }
    let candidate = `${base}${ext}`
    let counter = 2
    while (existing.has(candidate.toLowerCase()) && counter < 1000) {
      candidate = `${base} ${counter}${ext}`
      counter += 1
    }
    return `attachments/${candidate}`
  }

  /**
   * Used by IngestPipeline to create/update an in-flight or completed native Obsidian `.md` file.
   */
  async upsertItem(item: KnowledgeItem, bodyMarkdown?: string): Promise<KnowledgeItem> {
    const prev = this.getItemById(item.id)
    let relPath = item.notePath
    if (!relPath || !relPath.endsWith('.md') || relPath.startsWith('vault/notes/')) {
      const folder = item.topic && item.topic !== '未分类' && item.topic !== '全部' ? item.topic : ''
      relPath = this.allocateUniqueRelPath(folder, item.title, prev?.notePath)
    }

    const oldPath = prev?.notePath
    const body = bodyMarkdown !== undefined ? bodyMarkdown : this.bodyCache.get(item.id) || ''
    const existingRaw = this.rawContentCache.get(item.id) || ''
    const existingFm = parseFrontmatter(existingRaw).obsidian

    const fullMd = serializeObsidianMarkdown(
      {
        tags: item.tags,
        aliases: item.aliases || existingFm.aliases,
        created: (item.createdAt || new Date().toISOString()).slice(0, 10),
        updated: new Date().toISOString().slice(0, 10),
        source: item.sourceRef && item.sourceRef !== relPath ? item.sourceRef : existingFm.source,
        extra: existingFm.extra,
      },
      body,
    )

    // If title/folder settled after ingest finished, rename the file cleanly on disk!
    if (oldPath && oldPath !== relPath) {
      if (window.DSHApp?.system?.renameFile) {
        await window.DSHApp.system
          .renameFile({ from: this.resolvePath(oldPath), to: this.resolvePath(relPath) })
          .catch(() => {})
      } else if (!this.fsAvailable) {
        const map = this.loadFallbackNotes()
        delete map[oldPath]
        this.saveFallbackNotes(map)
      }
      this.rawContentCache.delete(oldPath)
      this.bodyCache.delete(oldPath)
    }

    await this.writeRawTextFile(relPath, fullMd)
    const updatedItem: KnowledgeItem = {
      ...item,
      id: relPath,
      notePath: relPath,
      topic: getParentFolder(relPath),
      wordCount: countWords(body),
      excerpt: extractExcerpt(body),
      updatedAt: new Date().toISOString(),
    }

    this.rawContentCache.set(updatedItem.id, fullMd)
    this.bodyCache.set(updatedItem.id, body)
    this.index.items = [
      updatedItem,
      ...this.index.items.filter((x) => x.id !== item.id && x.id !== updatedItem.id && x.notePath !== oldPath),
    ]
    if (updatedItem.topic) {
      this.registerFolderWithAncestors(updatedItem.topic)
    }
    this.notifyStorageSync()
    return updatedItem
  }

  async updateNote(
    id: string,
    patch: { title?: string; topic?: string; tags?: string[]; aliases?: string[]; markdown?: string },
  ): Promise<KnowledgeItem | null> {
    const item = this.getItemById(id)
    if (!item) return null

    const nextTitle = patch.title !== undefined ? patch.title.trim() || item.title : item.title
    const nextFolder = patch.topic !== undefined ? normalizeFolderPath(patch.topic) : item.topic
    const nextTags = patch.tags !== undefined ? patch.tags : item.tags
    const nextAliases = patch.aliases !== undefined ? patch.aliases : item.aliases
    const nextBody = patch.markdown !== undefined ? patch.markdown : await this.getNoteContent(item)

    const needsRename =
      sanitizeNoteFileName(nextTitle) !== getBaseNameNoExt(item.notePath) ||
      nextFolder !== getParentFolder(item.notePath)

    const targetRelPath = needsRename
      ? this.allocateUniqueRelPath(nextFolder, nextTitle, item.notePath)
      : item.notePath

    const existingFm = parseFrontmatter(this.rawContentCache.get(id) || '').obsidian
    const fullMd = serializeObsidianMarkdown(
      {
        tags: nextTags,
        aliases: nextAliases,
        created: (item.createdAt || new Date().toISOString()).slice(0, 10),
        updated: new Date().toISOString().slice(0, 10),
        source: existingFm.source,
        summary: existingFm.summary,
        attachment: existingFm.attachment,
        extra: existingFm.extra,
      },
      nextBody,
    )

    if (needsRename && targetRelPath !== item.notePath) {
      if (nextFolder && window.DSHApp?.system?.mkdir) {
        await window.DSHApp.system.mkdir({ path: this.resolvePath(nextFolder) }).catch(() => {})
      }
      if (window.DSHApp?.system?.renameFile) {
        await window.DSHApp.system
          .renameFile({ from: this.resolvePath(item.notePath), to: this.resolvePath(targetRelPath) })
          .catch(() => {})
      } else if (!this.fsAvailable) {
        const map = this.loadFallbackNotes()
        delete map[item.notePath]
        this.saveFallbackNotes(map)
      }
      this.rawContentCache.delete(item.id)
      this.bodyCache.delete(item.id)
    }

    await this.writeRawTextFile(targetRelPath, fullMd)

    const updated = this.buildItemFromRawMarkdown(targetRelPath, fullMd)
    updated.status = item.status
    updated.sourceType = item.sourceType
    if (existingFm.source) updated.sourceRef = existingFm.source

    this.rawContentCache.set(updated.id, fullMd)
    this.bodyCache.set(updated.id, nextBody)
    this.index.items = this.index.items
      .filter((x) => x.id !== id && x.id !== updated.id)
      .concat(updated)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

    if (updated.topic) {
      this.registerFolderWithAncestors(updated.topic)
    }
    this.notifyStorageSync()
    return updated
  }

  async deleteItem(id: string): Promise<void> {
    const item = this.getItemById(id)
    if (!item) return
    if (window.DSHApp?.system?.deleteFile) {
      await window.DSHApp.system.deleteFile({ path: this.resolvePath(item.notePath) }).catch(() => {})
    } else if (!this.fsAvailable) {
      const map = this.loadFallbackNotes()
      delete map[item.notePath]
      this.saveFallbackNotes(map)
    }
    this.rawContentCache.delete(id)
    this.bodyCache.delete(id)
    this.index.items = this.index.items.filter((x) => x.id !== id)
    this.notifyStorageSync()
  }

  async saveExport(record: ExportRecord, binaryBytes?: Uint8Array, textContent?: string): Promise<ExportRecord> {
    if (binaryBytes) {
      const fileName = `${slugifyFilename(record.title, record.format)}-${Date.now().toString(36)}.${record.format}`
      const savedPath = await this.writeBinaryFile(`Exports/${fileName}`, binaryBytes)
      if (savedPath) record.filePath = savedPath
    } else if (textContent !== undefined) {
      const fileName = `${slugifyFilename(record.title, 'report')}-${Date.now().toString(36)}.md`
      const savedPath = await this.writeRawTextFile(`Exports/${fileName}`, textContent)
      if (savedPath) record.filePath = savedPath
    }

    const idx = this.index.exports.findIndex((x) => x.id === record.id)
    if (idx >= 0) {
      this.index.exports[idx] = record
    } else {
      this.index.exports.unshift(record)
    }
    this.saveExportRecords(this.index.exports)
    return record
  }

  async deleteExport(id: string): Promise<void> {
    this.index.exports = this.index.exports.filter((x) => x.id !== id)
    this.saveExportRecords(this.index.exports)
  }

  /**
   * Stage an unknown/complex dropped file into `<vaultRoot>/_inbox/<id>-<filename>`
   * so the hidden DSH Agent session can inspect it cleanly with python/bash/etc.
   */
  async saveInboxBinary(id: string, filename: string, bytes: Uint8Array): Promise<string | null> {
    const safeName = filename.replace(/[\\/:*?"<>|]/g, '_')
    return await this.writeBinaryFile(`_inbox/${id}-${safeName}`, bytes)
  }

  private notifyStorageSync(): void {
    broadcastVaultSync()
  }

  searchItems(query: string, opts?: { topic?: string; tag?: string }): KnowledgeItem[] {
    const q = query.trim().toLowerCase()
    const topic = opts?.topic
    const tag = opts?.tag
    return this.index.items.filter((item) => {
      if (topic && topic !== '全部' && item.topic !== topic) return false
      if (tag) {
        const inline = extractInlineTags(this.bodyCache.get(item.id) || '')
        const allTags = new Set([...(item.tags || []), ...inline])
        if (!allTags.has(tag)) return false
      }
      if (!q) return true
      const hay = [
        item.title,
        (item.aliases || []).join(' '),
        item.summary,
        item.topic,
        item.tags.join(' '),
        item.excerpt,
        item.notePath,
        this.bodyCache.get(item.id) || '',
      ]
        .join('\n')
        .toLowerCase()
      return hay.includes(q)
    })
  }

  async retrieveRelevantNotes(
    query: string,
    opts?: { topic?: string; focusItemId?: string; maxItems?: number; maxChars?: number; minScore?: number },
  ): Promise<Array<{ item: KnowledgeItem; content: string; score: number }>> {
    const maxItems = opts?.maxItems ?? 6
    const maxChars = opts?.maxChars ?? 24000
    const minScore = opts?.minScore ?? 1
    const candidates = this.index.items.filter((item) => {
      if (item.status !== 'ready') return false
      if (opts?.focusItemId) return item.id === opts.focusItemId
      if (opts?.topic && opts.topic !== '全部') return item.topic === opts.topic
      return true
    })
    if (candidates.length === 0) return []

    // Extract ASCII words + CJK segments & 2-char bigrams so Chinese queries without spaces match reliably
    const tokenSet = new Set<string>()
    const rawParts = query
      .toLowerCase()
      .split(/[\s,，。！？?!、;；:：()（）《》【】""''「」]+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2)
    for (const part of rawParts) {
      tokenSet.add(part)
      const cjkRuns = part.match(/[\u4e00-\u9fff]{2,}/g) || []
      for (const run of cjkRuns) {
        if (run.length <= 4) {
          tokenSet.add(run)
        } else {
          for (let i = 0; i <= run.length - 2 && tokenSet.size < 28; i += 2) {
            tokenSet.add(run.slice(i, i + 2))
          }
          if (run.length >= 3 && tokenSet.size < 28) {
            tokenSet.add(run.slice(run.length - 2))
          }
        }
      }
      const asciiRuns = part.match(/[a-z0-9_-]{2,}/g) || []
      for (const w of asciiRuns) tokenSet.add(w)
    }
    const tokens = Array.from(tokenSet).slice(0, 28)

    // Stage 1: Fast in-memory metadata pre-scoring (0 disk I/O)
    const preScored = candidates.map((item) => {
      let metaScore = 1
      const titleL = item.title.toLowerCase()
      const tagsL = item.tags.join(' ').toLowerCase()
      const topicL = item.topic.toLowerCase()
      const summaryL = (item.summary || '').toLowerCase()
      const excerptL = (item.excerpt || '').toLowerCase()
      for (const tok of tokens) {
        if (titleL.includes(tok)) metaScore += 6
        if (tagsL.includes(tok)) metaScore += 4
        if (topicL.includes(tok)) metaScore += 3
        if (summaryL.includes(tok) || excerptL.includes(tok)) metaScore += 2
      }
      return { item, metaScore }
    })
    preScored.sort((a, b) => b.metaScore - a.metaScore || b.item.updatedAt.localeCompare(a.item.updatedAt))

    // Stage 2: Read full disk content in parallel ONLY for the top candidates (avoid O(N) sequential disk reads)
    const topCandidates = preScored.slice(0, Math.max(maxItems * 2, 10))
    const scored = await Promise.all(
      topCandidates.map(async ({ item, metaScore }) => {
        const content = await this.getNoteContent(item)
        let score = metaScore
        const bodyL = content.toLowerCase()
        for (const tok of tokens) {
          if (bodyL.includes(tok)) score += 2
        }
        return { item, content, score }
      }),
    )

    scored.sort((a, b) => b.score - a.score || b.item.updatedAt.localeCompare(a.item.updatedAt))

    const picked: Array<{ item: KnowledgeItem; content: string; score: number }> = []
    let usedChars = 0
    for (const entry of scored) {
      if (picked.length >= maxItems) break
      if (entry.score < minScore) continue
      const remaining = maxChars - usedChars
      if (remaining < 400) break
      const trimmed =
        entry.content.length > remaining
          ? entry.content.slice(0, remaining) + '\n…（完整内容位于本地 Obsidian 工作区）'
          : entry.content
      picked.push({ item: entry.item, content: trimmed, score: entry.score })
      usedChars += trimmed.length
    }
    return picked
  }

  get isDiskBacked(): boolean {
    return this.fsAvailable
  }
}
