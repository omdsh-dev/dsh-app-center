import React, { useCallback, useState } from 'react'
import { MarkdownRich, type VisualBlockPayload } from 'dsh-app-center-ui'
import { copyTextToClipboard } from '../ephemeral-store.ts'
import { serializeTableToCsv, serializeTableToTsv } from '../table-utils.ts'
import type { EphemeralResultState, ExtractedTable, OcrViewMode } from '../types.ts'
import { getActiveOcrText } from '../vision-ai.ts'
import { renderGenuiVisualBlock } from './GenuiVisualBlock.tsx'
import {
  CheckSmallIcon,
  CloseSmallIcon,
  CopySmallIcon,
  ExternalOpenIcon,
  SaveIcon,
  SparkIcon,
  TableIcon,
} from './Icons.tsx'

export interface EphemeralResultSheetProps {
  result: EphemeralResultState
  savingToDsh: boolean
  onSaveToDsh: () => void | Promise<void>
  onOpenSavedDshSession: (sessionId: string) => void | Promise<void>
  onExportCsv: (table: ExtractedTable) => void | Promise<void>
  onSwitchOcrView?: (view: OcrViewMode) => void
  onTriggerDeepSeekRefine?: () => void | Promise<void>
  onClose: () => void
  onStatusToast: (msg: string) => void
}

function formatDurationBadge(ms?: number): string {
  if (typeof ms !== 'number' || !Number.isFinite(ms)) return ''
  if (ms < 1000) return `${Math.round(ms)}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

export function EphemeralResultSheet({
  result,
  savingToDsh,
  onSaveToDsh,
  onOpenSavedDshSession,
  onExportCsv,
  onSwitchOcrView,
  onTriggerDeepSeekRefine,
  onClose,
  onStatusToast,
}: EphemeralResultSheetProps) {
  const [copied, setCopied] = useState(false)

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) => renderGenuiVisualBlock(payload, idx, result.id),
    [result.id],
  )

  const displayText = getActiveOcrText(result)
  const hasDualOcr =
    result.kind === 'vision-ocr' &&
    typeof result.appleText === 'string' &&
    typeof result.deepseekText === 'string'
  const showOcrBar =
    result.kind === 'vision-ocr' &&
    !result.error &&
    (hasDualOcr ||
      result.ocrStage === 'apple-ready-refining' ||
      result.ocrStage === 'apple-only' ||
      (result.ocrStage === 'done' && typeof result.deepseekText === 'string'))

  const handleCopy = async () => {
    const content = result.table ? serializeTableToTsv(result.table) : displayText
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
          {result.status === 'done' && typeof result.durationMs === 'number' && !showOcrBar && (
            <span className="sp-sheet-dur dsh-num">{formatDurationBadge(result.durationMs)}</span>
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

      {/* Compact Two-Stage OCR Status / Segmented Switch Strip */}
      {showOcrBar && (
        <div className="sp-ocr-strip">
          {hasDualOcr ? (
            <>
              <div className="sp-ocr-seg" role="tablist" aria-label="OCR 识别引擎切换">
                <button
                  type="button"
                  role="tab"
                  aria-selected={result.activeOcrView !== 'apple'}
                  className={`sp-ocr-seg-btn ${result.activeOcrView !== 'apple' ? 'is-active' : ''}`}
                  onClick={() => onSwitchOcrView?.('deepseek')}
                >
                  <span>DeepSeek 精校</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={result.activeOcrView === 'apple'}
                  className={`sp-ocr-seg-btn ${result.activeOcrView === 'apple' ? 'is-active' : ''}`}
                  onClick={() => onSwitchOcrView?.('apple')}
                >
                  <span>Apple 本地</span>
                </button>
              </div>
              <span className="sp-sheet-dur dsh-num">
                {formatDurationBadge(
                  result.activeOcrView === 'apple'
                    ? result.appleDurationMs
                    : result.deepseekDurationMs,
                )}
              </span>
            </>
          ) : result.ocrStage === 'apple-ready-refining' ? (
            <>
              <span className="sp-ocr-badge dsh-num">
                Apple 本地识别 · {formatDurationBadge(result.appleDurationMs ?? result.durationMs)}
              </span>
              <span className="sp-ocr-refining">正在用 DeepSeek 深度精校…</span>
            </>
          ) : result.ocrStage === 'apple-only' ? (
            <>
              <span
                className="sp-ocr-badge dsh-num"
                title={result.deepseekError ? `DeepSeek 精校暂不可用：${result.deepseekError}` : undefined}
              >
                Apple 本地识别 · {formatDurationBadge(result.appleDurationMs ?? result.durationMs)}
              </span>
              {onTriggerDeepSeekRefine && (
                <button
                  type="button"
                  className="sp-mini-link is-accent sp-ocr-refine-btn"
                  title={result.deepseekError ? `重试 DeepSeek 精校（上次：${result.deepseekError}）` : '使用 DeepSeek OCR 深度精校版式与公式'}
                  onClick={() => void onTriggerDeepSeekRefine()}
                >
                  <SparkIcon size={11} />
                  <span>DeepSeek 精校</span>
                </button>
              )}
            </>
          ) : (
            <span className="sp-ocr-badge dsh-num">
              DeepSeek 精校 · {formatDurationBadge(result.deepseekDurationMs ?? result.durationMs)}
            </span>
          )}
        </div>
      )}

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
            <MarkdownRich
              text={
                displayText ||
                (result.status === 'running'
                  ? result.kind === 'vision-ocr' && result.promptUsed
                    ? result.promptUsed
                    : '正在分析截图…'
                  : '未识别到文字内容。')
              }
              renderVisualBlock={renderVisualBlock}
            />
          </div>
        )}
      </div>

      {/* Flat footer with ONE clear promotion action: 「保存到 DSH 主会话」 */}
      <footer className="sp-sheet-foot">
        <button
          type="button"
          className="sp-mini-link"
          disabled={result.status === 'running' || (!displayText && !result.table)}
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
