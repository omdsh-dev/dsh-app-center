/**
 * Native Obsidian-style Left Sidebar (`VaultSidebar.tsx`):
 *   1. Prominent Obsidian Workspace Card with recent vaults switcher & 1-click Obsidian CTA.
 *   2. Top primary `主页` nav item + quiet search input.
 *   3. Decluttered Recursive Multi-Level Obsidian Folder Tree:
 *      - Zero crammed multi-icon hover strips! Shows clean folder count + a single quiet `⋯`
 *        (`MoreHorizontal`) button on hover/focus that opens the exact same Context Menu as right-clicking.
 *      - Full Context Menus for Folder, Note, and Sidebar Blank Area.
 *   4. Collapsible Bottom-Left Link Map (`MiniLinkGraph`) + minimal footer (`新建笔记`, `文件夹`).
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Check,
  ChevronDown,
  ChevronRight,
  FileDown,
  FilePlus2,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  FolderSearch,
  Home,
  Link2,
  MoreHorizontal,
  Network,
  PanelLeftClose,
  Paperclip,
  Pencil,
  Plus,
  Presentation,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { UiButton } from 'dsh-app-center-ui'
import type {
  ActiveCenterView,
  BacklinkIndex,
  ExportRecord,
  FolderTreeNode,
  KnowledgeItem,
  VaultDescriptor,
} from '../types'
import { buildFolderTree } from '../vault'
import { ContextMenu, type ContextMenuEntry } from './ContextMenu'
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
  onSelectGraph: () => void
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
  onAttachNoteToAi: (id: string) => void
  onCopyWikilink: (title: string) => void
  onExportNoteAs: (item: KnowledgeItem, format: 'docx' | 'pptx') => void
  onRevealRelPath: (relPath: string) => void
  onRefreshVault: () => void
  onOpenObsidianFolder: () => void
  onSwitchVault: (path: string) => void
  onSwitchDefaultVault: () => void
  onToggleCapsule: () => void
  onCollapseLeft?: () => void
}

type SidebarMenuTarget =
  | { kind: 'folder'; folderPath: string; folderName: string }
  | { kind: 'note'; item: KnowledgeItem }
  | { kind: 'blank' }

type SidebarMenuState = SidebarMenuTarget & { x: number; y: number }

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
  onSelectGraph,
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
  onAttachNoteToAi,
  onCopyWikilink,
  onExportNoteAs,
  onRevealRelPath,
  onRefreshVault,
  onOpenObsidianFolder,
  onSwitchVault,
  onSwitchDefaultVault,
  onToggleCapsule,
  onCollapseLeft,
}: VaultSidebarProps) {
  const [vaultMenuOpen, setVaultMenuOpen] = useState(false)
  const [vaultMenuPos, setVaultMenuPos] = useState<{
    top: number
    left: number
    width: number
    maxHeight: number
  } | null>(null)
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({})
  const [creatingFolderParent, setCreatingFolderParent] = useState<string | null>(null)
  const [newFolderName, setNewFolderName] = useState('')
  const [renamingNoteId, setRenamingNoteId] = useState<string | null>(null)
  const [renameNoteDraft, setRenameNoteDraft] = useState('')
  const [renamingFolderPath, setRenamingFolderPath] = useState<string | null>(null)
  const [renameFolderDraft, setRenameFolderDraft] = useState('')
  const [dropTargetFolder, setDropTargetFolder] = useState<string | null>(null)
  const [ctxMenu, setCtxMenu] = useState<SidebarMenuState | null>(null)
  const draggingNoteIdRef = useRef<string | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const vaultPopoverRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!vaultMenuOpen) {
      setVaultMenuPos(null)
      return
    }
    const updatePos = () => {
      const rect = menuRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const width = Math.min(Math.max(rect.width - 16, 224), window.innerWidth - margin * 2)
      const left = Math.max(margin, Math.min(rect.left + 8, window.innerWidth - width - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 4
      const spaceAbove = rect.top - topSafe - 4
      const estH = 240
      let top = rect.bottom + 4
      let maxHeight = Math.max(120, spaceBelow)
      if (spaceBelow < 160 && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(estH, spaceAbove) - 4)
        maxHeight = Math.max(120, spaceAbove)
      }
      setVaultMenuPos({
        top: Math.round(top),
        left: Math.round(left),
        width: Math.round(width),
        maxHeight: Math.round(maxHeight),
      })
    }
    updatePos()
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (menuRef.current?.contains(target)) return
      if (vaultPopoverRef.current?.contains(target)) return
      setVaultMenuOpen(false)
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVaultMenuOpen(false)
    }
    const onScroll = (e: Event) => {
      if (vaultPopoverRef.current && e.target instanceof Node && vaultPopoverRef.current.contains(e.target)) {
        return
      }
      updatePos()
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', onScroll, true)
    document.addEventListener('mousedown', onDocDown)
    document.addEventListener('keydown', onEsc)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', onScroll, true)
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

  const openMenuAtButton = (
    e: React.MouseEvent<HTMLButtonElement>,
    menu: SidebarMenuTarget,
  ) => {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    setCtxMenu({ ...menu, x: rect.right, y: rect.bottom + 4 })
  }

  const ctxMenuEntries = useMemo<ContextMenuEntry[]>(() => {
    if (!ctxMenu) return []
    if (ctxMenu.kind === 'folder') {
      const { folderPath, folderName } = ctxMenu
      return [
        {
          id: 'fld-new-note',
          label: '新建笔记',
          icon: <FilePlus2 size={14} strokeWidth={1.65} />,
          onSelect: () => {
            setCollapsedFolders((prev) => ({ ...prev, [folderPath]: false }))
            onCreateNote(folderPath)
          },
        },
        {
          id: 'fld-new-sub',
          label: '新建子文件夹',
          icon: <FolderPlus size={14} strokeWidth={1.65} />,
          onSelect: () => startCreateSubfolder(folderPath),
        },
        {
          id: 'fld-rename',
          label: '重命名',
          icon: <Pencil size={14} strokeWidth={1.65} />,
          onSelect: () => {
            setRenamingFolderPath(folderPath)
            setRenameFolderDraft(folderName)
          },
        },
        {
          id: 'fld-reveal',
          label: '在访达中显示',
          icon: <FolderSearch size={14} strokeWidth={1.65} />,
          onSelect: () => onRevealRelPath(folderPath),
        },
        { type: 'separator', id: 'fld-sep-del' },
        {
          id: 'fld-delete',
          label: '删除文件夹',
          icon: <Trash2 size={14} strokeWidth={1.65} />,
          danger: true,
          onSelect: () => onDeleteFolder(folderPath),
        },
      ]
    }

    if (ctxMenu.kind === 'note') {
      const it = ctxMenu.item
      return [
        {
          id: 'note-open',
          label: '打开笔记',
          icon: <FileText size={14} strokeWidth={1.65} />,
          onSelect: () => onSelectNote(it.id),
        },
        {
          id: 'note-attach-ai',
          label: '附加到右侧 AI',
          icon: <Paperclip size={14} strokeWidth={1.65} />,
          onSelect: () => onAttachNoteToAi(it.id),
        },
        {
          id: 'note-copy-link',
          label: `复制双链 [[${it.title.length > 10 ? `${it.title.slice(0, 10)}…` : it.title}]]`,
          icon: <Link2 size={14} strokeWidth={1.65} />,
          onSelect: () => onCopyWikilink(it.title),
        },
        {
          id: 'note-rename',
          label: '重命名',
          icon: <Pencil size={14} strokeWidth={1.65} />,
          onSelect: () => {
            setRenamingNoteId(it.id)
            setRenameNoteDraft(it.title)
          },
        },
        { type: 'separator', id: 'note-sep-export' },
        {
          id: 'note-export-word',
          label: '导出为 Word',
          icon: <FileDown size={14} strokeWidth={1.65} />,
          onSelect: () => onExportNoteAs(it, 'docx'),
        },
        {
          id: 'note-export-ppt',
          label: '导出为 PPT',
          icon: <Presentation size={14} strokeWidth={1.65} />,
          onSelect: () => onExportNoteAs(it, 'pptx'),
        },
        {
          id: 'note-reveal',
          label: '在访达中显示',
          icon: <FolderSearch size={14} strokeWidth={1.65} />,
          onSelect: () => onRevealRelPath(it.notePath),
        },
        { type: 'separator', id: 'note-sep-del' },
        {
          id: 'note-delete',
          label: '删除笔记',
          icon: <Trash2 size={14} strokeWidth={1.65} />,
          danger: true,
          onSelect: () => onDeleteNote(it.id),
        },
      ]
    }

    return [
      {
        id: 'blank-new-note',
        label: '新建笔记',
        icon: <FilePlus2 size={14} strokeWidth={1.65} />,
        onSelect: () => onCreateNote(''),
      },
      {
        id: 'blank-new-folder',
        label: '新建文件夹',
        icon: <FolderPlus size={14} strokeWidth={1.65} />,
        onSelect: () => startCreateSubfolder(''),
      },
      { type: 'separator', id: 'blank-sep-ws' },
      {
        id: 'blank-refresh',
        label: '刷新工作区',
        icon: <RefreshCw size={14} strokeWidth={1.65} />,
        onSelect: () => onRefreshVault(),
      },
      {
        id: 'blank-open-obsidian',
        label: '打开 Obsidian 仓库',
        icon: <FolderOpen size={14} strokeWidth={1.65} />,
        onSelect: () => onOpenObsidianFolder(),
      },
    ]
  }, [
    ctxMenu,
    onAttachNoteToAi,
    onCopyWikilink,
    onCreateNote,
    onDeleteFolder,
    onDeleteNote,
    onExportNoteAs,
    onOpenObsidianFolder,
    onRefreshVault,
    onRevealRelPath,
    onSelectNote,
  ])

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
        onContextMenu={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setCtxMenu({ kind: 'note', item: it, x: e.clientX, y: e.clientY })
        }}
        className={`sj-tree-row ${selected ? 'is-selected' : ''}`}
      >
        <button
          type="button"
          className="sj-tree-row-main"
          style={{ paddingLeft: `${padLeft}px` }}
          onClick={() => onSelectNote(it.id)}
          title={`${it.notePath}（右键更多操作，拖入文件夹移动，或拖至右侧 AI）`}
        >
          <span className="sj-tree-title">{it.title}</span>
          {it.status === 'processing' && <span className="sj-dot is-processing" title="转写中" />}
          {it.status === 'error' && <span className="sj-dot is-error" title="转写失败" />}
        </button>
        <div className="sj-tree-row-hover-actions">
          <button
            type="button"
            className="sj-row-act-btn"
            title="更多操作"
            aria-label={`更多操作 ${it.title}`}
            onClick={(e) => openMenuAtButton(e, { kind: 'note', item: it })}
          >
            <MoreHorizontal size={13} strokeWidth={1.7} />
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
          <div
            className={`sj-folder-head-wrap ${isDropTarget ? 'is-drop-target' : ''}`}
            onContextMenu={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setCtxMenu({
                kind: 'folder',
                folderPath: node.path,
                folderName: node.name,
                x: e.clientX,
                y: e.clientY,
              })
            }}
          >
            <button
              type="button"
              className="sj-folder-head"
              style={{ paddingLeft: `${padLeft}px` }}
              aria-expanded={!isCollapsed}
              onClick={() => toggleFolder(node.path)}
              title={`${node.path}（右键更多操作，可拖入笔记移动至此目录）`}
            >
              <span className={`sj-folder-caret ${!isCollapsed ? 'is-open' : ''}`} aria-hidden="true">
                <ChevronRight size={12} strokeWidth={1.7} />
              </span>
              <span className="sj-folder-icon" aria-hidden="true">
                {isCollapsed ? (
                  <Folder size={13} strokeWidth={1.65} />
                ) : (
                  <FolderOpen size={13} strokeWidth={1.65} />
                )}
              </span>
              <span className="sj-folder-name">{node.name}</span>
              <span className="sj-folder-count dui-num">{node.totalCount}</span>
            </button>
            <div className="sj-folder-hover-actions">
              <button
                type="button"
                className="sj-folder-act-btn"
                title={`更多操作 ${node.name}`}
                aria-label={`更多操作 ${node.name}`}
                onClick={(e) =>
                  openMenuAtButton(e, {
                    kind: 'folder',
                    folderPath: node.path,
                    folderName: node.name,
                  })
                }
              >
                <MoreHorizontal size={13} strokeWidth={1.7} />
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
      {/* Embedded Unified 44px Rail Header */}
      <div className="sj-rail-topbar">
        <div className="sj-rail-topbar-left">
          <span className="sj-brand">随记</span>
        </div>
        {onCollapseLeft && (
          <button
            type="button"
            className="sj-icon-btn"
            onClick={onCollapseLeft}
            title="收起目录栏"
            aria-label="收起目录栏"
          >
            <PanelLeftClose size={14} strokeWidth={1.7} />
          </button>
        )}
      </div>

      {/* 1. Sleek Single-Row Vault Selector Pill */}
      <div className="sj-vault-head" ref={menuRef}>
        <button
          type="button"
          className="sj-vault-pill"
          aria-expanded={vaultMenuOpen}
          onClick={() => setVaultMenuOpen((v) => !v)}
          title={activeVault.path}
        >
          <Folder size={13.5} strokeWidth={1.7} className="sj-vault-pill-icon" aria-hidden="true" />
          <span className="sj-vault-pill-name">{activeVault.name}</span>
          <ChevronDown size={13} strokeWidth={1.7} className="sj-vault-caret" aria-hidden="true" />
        </button>

        {vaultMenuOpen &&
          vaultMenuPos &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={vaultPopoverRef}
              className="sj-vault-popover dui-root"
              role="menu"
              style={{
                top: `${vaultMenuPos.top}px`,
                left: `${vaultMenuPos.left}px`,
                width: `${vaultMenuPos.width}px`,
                maxHeight: `${vaultMenuPos.maxHeight}px`,
              }}
            >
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
                {activeVault.isDefault && (
                  <span className="sj-menu-check" aria-hidden="true">
                    <Check size={12} strokeWidth={2} />
                  </span>
                )}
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
                        {isCur && (
                          <span className="sj-menu-check" aria-hidden="true">
                            <Check size={12} strokeWidth={2} />
                          </span>
                        )}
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
            </div>,
            document.body,
          )}
      </div>

      {/* 2. Two Crisp Top Nav Items: 主页 & 关系图谱 */}
      <nav className="sj-nav-primary" aria-label="主导航">
        <button
          type="button"
          className={`sj-home-nav-btn ${activeView === 'home' ? 'is-selected' : ''}`}
          onClick={onSelectHome}
        >
          <Home size={14} strokeWidth={1.7} aria-hidden="true" />
          <span>主页</span>
        </button>
        <button
          type="button"
          className={`sj-home-nav-btn ${activeView === 'graph' ? 'is-selected' : ''}`}
          onClick={onSelectGraph}
        >
          <Network size={14} strokeWidth={1.7} aria-hidden="true" />
          <span>关系图谱</span>
        </button>
      </nav>

      {/* 3. Quiet Search Input */}
      <div className="sj-search-wrap">
        <div className="sj-search-shell">
          <Search size={13} strokeWidth={1.7} className="sj-search-icon" aria-hidden="true" />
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
              <X size={12} strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      {/* 4. Recursive Multi-Level Folder / Note Tree (Blank area right-click opens workspace menu) */}
      <div
        className={`sj-tree-scroll ${dropTargetFolder === '' ? 'is-root-drop-target' : ''}`}
        onDragOver={(e) => handleFolderDragOver(e, '')}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null) && dropTargetFolder === '') {
            setDropTargetFolder(null)
          }
        }}
        onDrop={(e) => handleFolderDrop(e, '')}
        onContextMenu={(e) => {
          e.preventDefault()
          setCtxMenu({ kind: 'blank', x: e.clientX, y: e.clientY })
        }}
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
                  <ChevronRight size={12} strokeWidth={1.7} />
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
                        <Trash2 size={12} strokeWidth={1.65} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Collapsible Bottom-Left Link Map (shown when editing a note so Home & Graph stay clean) */}
      {activeView !== 'home' && activeView !== 'graph' && allItems.length > 0 && (
        <MiniLinkGraph
          activeView={activeView}
          activeNoteId={activeNoteId}
          items={allItems}
          backlinks={backlinks}
          onSelectNote={onSelectNote}
          onOpenFullGraph={onOpenFullGraph}
        />
      )}

      {/* 6. Minimal Restrained Footer */}
      <div className="sj-rail-footer">
        <UiButton
          variant="secondary"
          size="sm"
          fullWidth
          icon={<Plus size={13.5} strokeWidth={1.9} />}
          onClick={() => onCreateNote()}
        >
          新建笔记
        </UiButton>
        <UiButton
          variant="ghost"
          size="sm"
          iconOnly
          icon={<FolderPlus size={14} strokeWidth={1.7} aria-hidden="true" />}
          onClick={() => startCreateSubfolder('')}
          title="新建文件夹"
          aria-label="新建文件夹"
        />
      </div>

      <ContextMenu
        open={Boolean(ctxMenu)}
        x={ctxMenu?.x ?? 0}
        y={ctxMenu?.y ?? 0}
        entries={ctxMenuEntries}
        ariaLabel="目录树快捷菜单"
        onClose={() => setCtxMenu(null)}
      />
    </div>
  )
}
