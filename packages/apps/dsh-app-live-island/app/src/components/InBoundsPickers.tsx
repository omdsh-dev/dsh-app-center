/**
 * In-Bounds Upward Popover Pickers for narrow floating windows (380×420):
 *   1. `InBoundsModelPicker` — Model + Reasoning Effort selector strictly clamped
 *      to `left: 8px; right: 8px; bottom: 54px` so it NEVER clips off-screen.
 *   2. `InBoundsWorkspacePicker` — Workspace (`cwd`) selector displaying folder basename
 *      (`📁 dsh-app-center ▾`), listing `recentWorkspaces` + 「选择本地目录…」.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CheckIcon,
  ChevronDownIcon,
  PlusIcon,
  SearchIcon,
  buildNextModelSelection,
  countCatalogModels,
  filterModelProviderGroups,
  normalizeModelCatalogPayload,
  resolveActiveModelDisplay,
  type DuiModelCatalogPayload,
  type DuiModelSelection,
} from '@deepseek-ai/dsh-app-ui'
import { getPathBasename } from '../island-state'
import type { WorkspaceOption } from '../types'
import { FolderIcon } from './Icons'

export interface InBoundsModelPickerProps {
  value: DuiModelSelection | null
  onChange: (next: DuiModelSelection) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  disabled?: boolean
}

export function InBoundsModelPicker({
  value,
  onChange,
  open,
  onOpenChange,
  disabled = false,
}: InBoundsModelPickerProps) {
  const [catalog, setCatalog] = useState<DuiModelCatalogPayload | null>(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        const raw = await window.DSHApp?.llm?.getModels?.()
        const normalized = normalizeModelCatalogPayload(raw)
        if (alive && normalized) setCatalog(normalized)
      } catch {
        // ignore
      }
    }
    void load()
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!open) {
      setSearch('')
      return undefined
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, onOpenChange])

  const display = useMemo(() => resolveActiveModelDisplay(catalog, value), [catalog, value])
  const totalModels = useMemo(() => countCatalogModels(catalog), [catalog])
  const filteredGroups = useMemo(
    () => filterModelProviderGroups(catalog?.groups ?? [], search),
    [catalog, search],
  )

  if (!catalog || totalModels === 0) {
    return null
  }

  return (
    <>
      <button
        type="button"
        className={`li-picker-trigger ${open ? 'is-open' : ''}`}
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        title={display.providerName ? `${display.providerName} · ${display.modelName}` : display.modelName}
        onClick={() => onOpenChange(!open)}
      >
        <span className="li-picker-label">{display.modelName}</span>
        {display.effortLabel && <span className="li-picker-sub">{display.effortLabel}</span>}
        <ChevronDownIcon size={10} className="li-picker-caret" />
      </button>

      {open && (
        <>
          <div className="li-sheet-backdrop" onClick={() => onOpenChange(false)} />
          <div className="li-inbounds-sheet" role="dialog" aria-label="选择模型">
            <div className="li-sheet-head">
              <span className="li-sheet-title">模型</span>
              {display.supportedEfforts.length > 0 && display.selection && (
                <div className="li-effort-pills" role="group" aria-label="推理深度">
                  {display.supportedEfforts.map((eff) => {
                    const active = (display.effortId || '') === eff.id
                    return (
                      <button
                        key={eff.id}
                        type="button"
                        className={`li-effort-pill ${active ? 'is-active' : ''}`}
                        onClick={() => {
                          onChange({
                            ...display.selection!,
                            reasoningEffort: eff.id,
                          })
                        }}
                      >
                        {eff.name}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {totalModels > 6 && (
              <div className="li-sheet-search">
                <SearchIcon size={12} className="li-sheet-search-icon" />
                <input
                  type="text"
                  className="li-sheet-search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="筛选模型…"
                  autoFocus
                />
              </div>
            )}

            <div className="li-sheet-list" role="listbox">
              {filteredGroups.length === 0 ? (
                <div className="li-sheet-empty">无匹配模型</div>
              ) : (
                filteredGroups.map((group) => (
                  <div key={group.id} className="li-sheet-group">
                    <div className="li-sheet-group-label">{group.name}</div>
                    {group.models.map((item) => {
                      const isSelected =
                        display.selection?.provider === group.id &&
                        display.selection?.model === item.id
                      return (
                        <button
                          key={`${group.id}:${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          className={`li-sheet-item ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => {
                            const next = buildNextModelSelection(
                              item,
                              group.id,
                              display.selection,
                            )
                            onChange(next)
                            onOpenChange(false)
                          }}
                        >
                          <span className="li-sheet-item-text">{item.name}</span>
                          {isSelected && <CheckIcon size={12} className="li-sheet-check" />}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}

export interface InBoundsWorkspacePickerProps {
  value: string | null
  workspaces: readonly WorkspaceOption[]
  onChange: (nextPath: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  disabled?: boolean
}

export function InBoundsWorkspacePicker({
  value,
  workspaces,
  onChange,
  open,
  onOpenChange,
  disabled = false,
}: InBoundsWorkspacePickerProps) {
  const [picking, setPicking] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, onOpenChange])

  const mergedWorkspaces = useMemo<WorkspaceOption[]>(() => {
    const out: WorkspaceOption[] = []
    const seen = new Set<string>()
    if (value) {
      seen.add(value)
      out.push({ path: value, name: getPathBasename(value) || value })
    }
    for (const ws of workspaces) {
      if (!ws.path || seen.has(ws.path)) continue
      seen.add(ws.path)
      out.push(ws)
    }
    return out
  }, [value, workspaces])

  const currentLabel = value ? getPathBasename(value) || value : '默认工作区'

  const handleBrowseFolder = useCallback(async () => {
    if (picking) return
    const pickFn = window.DSHApp?.system?.pickFile
    if (!pickFn) return
    setPicking(true)
    try {
      const res = await pickFn({
        title: '选择工作区目录',
        buttonLabel: '选择目录',
        defaultDir: value || undefined,
        directories: true,
        files: false,
        multiple: false,
      })
      if (!res.canceled && Array.isArray(res.paths) && res.paths[0]) {
        onChange(res.paths[0])
        onOpenChange(false)
      }
    } catch {
      // ignore
    } finally {
      setPicking(false)
    }
  }, [onChange, onOpenChange, picking, value])

  return (
    <>
      <button
        type="button"
        className={`li-picker-trigger ${open ? 'is-open' : ''}`}
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        title={value ? `工作区：${value}` : '选择工作区目录'}
        onClick={() => onOpenChange(!open)}
      >
        <FolderIcon size={11} className="li-picker-icon" />
        <span className="li-picker-label">{currentLabel}</span>
        <ChevronDownIcon size={10} className="li-picker-caret" />
      </button>

      {open && (
        <>
          <div className="li-sheet-backdrop" onClick={() => onOpenChange(false)} />
          <div className="li-inbounds-sheet" role="dialog" aria-label="选择工作区目录">
            <div className="li-sheet-head">
              <span className="li-sheet-title">工作区目录</span>
            </div>

            <div className="li-sheet-list" role="listbox">
              {mergedWorkspaces.length === 0 ? (
                <div className="li-sheet-empty">暂无最近工作区，可从本地选择目录</div>
              ) : (
                mergedWorkspaces.map((ws) => {
                  const isSelected = value === ws.path
                  return (
                    <button
                      key={ws.path}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`li-sheet-item li-sheet-item-col ${isSelected ? 'is-selected' : ''}`}
                      title={ws.path}
                      onClick={() => {
                        onChange(ws.path)
                        onOpenChange(false)
                      }}
                    >
                      <div className="li-sheet-item-top">
                        <FolderIcon size={11} className="li-picker-icon" />
                        <span className="li-sheet-item-text">{ws.name}</span>
                        {isSelected && <CheckIcon size={12} className="li-sheet-check" />}
                      </div>
                      <span className="li-sheet-item-path">{ws.path}</span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="li-sheet-footer">
              <button
                type="button"
                className="li-sheet-action-btn"
                disabled={picking || !window.DSHApp?.system?.pickFile}
                onClick={() => void handleBrowseFolder()}
              >
                <PlusIcon size={11} />
                <span>{picking ? '正在打开目录选择器…' : '选择本地目录…'}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  )
}
