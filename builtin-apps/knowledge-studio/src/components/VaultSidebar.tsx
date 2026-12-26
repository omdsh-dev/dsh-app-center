/**
 * Native Obsidian-style Left Sidebar (`VaultSidebar.tsx`):
 *   1. Prominent Obsidian Workspace Card: shows active vault name + concise path/status,
 *      dropdown to switch recent Obsidian vaults, plus an unmistakable 1-click
 *      「打开 Obsidian 仓库」 CTA when using the built-in default workspace.
 *   2. Top primary `主页` nav item (Home Hub: unified input + full knowledge graph)
 *   3. Quiet search input
 *   4. True Recursive Multi-Level Obsidian Folder Tree (`FolderTreeNode`, arbitrary depth `A/B/C/...`):
 *      per-folder expand/collapse chevron, recursive item counts, hover actions
 *      (`+ 新建笔记`, `+ 新建子文件夹`, inline rename, delete), AND drag-and-drop notes onto
 *      any folder (or root) to move them while keeping drag-to-right-AI working!
 *   5. Collapsible Bottom-Left Link Map (`MiniLinkGraph`: Local Graph on note / Global on home)
 *   6. Minimal footer (`+ 新建笔记`, `+ 文件夹`)
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDownIcon, ChevronRightIcon, PlusIcon, TrashIcon } from '@deepseek-ai/dsh-app-ui'
import type {
  ActiveCenterView,
  BacklinkIndex,
  ExportRecord,
  FolderTreeNode,
  KnowledgeItem,
  VaultDescriptor,
} from '../types'
import { buildFolderTree } from '../vault'
import { MiniLinkGraph } from './MiniLinkGraph'

export const SUIJI_DRAG_MIME = 'application/x-suiji-item'

export interface SuijiDragPayload {
  kind: 'note' | 'export'
  id: string
  title: string
}

export interface VaultSidebarProps {
  activeVault: VaultDescriptor
  recentVaults: VaultDescriptor[]
  activeView: ActiveCenterView
  items: KnowledgeItem[]
  allItems: KnowledgeItem[]
  folders: string[]
  backlinks: BacklinkIndex
  exportsList: ExportRecord[]
  activeNoteId: string | null
  activeExportId: string | null
  searchQuery: string
  onSearchChange: (q: string) => void
  onSelectHome: () => void
  onOpenFullGraph: () => void
  onSelectNote: (id: string) => void
  onSelectExport: (id: string) => void
  onDeleteNote: (id: string) => void
  onRenameNote: (id: string, newTitle: string) => void
  onMoveNote: (id: string, targetFolder: string) => void
  onDeleteExport: (id: string) => void
  onCreateNote: (folder?: string) => void
  onCreateFolder: (folderPath: string) => void
  onRenameFolder: (oldFolderPath: string, nextName: string) => void
  onDeleteFolder: (folderPath: string) => void
  onOpenObsidianFolder: () => void
  onSwitchVault: (path: string) => void
  onSwitchDefaultVault: () => void
  onToggleCapsule: () => void
  onCollapseLeft?: () => void
}

function formatCompactVaultPath(path: string, isDefault?: boolean): string {
  if (isDefault) return '本地 Obsidian Markdown 兼容'
  const clean = String(path || '').replace(/^\/Users\/[^/]+/, '~')
  if (clean.length <= 28) return clean
  const parts = clean.split('/').filter(Boolean)
  if (parts.length >= 2) {
    return `…/${parts[parts.length - 2]}/${parts[parts.length - 1]}`
  }
  return '…' + clean.slice(-26)
}

export function VaultSidebar({
  activeVault,
  recentVaults,
  activeView,
  items,
  allItems,
  folders,
  backlinks,
  exportsList,
  activeNoteId,
  activeExportId,
  searchQuery,
  onSearchChange,
  onSelectHome,
  onOpenFullGraph,
  onSelectNote,
  onSelectExport,
  onDeleteNote,
  onRenameNote,
  onMoveNote,
  onDeleteExport,
  onCreateNote,
  onCreateFolder,
  onRenameFolder,
  onDeleteFolder,
  onOpenObsidianFolder,
  onSwitchVault,
  onSwitchDefaultVault,
  onToggleCapsule,
  onCollapseLeft,
}: VaultSidebarProps) {
  const [vaultMenuOpen, setVaultMenuOpen] = useState(false)
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({})
  // `creatingFolderParent`: null = not creating, '' = root folder, 'A/B' = child under 'A/B'
  const [creatingFolderParent, setCreatingFolderParent] = useState<string | null>(null)
  const [newFolderName, setNewFolderName] = useState('')
  const [renamingNoteId, setRenamingNoteId] = useState<string | null>(null)
  const [renameNoteDraft, setRenameNoteDraft] = useState('')
  const [renamingFolderPath, setRenamingFolderPath] = useState<string | null>(null)
  const [renameFolderDraft, setRenameFolderDraft] = useState('')
  // Drag-and-drop move target (`null` = none, `''` = root, `'A/B'` = folder path)
  const [dropTargetFolder, setDropTargetFolder] = useState<string | null>(null)
  const draggingNoteIdRef = useRef<string | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!vaultMenuOpen) return
    const onDocDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setVaultMenuOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVaultMenuOpen(false)
    }
    document.addEventListener('mousedown', onDocDown)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onDocDown)
      document.removeEventListener('keydown', onEsc)
    }
  }, [vaultMenuOpen])

  const toggleFolder = (key: string) => {
    setCollapsedFolders((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const { rootItems, tree } = useMemo(
    () => buildFolderTree(folders, items, searchQuery),
    [folders, items, searchQuery],
  )

  const handleDragStart = (e: React.DragEvent, payload: SuijiDragPayload) => {
    e.dataTransfer.setData(SUIJI_DRAG_MIME, JSON.stringify(payload))
    e.dataTransfer.setData('text/plain', `[[${payload.title}]]`)
    e.dataTransfer.effectAllowed = 'copyMove'
    draggingNoteIdRef.current = payload.kind === 'note' ? payload.id : null
  }

  const handleDragEnd = () => {
    draggingNoteIdRef.current = null
    setDropTargetFolder(null)
  }

  const isInternalNoteDrag = (e: React.DragEvent): boolean => {
    const types = Array.from(e.dataTransfer?.types || [])
    return types.includes(SUIJI_DRAG_MIME) && draggingNoteIdRef.current !== null
  }

  const readDroppedNoteId = (e: React.DragEvent): string | null => {
    const raw = e.dataTransfer.getData(SUIJI_DRAG_MIME)
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as SuijiDragPayload
        if (parsed.kind === 'note' && parsed.id) return parsed.id
      } catch {
        // ignore
      }
    }
    return draggingNoteIdRef.current
  }

  const handleFolderDragOver = (e: React.DragEvent, targetFolder: string) => {
    if (!isInternalNoteDrag(e)) return
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'move'
    if (dropTargetFolder !== targetFolder) {
      setDropTargetFolder(targetFolder)
    }
  }

  const handleFolderDrop = (e: React.DragEvent, targetFolder: string) => {
    if (!isInternalNoteDrag(e)) return
    e.preventDefault()
    e.stopPropagation()
    const noteId = readDroppedNoteId(e)
    setDropTargetFolder(null)
    draggingNoteIdRef.current = null
    if (!noteId) return
    onMoveNote(noteId, targetFolder)
    if (targetFolder) {
      setCollapsedFolders((prev) => ({ ...prev, [targetFolder]: false }))
    }
  }

  const commitRenameNote = (id: string) => {
    const val = renameNoteDraft.trim()
    setRenamingNoteId(null)
    if (val) onRenameNote(id, val)
  }

  const commitRenameFolder = (oldPath: string) => {
    const val = renameFolderDraft.trim()
    setRenamingFolderPath(null)
    if (val) onRenameFolder(oldPath, val)
  }

  const startCreateSubfolder = (parentPath: string) => {
    if (parentPath) {
      setCollapsedFolders((prev) => ({ ...prev, [parentPath]: false }))
    }
    setCreatingFolderParent(parentPath)
    setNewFolderName('')
  }

  const commitNewFolder = () => {
    const val = newFolderName.trim()
    const parent = creatingFolderParent
    setCreatingFolderParent(null)
    setNewFolderName('')
    if (!val || parent === null) return
    const fullPath = parent ? `${parent}/${val}` : val
    onCreateFolder(fullPath)
  }

  const renderNewFolderInput = (depth: number, placeholder: string) => (
    <div className="sj-new-folder-box" style={{ paddingLeft: `${Math.min(depth * 12 + 6, 56)}px` }}>
      <input
        type="text"
        className="sj-tree-rename-input"
        value={newFolderName}
        autoFocus
        placeholder={placeholder}
        onChange={(e) => setNewFolderName(e.target.value)}
        onBlur={commitNewFolder}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            commitNewFolder()
          } else if (e.key === 'Escape') {
            setCreatingFolderParent(null)
            setNewFolderName('')
          }
        }}
      />
    </div>
  )

  const renderNoteRow = (it: KnowledgeItem, depth: number) => {
    const selected = activeView === 'note' && activeNoteId === it.id
    const padLeft = Math.min(depth * 12 + 8, 60)
    if (renamingNoteId === it.id) {
      return (
        <div key={it.id} className="sj-tree-rename-row" style={{ paddingLeft: `${padLeft}px` }}>
          <input
            type="text"
            className="sj-tree-rename-input"
            value={renameNoteDraft}
            autoFocus
            onChange={(e) => setRenameNoteDraft(e.target.value)}
            onBlur={() => commitRenameNote(it.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                commitRenameNote(it.id)
              } else if (e.key === 'Escape') {
                setRenamingNoteId(null)
              }
            }}
          />
        </div>
      )
    }

    return (
      <div
        key={it.id}
        draggable
        onDragStart={(e) => handleDragStart(e, { kind: 'note', id: it.id, title: it.title })}
        onDragEnd={handleDragEnd}
        className={`sj-tree-row ${selected ? 'is-selected' : ''}`}
      >
        <button
          type="button"
          className="sj-tree-row-main"
          style={{ paddingLeft: `${padLeft}px` }}
          onClick={() => onSelectNote(it.id)}
          title={`${it.notePath}（拖入文件夹移动，或拖至右侧 AI 作为上下文）`}
        >
          <span className="sj-tree-title">{it.title}</span>
          {it.status === 'processing' && <span className="sj-dot is-processing" title="转写中" />}
          {it.status === 'error' && <span className="sj-dot is-error" title="转写失败" />}
        </button>
        <div className="sj-tree-row-hover-actions">
          <button
            type="button"
            className="sj-row-act-btn"
            title="重命名"
            aria-label="重命名笔记"
            onClick={(e) => {
              e.stopPropagation()
              setRenamingNoteId(it.id)
              setRenameNoteDraft(it.title)
            }}
          >
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11.5 2.5l2 2L5.2 12.8l-2.7.7.7-2.7L11.5 2.5z" />
            </svg>
          </button>
          <button
            type="button"
            className="sj-row-act-btn is-danger"
            title="删除笔记"
            aria-label="删除笔记"
            onClick={(e) => {
              e.stopPropagation()
              onDeleteNote(it.id)
            }}
          >
            <TrashIcon size={11} />
          </button>
        </div>
      </div>
    )
  }

  const renderFolderNode = (node: FolderTreeNode): React.ReactNode => {
    const isSearching = Boolean(searchQuery.trim())
    const isCollapsed = !isSearching && Boolean(collapsedFolders[node.path])
    const isDropTarget = dropTargetFolder === node.path
    const padLeft = Math.min(node.depth * 12 + 6, 54)

    return (
      <div
        key={node.path}
        className={`sj-folder-group ${isDropTarget ? 'is-drop-target' : ''}`}
        onDragOver={(e) => handleFolderDragOver(e, node.path)}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null) && dropTargetFolder === node.path) {
            setDropTargetFolder(null)
          }
        }}
        onDrop={(e) => handleFolderDrop(e, node.path)}
      >
        {renamingFolderPath === node.path ? (
          <div className="sj-tree-rename-row" style={{ paddingLeft: `${padLeft}px` }}>
            <input
              type="text"
              className="sj-tree-rename-input"
              value={renameFolderDraft}
              autoFocus
              onChange={(e) => setRenameFolderDraft(e.target.value)}
              onBlur={() => commitRenameFolder(node.path)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  commitRenameFolder(node.path)
                } else if (e.key === 'Escape') {
                  setRenamingFolderPath(null)
                }
              }}
            />
          </div>
        ) : (
          <div className={`sj-folder-head-wrap ${isDropTarget ? 'is-drop-target' : ''}`}>
            <button
              type="button"
              className="sj-folder-head"
              style={{ paddingLeft: `${padLeft}px` }}
              aria-expanded={!isCollapsed}
              onClick={() => toggleFolder(node.path)}
              title={`${node.path}（可拖入笔记移动至此目录）`}
            >
              <span className={`sj-folder-caret ${!isCollapsed ? 'is-open' : ''}`} aria-hidden="true">
                <ChevronRightIcon size={11} />
              </span>
              <span className="sj-folder-icon" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.2 4.3a1.1 1.1 0 0 1 1.1-1.1h3l1.3 1.5h5.1a1.1 1.1 0 0 1 1.1 1.1v6a1.1 1.1 0 0 1-1.1 1.1H3.3a1.1 1.1 0 0 1-1.1-1.1V4.3z" />
                </svg>
              </span>
              <span className="sj-folder-name">{node.name}</span>
              <span className="sj-folder-count dui-num">{node.totalCount}</span>
            </button>
            <div className="sj-folder-hover-actions">
              <button
                type="button"
                className="sj-folder-act-btn"
                title={`在「${node.name}」中新建笔记`}
                aria-label={`在 ${node.name} 中新建笔记`}
                onClick={(e) => {
                  e.stopPropagation()
                  setCollapsedFolders((prev) => ({ ...prev, [node.path]: false }))
                  onCreateNote(node.path)
                }}
              >
                <PlusIcon size={11} />
              </button>
              <button
                type="button"
                className="sj-folder-act-btn"
                title={`在「${node.name}」中新建子文件夹`}
                aria-label={`在 ${node.name} 中新建子文件夹`}
                onClick={(e) => {
                  e.stopPropagation()
                  startCreateSubfolder(node.path)
                }}
              >
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.2 4.3a1.1 1.1 0 0 1 1.1-1.1h3l1.3 1.5h5.1a1.1 1.1 0 0 1 1.1 1.1v6a1.1 1.1 0 0 1-1.1 1.1H3.3a1.1 1.1 0 0 1-1.1-1.1V4.3z" />
                  <path d="M8 7v3.4M6.3 8.7h3.4" />
                </svg>
              </button>
              <button
                type="button"
                className="sj-folder-act-btn"
                title="重命名文件夹"
                aria-label={`重命名文件夹 ${node.name}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setRenamingFolderPath(node.path)
                  setRenameFolderDraft(node.name)
                }}
              >
                <svg width="10.5" height="10.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11.5 2.5l2 2L5.2 12.8l-2.7.7.7-2.7L11.5 2.5z" />
                </svg>
              </button>
              <button
                type="button"
                className="sj-folder-act-btn is-danger"
                title="删除文件夹"
                aria-label={`删除文件夹 ${node.name}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteFolder(node.path)
                }}
              >
                <TrashIcon size={10.5} />
              </button>
            </div>
          </div>
        )}

        {!isCollapsed && (
          <div className="sj-folder-children">
            {creatingFolderParent === node.path &&
              renderNewFolderInput(node.depth + 1, `在 ${node.name} 下新建子文件夹…`)}

            {node.children.map((child) => renderFolderNode(child))}
            {node.items.map((it) => renderNoteRow(it, node.depth + 1))}

            {node.children.length === 0 && node.items.length === 0 && creatingFolderParent !== node.path && (
              <div className="sj-folder-empty" style={{ paddingLeft: `${Math.min((node.depth + 1) * 12 + 8, 60)}px` }}>
                空文件夹
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="sj-left-rail-inner">
      {/* 1. Prominent Obsidian Workspace Card & Guidance */}
      <div className="sj-vault-head" ref={menuRef}>
        <div className="sj-vault-card">
          <button
            type="button"
            className="sj-vault-switcher"
            aria-expanded={vaultMenuOpen}
            onClick={() => setVaultMenuOpen((v) => !v)}
            title={activeVault.path}
          >
            <span className="sj-vault-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.2 4.2a1.2 1.2 0 0 1 1.2-1.2h3.1l1.4 1.6h4.7a1.2 1.2 0 0 1 1.2 1.2v6a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2V4.2z" />
              </svg>
            </span>
            <span className="sj-vault-meta">
              <span className="sj-vault-name">{activeVault.name}</span>
              <span className="sj-vault-path" title={activeVault.path}>
                {formatCompactVaultPath(activeVault.path, activeVault.isDefault)}
              </span>
            </span>
            <ChevronDownIcon size={12} className="sj-vault-caret" />
          </button>

          {activeVault.isDefault && (
            <button
              type="button"
              className="sj-obsidian-cta"
              onClick={onOpenObsidianFolder}
              title="直接打开你已有的本地 Obsidian 仓库，零迁移、自动保护 .obsidian/"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.2 4.2a1.2 1.2 0 0 1 1.2-1.2h3.1l1.4 1.6h4.7a1.2 1.2 0 0 1 1.2 1.2v1.2" />
                <path d="M2.2 6.8h11.6l-1.2 5.4a1 1 0 0 1-1 .8H4.4a1 1 0 0 1-1-.8L2.2 6.8z" />
              </svg>
              <span>打开 Obsidian 仓库</span>
            </button>
          )}
        </div>

        {vaultMenuOpen && (
          <div className="sj-vault-popover" role="menu">
            <button
              type="button"
              className="sj-vault-menu-item"
              onClick={() => {
                setVaultMenuOpen(false)
                onOpenObsidianFolder()
              }}
            >
              <span>打开 Obsidian 仓库…</span>
            </button>

            <button
              type="button"
              className={`sj-vault-menu-item ${activeVault.isDefault ? 'is-active' : ''}`}
              onClick={() => {
                setVaultMenuOpen(false)
                onSwitchDefaultVault()
              }}
            >
              <span>随记默认工作区</span>
              {activeVault.isDefault && <span className="sj-menu-check">✓</span>}
            </button>

            {recentVaults.length > 0 && (
              <>
                <div className="sj-vault-menu-sep" />
                <div className="sj-vault-menu-label">最近打开的 Obsidian 仓库</div>
                {recentVaults.map((rv) => {
                  const isCur = !activeVault.isDefault && rv.path === activeVault.path
                  return (
                    <button
                      key={rv.path}
                      type="button"
                      className={`sj-vault-menu-item ${isCur ? 'is-active' : ''}`}
                      title={rv.path}
                      onClick={() => {
                        setVaultMenuOpen(false)
                        onSwitchVault(rv.path)
                      }}
                    >
                      <span className="sj-menu-ellipsis">{rv.name}</span>
                      {isCur && <span className="sj-menu-check">✓</span>}
                    </button>
                  )
                })}
              </>
            )}

            <div className="sj-vault-menu-sep" />
            <button
              type="button"
              className="sj-vault-menu-item"
              onClick={() => {
                setVaultMenuOpen(false)
                onToggleCapsule()
              }}
            >
              <span>呼出随记悬浮胶囊</span>
              <kbd className="sj-kbd">⌥Space</kbd>
            </button>
          </div>
        )}
      </div>

      {/* 2. Top Primary Home Nav Item + Embedded Sidebar Collapse Toggle */}
      <div className="sj-nav-primary">
        <button
          type="button"
          className={`sj-home-nav-btn ${activeView === 'home' ? 'is-selected' : ''}`}
          onClick={onSelectHome}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 7.4L8 2.8l5.5 4.6" />
            <path d="M4.2 6.4v6.4a.7.7 0 0 0 .7.7h6.2a.7.7 0 0 0 .7-.7V6.4" />
          </svg>
          <span>主页</span>
        </button>
        {onCollapseLeft && (
          <button
            type="button"
            className="sj-icon-btn sj-pane-toggle-embedded"
            onClick={onCollapseLeft}
            title="收起目录栏"
            aria-label="收起目录栏"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="2.5" width="12" height="11" rx="2" />
              <path d="M6 2.5v11" />
            </svg>
          </button>
        )}
      </div>

      {/* 3. Quiet Search Input */}
      <div className="sj-search-wrap">
        <div className="sj-search-shell">
          <svg
            className="sj-search-icon"
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="7.2" cy="7.2" r="4.6" />
            <path d="M10.7 10.7L14 14" />
          </svg>
          <input
            type="text"
            className="sj-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索笔记…"
            aria-label="搜索笔记"
          />
          {searchQuery && (
            <button
              type="button"
              className="sj-clear-mini"
              onClick={() => onSearchChange('')}
              aria-label="清空搜索"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* 4. True Recursive Multi-Level Folder / Note Tree (Drop on root space -> move to root) */}
      <div
        className={`sj-tree-scroll ${dropTargetFolder === '' ? 'is-root-drop-target' : ''}`}
        onDragOver={(e) => handleFolderDragOver(e, '')}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null) && dropTargetFolder === '') {
            setDropTargetFolder(null)
          }
        }}
        onDrop={(e) => handleFolderDrop(e, '')}
      >
        {creatingFolderParent === '' && renderNewFolderInput(0, '输入文件夹名（支持 A/B/C）…')}

        {rootItems.length === 0 && tree.length === 0 ? (
          <div className="sj-tree-empty">{searchQuery ? '没有匹配的笔记' : '暂无笔记，在主页输入或新建开始'}</div>
        ) : (
          <>
            {rootItems.length > 0 && (
              <div className="sj-root-items">{rootItems.map((it) => renderNoteRow(it, 0))}</div>
            )}

            {tree.map((node) => renderFolderNode(node))}
          </>
        )}

        {exportsList.length > 0 && (
          <div className="sj-folder-group sj-folder-exports">
            <div className="sj-folder-head-wrap">
              <button
                type="button"
                className="sj-folder-head"
                aria-expanded={!collapsedFolders.__exports}
                onClick={() => toggleFolder('__exports')}
              >
                <span
                  className={`sj-folder-caret ${!collapsedFolders.__exports ? 'is-open' : ''}`}
                  aria-hidden="true"
                >
                  <ChevronRightIcon size={11} />
                </span>
                <span className="sj-folder-name">导出文档</span>
                <span className="sj-folder-count dui-num">{exportsList.length}</span>
              </button>
            </div>

            {!collapsedFolders.__exports && (
              <div className="sj-folder-items">
                {exportsList.map((ex) => {
                  const selected = activeView === 'artifact' && activeExportId === ex.id
                  return (
                    <div
                      key={ex.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, { kind: 'export', id: ex.id, title: ex.title })}
                      onDragEnd={handleDragEnd}
                      className={`sj-export-row ${selected ? 'is-selected' : ''}`}
                    >
                      <button
                        type="button"
                        className="sj-export-btn"
                        onClick={() => onSelectExport(ex.id)}
                        title={ex.title}
                      >
                        <span className="sj-fmt-tag">{ex.format.toUpperCase()}</span>
                        <span className="sj-tree-title">{ex.title}</span>
                      </button>
                      <button
                        type="button"
                        className="sj-export-rm"
                        onClick={() => onDeleteExport(ex.id)}
                        aria-label="移除导出记录"
                        title="移除记录"
                      >
                        <TrashIcon size={11} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Collapsible Bottom-Left Link Map */}
      <MiniLinkGraph
        activeView={activeView}
        activeNoteId={activeNoteId}
        items={allItems}
        backlinks={backlinks}
        onSelectNote={onSelectNote}
        onOpenFullGraph={onOpenFullGraph}
      />

      {/* 6. Minimal Footer */}
      <div className="sj-rail-footer">
        <button type="button" className="sj-footer-btn" onClick={() => onCreateNote()}>
          <PlusIcon size={12} />
          <span>新建笔记</span>
        </button>
        <button type="button" className="sj-footer-btn" onClick={() => startCreateSubfolder('')}>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.2 4.2a1.2 1.2 0 0 1 1.2-1.2h3.1l1.4 1.6h4.7a1.2 1.2 0 0 1 1.2 1.2v6a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2V4.2z" />
            <path d="M8 7.2v3.6M6.2 9h3.6" />
          </svg>
          <span>文件夹</span>
        </button>
      </div>
    </div>
  )
}
