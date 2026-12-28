import React, { useCallback, useState } from 'react'
import { MarkdownRich, type VisualBlockPayload } from '@deepseek-ai/dsh-app-ui'
import { copyTextToClipboard } from '../ephemeral-store.ts'
import { serializeTableToCsv, serializeTableToTsv } from '../table-utils.ts'
import type { EphemeralResultState, ExtractedTable } from '../types.ts'
import { renderGenuiVisualBlock } from './GenuiVisualBlock.tsx'
import {
  CheckSmallIcon,
  CloseSmallIcon,
  CopySmallIcon,
  ExternalOpenIcon,
  SaveIcon,
  TableIcon,
} from './Icons.tsx'

export interface EphemeralResultSheetProps {
  result: EphemeralResultState
  savingToDsh: boolean
  onSaveToDsh: () => void | Promise<void>
  onOpenSavedDshSession: (sessionId: string) => void | Promise<void>
  onExportCsv: (table: ExtractedTable) => void | Promise<void>
  onClose: () => void
  onStatusToast: (msg: string) => void
}

export function EphemeralResultSheet({
  result,
  savingToDsh,
  onSaveToDsh,
  onOpenSavedDshSession,
  onExportCsv,
  onClose,
  onStatusToast,
}: EphemeralResultSheetProps) {
  const [copied, setCopied] = useState(false)

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) => renderGenuiVisualBlock(payload, idx, result.id),
    [result.id],
  )

  const handleCopy = async () => {
    const content = result.table ? serializeTableToTsv(result.table) : result.text
    const ok = await copyTextToClipboard(content)
    if (ok) {
      setCopied(true)
      onStatusToast(result.table ? '已复制表格 TSV（可直接粘贴到表格）' : '已复制结果全文')
      setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <aside className="sp-result-sheet" aria-label="临时分析结果">
      {/* Hairline-separated flat header */}
      <header className="sp-sheet-head">
        <div className="sp-sheet-meta">
          <span className="sp-sheet-source">{result.sourceLabel}</span>
          <span className="sp-sheet-title" title={result.title}>
            {result.title}
          </span>
        </div>
        <div className="sp-sheet-head-right">
          {result.status === 'running' && (
            <span className="sp-sheet-status is-running">
              {result.liveToolName ? `调用 ${result.liveToolName}…` : '处理中…'}
            </span>
          )}
          {result.status === 'done' && typeof result.durationMs === 'number' && (
            <span className="sp-sheet-dur dsh-num">{(result.durationMs / 1000).toFixed(1)}s</span>
          )}
          <button
            type="button"
            className="sp-icon-btn"
            title="收起结果（临时内容不留痕）"
            aria-label="收起结果"
            onClick={onClose}
          >
            <CloseSmallIcon size={13} />
          </button>
        </div>
      </header>

      {/* Scrollable clean body (NO nested card boxes) */}
      <div className="sp-sheet-body">
        {result.error ? (
          <div className="sp-sheet-error">{result.error}</div>
        ) : result.table ? (
          <div className="sp-sheet-table-wrap">
            <div className="sp-sheet-table-bar">
              <span className="sp-sheet-table-info dsh-num">
                <TableIcon size={13} />
                <span>
                  {result.table.rows.length} 行 × {result.table.headers.length} 列
                </span>
              </span>
              <div className="sp-sheet-table-btns">
                <button type="button" className="sp-mini-link" onClick={() => void handleCopy()}>
                  {copied ? <CheckSmallIcon size={12} /> : <CopySmallIcon size={12} />}
                  <span>{copied ? '已复制' : '复制 TSV'}</span>
                </button>
                <button
                  type="button"
                  className="sp-mini-link is-accent"
                  onClick={() => void onExportCsv(result.table!)}
                >
                  <SaveIcon size={12} />
                  <span>导出 CSV</span>
                </button>
              </div>
            </div>
            <div className="sp-table-scroll">
              <table className="sp-data-table">
                <thead>
                  <tr>
                    {result.table.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={/^[-+]?[\d,.$%¥€]+$/.test(cell.trim()) ? 'dsh-num' : undefined}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.table.notes && <div className="sp-table-notes">{result.table.notes}</div>}
          </div>
        ) : (
          <div className="sp-sheet-markdown">
            <MarkdownRich text={result.text || '正在分析截图…'} renderVisualBlock={renderVisualBlock} />
          </div>
        )}
      </div>

      {/* Flat footer with ONE clear promotion action: 「保存到 DSH 主会话」 */}
      <footer className="sp-sheet-foot">
        <button
          type="button"
          className="sp-mini-link"
          disabled={result.status === 'running' || (!result.text && !result.table)}
          onClick={() => {
            if (result.table) {
              void copyTextToClipboard(serializeTableToCsv(result.table)).then(() => {
                setCopied(true)
                onStatusToast('已复制 CSV 内容')
                setTimeout(() => setCopied(false), 1500)
              })
            } else {
              void handleCopy()
            }
          }}
        >
          {copied ? <CheckSmallIcon size={12} /> : <CopySmallIcon size={12} />}
          <span>{copied ? '已复制' : result.table ? '复制 CSV' : '复制'}</span>
        </button>

        {result.savedDshSessionId ? (
          <button
            type="button"
            className="sp-btn-promote is-saved"
            onClick={() => void onOpenSavedDshSession(result.savedDshSessionId!)}
          >
            <ExternalOpenIcon size={12} />
            <span>已保存 · 打开 DSH</span>
          </button>
        ) : (
          <button
            type="button"
            className="sp-btn-promote"
            disabled={savingToDsh || result.status === 'running'}
            title="将本次截图与分析结果转为可见的 DSH 主会话继续处理"
            onClick={() => void onSaveToDsh()}
          >
            <ExternalOpenIcon size={12} />
            <span>{savingToDsh ? '正在保存…' : '保存到 DSH 主会话'}</span>
          </button>
        )}
      </footer>
    </aside>
  )
}
