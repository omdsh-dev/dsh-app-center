import React, { useMemo, useRef, useState } from 'react'
import { parseCsvTable, serializeCsvTable } from '../template.ts'
import type { WorkflowBatchConfig } from '../types.ts'
import { FolderIcon, PlusIcon, TableIcon, TrashIcon } from './Icons.tsx'

export interface BatchTableEditorProps {
  batch: WorkflowBatchConfig
  onChange: (next: WorkflowBatchConfig) => void
}

export function BatchTableEditor({ batch, onChange }: BatchTableEditorProps) {
  const [rawMode, setRawMode] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const parsed = useMemo(() => parseCsvTable(batch.csvText), [batch.csvText])

  const handlePickCsv = async () => {
    const sys = window.DSHApp?.system
    if (sys?.pickFile && sys?.readFile) {
      try {
        const picked = await sys.pickFile({
          title: '选择 CSV 批量数据表',
          allowedExtensions: ['csv', 'tsv', 'txt'],
          multiple: false,
        })
        if (!picked.canceled && picked.paths[0]) {
          const filePath = picked.paths[0]
          const read = await sys.readFile({ path: filePath, encoding: 'utf8' })
          if (read.ok) {
            onChange({
              enabled: true,
              csvText: read.content,
              filename: read.name || filePath.split('/').pop(),
            })
          }
        }
        return
      } catch {
        // fallback to browser input
      }
    }
    fileInputRef.current?.click()
  }

  const handleBrowserFile = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      onChange({
        enabled: true,
        csvText: typeof reader.result === 'string' ? reader.result : '',
        filename: file.name,
      })
    }
    reader.readAsText(file, 'utf-8')
    ev.target.value = ''
  }

  const handleUpdateCell = (rowIdx: number, col: string, value: string) => {
    const nextRows = parsed.rows.map((r, idx) => (idx === rowIdx ? { ...r, [col]: value } : r))
    onChange({
      ...batch,
      csvText: serializeCsvTable(parsed.headers, nextRows),
    })
  }

  const handleAddRow = () => {
    const headers = parsed.headers.length > 0 ? parsed.headers : ['名称', '内容', '备注']
    const blank: Record<string, string> = {}
    for (const h of headers) blank[h] = ''
    const nextRows = [...parsed.rows, blank]
    onChange({
      ...batch,
      enabled: true,
      csvText: serializeCsvTable(headers, nextRows),
    })
  }

  const handleRemoveRow = (rowIdx: number) => {
    const nextRows = parsed.rows.filter((_, idx) => idx !== rowIdx)
    onChange({
      ...batch,
      csvText: serializeCsvTable(parsed.headers, nextRows),
    })
  }

  return (
    <section className="fp-inline-drawer" aria-label="批量表格循环配置">
      <div className="fp-drawer-head">
        <div className="fp-drawer-title">
          <TableIcon size={13} />
          <span>批量表格循环 (CSV)</span>
          <span className={`fp-drawer-meta dsh-num ${batch.enabled ? 'is-on' : ''}`}>
            {batch.enabled ? `${parsed.rows.length} 行 · ${parsed.headers.length} 列` : '未启用'}
          </span>
        </div>
        <div className="fp-inline-actions">
          {batch.enabled && (
            <>
              <button
                type="button"
                className="fp-btn fp-btn-ghost fp-btn-sm"
                onClick={() => setRawMode((v) => !v)}
              >
                {rawMode ? '表格视图' : 'CSV 原文'}
              </button>
              <button
                type="button"
                className="fp-btn fp-btn-secondary fp-btn-sm"
                onClick={() => void handlePickCsv()}
              >
                <FolderIcon size={12} />
                <span>导入 CSV</span>
              </button>
            </>
          )}
          <label className="fp-switch">
            <input
              type="checkbox"
              checked={batch.enabled}
              onChange={(e) => onChange({ ...batch, enabled: e.target.checked })}
              aria-label="开启批量表格循环"
            />
            <span className="fp-switch-track" />
          </label>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.txt"
        style={{ display: 'none' }}
        onChange={handleBrowserFile}
      />

      {batch.enabled && (
        <div className="fp-batch-body">
          <div className="fp-subtle-meta">
            {batch.filename ? `${batch.filename} · ` : ''}
            可用变量：
            {parsed.headers.length > 0
              ? parsed.headers.slice(0, 5).map((h) => (
                  <code key={h} className="fp-param-pill">
                    {`{{row.${h}}}`}
                  </code>
                ))
              : '{{row.列名}}'}
          </div>

          {rawMode || parsed.headers.length === 0 ? (
            <textarea
              className="fp-textarea fp-textarea--mono"
              rows={5}
              value={batch.csvText}
              onChange={(e) => onChange({ ...batch, csvText: e.target.value })}
              placeholder={'姓名,部门,金额,备注\n张三,研发,380,差旅报销'}
            />
          ) : (
            <div className="fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th className="fp-table-idx">#</th>
                    {parsed.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                    <th className="fp-table-act" />
                  </tr>
                </thead>
                <tbody>
                  {parsed.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      <td className="fp-table-idx dsh-num">{rIdx + 1}</td>
                      {parsed.headers.map((h) => (
                        <td key={h}>
                          <input
                            type="text"
                            className="fp-cell-input"
                            value={row[h] ?? ''}
                            onChange={(e) => handleUpdateCell(rIdx, h, e.target.value)}
                            aria-label={`第 ${rIdx + 1} 行 ${h}`}
                          />
                        </td>
                      ))}
                      <td className="fp-table-act">
                        <button
                          type="button"
                          className="fp-icon-btn fp-icon-btn--danger"
                          onClick={() => handleRemoveRow(rIdx)}
                          aria-label={`删除第 ${rIdx + 1} 行`}
                        >
                          <TrashIcon size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="fp-batch-footer">
            <button type="button" className="fp-btn fp-btn-ghost fp-btn-sm" onClick={handleAddRow}>
              <PlusIcon size={12} />
              <span>添加一行</span>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
