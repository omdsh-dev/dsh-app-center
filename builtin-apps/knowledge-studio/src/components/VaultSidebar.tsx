/**
 * Ultra-clean, serene Obsidian-style Left Sidebar (`VaultSidebar.tsx`):
 *   1. Compact Vault Switcher (active vault name + popover to open existing Obsidian folder / switch recent vaults / toggle Floating Capsule)
 *   2. Top primary `主页` nav item (Home Hub: unified input + full knowledge graph)
 *   3. Quiet search input
 *   4. Clean collapsible Folder / Note tree (`draggable="true"` onto Right Agent pane + clean hover rename/delete)
 *   5. Minimal footer (`+ 新建笔记`, `+ 文件夹`)
 *
 * ZERO crammed URL/topic input box, ZERO tiny mini-graph widget, ZERO cluttered tag cloud!
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDownIcon, ChevronRightIcon, PlusIcon, TrashIcon } from '@deepseek-ai/dsh-app-ui'
import type { ActiveCenterView, ExportRecord, KnowledgeItem, VaultDescriptor } from '../types'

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
  folders: string[]
  exportsList: ExportRecord[]
  activeNoteId: string | null
  activeExportId: string | null
  searchQuery: string
  onSearchChange: (q: string) => void
  onSelectHome: () => void
  onSelectNote: (id: string) => void
  onSelectExport: (id: string) => void
  onDeleteNote: (id: string) => void
  onRenameNote: (id: string, newTitle: string) => void
  onDeleteExport: (id: string) => void
  onCreateNote: (folder?: string) => void
  onCreateFolder: (folderName: string) => void
  onOpenObsidianFolder: () => void
  onSwitchVault: (path: string) => void
  onSwitchDefaultVault: () => void
  onToggleCapsule: () => void
}

export function VaultSidebar({
  activeVault,
  recentVaults,
  activeView,
  items,
  folders,
  exportsList,
  activeNoteId,
  activeExportId,
  searchQuery,
  onSearchChange,
  onSelectHome,
  onSelectNote,
  onSelectExport,
  onDeleteNote,
  onRenameNote,
  onDeleteExport,
  onCreateNote,
  onCreateFolder,
  onOpenObsidianFolder,
  onSwitchVault,
  onSwitchDefaultVault,
  onToggleCapsule,
}: VaultSidebarProps) {
  const [vaultMenuOpen, setVaultMenuOpen] = useState(false)
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({})
  const [creatingFolder, setCreatingFolder] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameDraft, setRenameDraft] = useState('')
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

  const { rootItems, folderGroups } = useMemo(() => {
    const roots: KnowledgeItem[] = []
    const byFolder = new Map<string, KnowledgeItem[]>()
    for (const f of folders) {
      byFolder.set(f, [])
    }
    for (const it of items) {
      const f = (it.topic || '').trim()
      if (!f) {
        roots.push(it)
      } else {
        const list = byFolder.get(f) || []
        list.push(it)
        byFolder.set(f, list)
      }
    }
    const groups = Array.from(byFolder.entries())
      .filter(([, list]) => (searchQuery.trim() ? list.length > 0 : true))
      .sort(([a], [b]) => a.localeCompare(b, 'zh-CN'))
      .map(([folder, list]) => ({ folder, items: list }))
    return { rootItems: roots, folderGroups: groups }
  }, [items, folders, searchQuery])

  const handleDragStart = (e: React.DragEvent, payload: SuijiDragPayload) => {
    e.dataTransfer.setData(SUIJI_DRAG_MIME, JSON.stringify(payload))
    e.dataTransfer.setData('text/plain', `[[${payload.title}]]`)
    e.dataTransfer.effectAllowed = 'copy'
  }

  const commitRename = (id: string) => {
    const val = renameDraft.trim()
    setRenamingId(null)
    if (val) onRenameNote(id, val)
  }

  const commitNewFolder = () => {
    const val = newFolderName.trim()
    setCreatingFolder(false)
    setNewFolderName('')
    if (val) onCreateFolder(val)
  }

  const renderNoteRow = (it: KnowledgeItem) => {
    const selected = activeView === 'note' && activeNoteId === it.id
    if (renamingId === it.id) {
      return (
        <div key={it.id} className="sj-tree-rename-row">
          <input
            type="text"
            className="sj-tree-rename-input"
            value={renameDraft}
            autoFocus
            onChange={(e) => setRenameDraft(e.target.value)}
            onBlur={() => commitRename(it.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                commitRename(it.id)
              } else if (e.key === 'Escape') {
                setRenamingId(null)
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
        className={`sj-tree-row ${selected ? 'is-selected' : ''}`}
      >
        <button
          type="button"
          className="sj-tree-row-main"
          onClick={() => onSelectNote(it.id)}
          title={`${it.notePath}（可拖拽至右侧 AI 作为上下文）`}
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
              setRenamingId(it.id)
              setRenameDraft(it.title)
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

  return (
    <div className="sj-left-rail-inner">
      {/* 1. Compact Vault Switcher */}
      <div className="sj-vault-head" ref={menuRef}>
        <button
          type="button"
          className="sj-vault-switcher"
          aria-expanded={vaultMenuOpen}
          onClick={() => setVaultMenuOpen((v) => !v)}
          title={activeVault.path}
        >
          <span className="sj-vault-glyph" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.2 4.2a1.2 1.2 0 0 1 1.2-1.2h3.1l1.4 1.6h4.7a1.2 1.2 0 0 1 1.2 1.2v6a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2V4.2z" />
            </svg>
          </span>
          <span className="sj-vault-name">{activeVault.name}</span>
          <ChevronDownIcon size={12} className="sj-vault-caret" />
        </button>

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
              <span>打开 Obsidian 文件夹…</span>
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
                <div className="sj-vault-menu-label">最近打开的 Obsidian Vault</div>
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

      {/* 2. Top Primary Home Nav Item */}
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

      {/* 4. Clean Collapsible Folder / Note Tree */}
      <div className="sj-tree-scroll">
        {creatingFolder && (
          <div className="sj-new-folder-box">
            <input
              type="text"
              className="sj-tree-rename-input"
              value={newFolderName}
              autoFocus
              placeholder="输入文件夹名，回车创建…"
              onChange={(e) => setNewFolderName(e.target.value)}
              onBlur={commitNewFolder}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  commitNewFolder()
                } else if (e.key === 'Escape') {
                  setCreatingFolder(false)
                  setNewFolderName('')
                }
              }}
            />
          </div>
        )}

        {rootItems.length === 0 && folderGroups.length === 0 ? (
          <div className="sj-tree-empty">{searchQuery ? '没有匹配的笔记' : '暂无笔记，在主页输入或新建开始'}</div>
        ) : (
          <>
            {rootItems.length > 0 && <div className="sj-root-items">{rootItems.map(renderNoteRow)}</div>}

            {folderGroups.map(({ folder, items: folderItems }) => {
              const isCollapsed = Boolean(collapsedFolders[folder])
              return (
                <div key={folder} className="sj-folder-group">
                  <div className="sj-folder-head-wrap">
                    <button
                      type="button"
                      className="sj-folder-head"
                      aria-expanded={!isCollapsed}
                      onClick={() => toggleFolder(folder)}
                    >
                      <span className={`sj-folder-caret ${!isCollapsed ? 'is-open' : ''}`} aria-hidden="true">
                        <ChevronRightIcon size={11} />
                      </span>
                      <span className="sj-folder-name">{folder}</span>
                      <span className="sj-folder-count dui-num">{folderItems.length}</span>
                    </button>
                    <button
                      type="button"
                      className="sj-folder-add-btn"
                      title={`在「${folder}」中新建笔记`}
                      aria-label={`在 ${folder} 中新建笔记`}
                      onClick={() => onCreateNote(folder)}
                    >
                      <PlusIcon size={11} />
                    </button>
                  </div>

                  {!isCollapsed && (
                    <div className="sj-folder-items">
                      {folderItems.length === 0 ? (
                        <div className="sj-folder-empty">空文件夹</div>
                      ) : (
                        folderItems.map(renderNoteRow)
                      )}
                    </div>
                  )}
                </div>
              )
            })}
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

      {/* 5. Minimal Footer */}
      <div className="sj-rail-footer">
        <button type="button" className="sj-footer-btn" onClick={() => onCreateNote()}>
          <PlusIcon size={12} />
          <span>新建笔记</span>
        </button>
        <button type="button" className="sj-footer-btn" onClick={() => setCreatingFolder(true)}>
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
