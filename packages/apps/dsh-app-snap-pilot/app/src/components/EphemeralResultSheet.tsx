import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  MarkdownRich,
  ResizablePanel,
  UiBadge,
  UiButton,
  UiSegmented,
  type ImageUrlResolver,
  type VisualBlockPayload,
} from 'dsh-app-center-ui'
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
  const bodyRef = useRef<HTMLDivElement | null>(null)

  const displayText = getActiveOcrText(result)

  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    if (result.status === 'running' || (result.turns && result.turns.length > 0)) {
      el.scrollTop = el.scrollHeight
    }
  }, [displayText, result.status, result.turns?.length])

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) => renderGenuiVisualBlock(payload, idx, result.id),
    [result.id],
  )

  const resolveImageUrl = useCallback<ImageUrlResolver>((rawSrc) => {
    const src = rawSrc.trim()
    if (!src) return null
    if (/^(?:https?:|data:|blob:|\/v1\/|\/|~\/|file:)/i.test(src)) return undefined
    const clean = src.replace(/^\.\//, '')
    if (clean === 'latest.png' || clean === 'current.png') return `data/captures/${clean}`
    if (clean.startsWith('captures/') || clean.startsWith('pins/')) return `data/${clean}`
    return undefined
  }, [])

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
    <ResizablePanel
      side="right"
      storageKey="snap-pilot.sheet-width.v1"
      defaultWidth={316}
      minWidth={250}
      maxWidth={480}
      minSiblingWidth={260}
      className="sp-result-sheet-panel"
      handleLabel="调整分析结果宽度（双击重置）"
    >
    <aside className="sp-result-sheet" aria-label="临时分析结果">
      {/* Hairline-separated flat header */}
      <header className="sp-sheet-head">
        <div className="sp-sheet-meta">
          {result.sourceLabel && result.sourceLabel !== result.title && (
            <span className="sp-sheet-source">{result.sourceLabel}</span>
          )}
          <span className="sp-sheet-title" title={result.title}>
            {result.title}
          </span>
        </div>
        <div className="sp-sheet-head-right">
          {result.status === 'running' && (
            <UiBadge tone="accent" size="sm" dot>
              {result.liveToolName ? `调用 ${result.liveToolName}…` : '处理中…'}
            </UiBadge>
          )}
          {result.status === 'done' && typeof result.durationMs === 'number' && !showOcrBar && (
            <span className="sp-sheet-dur dsh-num">{formatDurationBadge(result.durationMs)}</span>
          )}
          <UiButton
            variant="ghost"
            size="xs"
            iconOnly
            icon={<CloseSmallIcon size={13} />}
            title="收起结果（临时内容不留痕）"
            aria-label="收起结果"
            onClick={onClose}
          />
        </div>
      </header>

      {/* Compact Two-Stage OCR Status / Segmented Switch Strip */}
      {showOcrBar && (
        <div className="sp-ocr-strip">
          {hasDualOcr ? (
            <>
              <UiSegmented
                size="sm"
                ariaLabel="OCR 识别引擎切换"
                value={result.activeOcrView === 'apple' ? 'apple' : 'deepseek'}
                onChange={(val) => onSwitchOcrView?.(val as OcrViewMode)}
                items={[
                  { id: 'deepseek', label: 'DeepSeek 精校' },
                  { id: 'apple', label: 'Apple 本地' },
                ]}
              />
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
              <UiBadge tone="neutral" size="sm">
                Apple 本地 · {formatDurationBadge(result.appleDurationMs ?? result.durationMs)}
              </UiBadge>
              <span className="sp-ocr-refining">DeepSeek 精校中…</span>
            </>
          ) : result.ocrStage === 'apple-only' ? (
            <>
              <UiBadge
                tone="neutral"
                size="sm"
                title={result.deepseekError ? `DeepSeek 精校暂不可用：${result.deepseekError}` : undefined}
              >
                Apple 本地 · {formatDurationBadge(result.appleDurationMs ?? result.durationMs)}
              </UiBadge>
              {onTriggerDeepSeekRefine && (
                <UiButton
                  variant="ghost"
                  size="xs"
                  icon={<SparkIcon size={11} />}
                  title={result.deepseekError ? `重试 DeepSeek 精校（上次：${result.deepseekError}）` : '使用 DeepSeek OCR 深度精校版式与公式'}
                  onClick={() => void onTriggerDeepSeekRefine()}
                >
                  DeepSeek 精校
                </UiButton>
              )}
            </>
          ) : (
            <UiBadge tone="accent" size="sm">
              DeepSeek 精校 · {formatDurationBadge(result.deepseekDurationMs ?? result.durationMs)}
            </UiBadge>
          )}
        </div>
      )}

      {/* Scrollable clean body (NO nested card boxes) */}
      <div ref={bodyRef} className="sp-sheet-body">
        {result.turns && result.turns.length > 1 && !result.table && (
          <div className="sp-sheet-history">
            {result.turns.slice(0, -1).map((t) => (
              <div
                key={t.id}
                className={t.role === 'user' ? 'sp-sheet-turn-q' : 'sp-sheet-turn-a'}
              >
                {t.role === 'user' ? (
                  <>
                    <span className="sp-sheet-turn-tag">追问</span>
                    <span>{t.text}</span>
                  </>
                ) : (
                  <MarkdownRich
                    text={t.text}
                    renderVisualBlock={renderVisualBlock}
                    resolveImageUrl={resolveImageUrl}
                  />
                )}
              </div>
            ))}
          </div>
        )}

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
                <UiButton
                  variant="ghost"
                  size="xs"
                  icon={copied ? <CheckSmallIcon size={12} /> : <CopySmallIcon size={12} />}
                  onClick={() => void handleCopy()}
                >
                  {copied ? '已复制' : '复制 TSV'}
                </UiButton>
                <UiButton
                  variant="ghost"
                  size="xs"
                  icon={<SaveIcon size={12} />}
                  onClick={() => void onExportCsv(result.table!)}
                >
                  导出 CSV
                </UiButton>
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
              resolveImageUrl={resolveImageUrl}
            />
          </div>
        )}
      </div>

      {/* Flat footer with ONE clear promotion action: 「保存到 DSH 主会话」 */}
      <footer className="sp-sheet-foot">
        <UiButton
          variant="ghost"
          size="xs"
          icon={copied ? <CheckSmallIcon size={12} /> : <CopySmallIcon size={12} />}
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
          {copied ? '已复制' : result.table ? '复制 CSV' : '复制'}
        </UiButton>

        {result.savedDshSessionId ? (
          <UiButton
            variant="secondary"
            size="xs"
            icon={<ExternalOpenIcon size={12} />}
            className="sp-btn-saved-dsh"
            onClick={() => void onOpenSavedDshSession(result.savedDshSessionId!)}
          >
            已保存 · 打开 DSH
          </UiButton>
        ) : (
          <UiButton
            variant="primary"
            size="xs"
            icon={<ExternalOpenIcon size={12} />}
            loading={savingToDsh}
            disabled={result.status === 'running'}
            title="将本次截图与分析结果转为可见的 DSH 主会话继续处理"
            onClick={() => void onSaveToDsh()}
          >
            {savingToDsh ? '正在保存…' : '保存到 DSH 主会话'}
          </UiButton>
        )}
      </footer>
    </aside>
    </ResizablePanel>
  )
}
