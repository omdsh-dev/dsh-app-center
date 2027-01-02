/**
 * Unified Spotlight Floating Runner UI (`HotkeyRunnerOverlay`).
 *
 * Loaded inside `DSH App Center Helper.app` WKWebView at `/v1/ui/hotkey-runner`.
 * Handles all 4 states seamlessly in one calm, keyboard-first overlay:
 *   1. Permission Required (`permission_required`) — Screen Recording / Accessibility / Mic
 *   2. Spotlight Input (`awaiting_input`) — context strip (screenshots/clipboard/selection),
 *      auto-focused textarea, built-in voice recording with live mic level bars
 *   3. Running + Streaming Result + Multi-Turn Follow-up (`running` | `streaming` | `completed`)
 *      — sleek ~64px HUD toast with 2s auto-close (hover-paused) OR expanded Markdown card
 *      with step pills, copy, delegate to DSH main session, and in-place follow-up input
 *   4. Error State (`error`) — never silently disappears; Retry + Close
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type {
  HelperPermissionKind,
  HotkeyCollectedImage,
  HotkeyRunnerMessage,
  HotkeyRunnerStepState,
  HotkeyRunState,
} from '../shared/types'

export interface HotkeyRunnerBootConfig {
  runId: string
  token: string
  httpUrl: string
  theme?: 'light' | 'dark' | string
  lang?: 'zh' | 'en' | string
}

type Lang = 'zh' | 'en'
type VoiceState = 'idle' | 'recording' | 'transcribing'

const STRINGS = {
  zh: {
    systemScope: '系统通用',
    collecting: '正在收集上下文…',
    connecting: '正在连接…',
    close: '关闭',
    retry: '重试',
    cancel: '取消',
    copy: '一键复制',
    copied: '已复制 ✓',
    copyCode: '复制代码',
    delegate: '转入 DSH 主会话',
    delegating: '正在打开 DSH…',
    send: '运行',
    followupPlaceholder: '继续追问… Enter 发送',
    followupSend: '发送',
    inputPlaceholderEmpty: '输入你的需求，按 Enter 运行…',
    inputPlaceholderWithContext: '输入补充说明，或直接按 Enter 运行…',
    hintEnter: 'Enter 运行',
    hintNewline: 'Shift+Enter 换行',
    hintEsc: 'Esc 关闭',
    hintEscVoice: 'Esc 取消语音',
    hintCopy: '⌘C 复制',
    voiceStart: '语音输入',
    voiceStop: '点击停止并转写',
    voiceTranscribing: '转写中…',
    voiceEmpty: '未识别到语音内容',
    sourceScreen: '全屏截图',
    sourceRegion: '框选截图',
    sourceClipboardImg: '剪贴板图片',
    clipboardLabel: '剪贴板',
    selectionLabel: '选中文本',
    filesCount: (n: number) => `${n} 个文件`,
    removeItem: '移除',
    previewImage: '点击查看大图',
    runningDefault: '正在执行…',
    generating: '正在生成回复…',
    doneDefault: '执行完成',
    hudClosing: '2 秒后自动关闭',
    hudPaused: '已暂停自动关闭',
    errorTitle: '执行未能完成',
    permAutoCheck: '授权后自动检测…',
    permOpenSettings: '前往系统设置授权',
    permGrantedRetry: '已授权，重试',
    permTitles: {
      'screen-recording': '需要「屏幕录制」权限',
      accessibility: '需要「辅助功能」权限',
      microphone: '需要「麦克风」权限',
    } as Record<HelperPermissionKind, string>,
    permDescs: {
      'screen-recording':
        '请在系统设置中勾选「DSH App Center Helper」以启用截屏收集。仅需一次性授权，所有应用与快捷键共享。',
      accessibility:
        '请在系统设置中勾选「DSH App Center Helper」以读取当前选中的文本。仅需一次性授权，所有应用与快捷键共享。',
      microphone:
        '请在系统设置中允许「DSH App Center Helper」访问麦克风以使用全局语音输入。仅需一次性授权，所有应用共享。',
    } as Record<HelperPermissionKind, string>,
  },
  en: {
    systemScope: 'System',
    collecting: 'Collecting context…',
    connecting: 'Connecting…',
    close: 'Close',
    retry: 'Retry',
    cancel: 'Cancel',
    copy: 'Copy',
    copied: 'Copied ✓',
    copyCode: 'Copy',
    delegate: 'Open in DSH',
    delegating: 'Opening DSH…',
    send: 'Run',
    followupPlaceholder: 'Ask a follow-up… Press Enter',
    followupSend: 'Send',
    inputPlaceholderEmpty: 'Type your request, press Enter to run…',
    inputPlaceholderWithContext: 'Add instructions, or press Enter to run…',
    hintEnter: 'Enter to run',
    hintNewline: 'Shift+Enter newline',
    hintEsc: 'Esc close',
    hintEscVoice: 'Esc cancel voice',
    hintCopy: '⌘C copy',
    voiceStart: 'Voice input',
    voiceStop: 'Click to stop & transcribe',
    voiceTranscribing: 'Transcribing…',
    voiceEmpty: 'No speech detected',
    sourceScreen: 'Screen',
    sourceRegion: 'Region',
    sourceClipboardImg: 'Clipboard image',
    clipboardLabel: 'Clipboard',
    selectionLabel: 'Selection',
    filesCount: (n: number) => (n === 1 ? '1 file' : `${n} files`),
    removeItem: 'Remove',
    previewImage: 'Click to zoom',
    runningDefault: 'Running…',
    generating: 'Generating response…',
    doneDefault: 'Done',
    hudClosing: 'Closing automatically',
    hudPaused: 'Auto-close paused',
    errorTitle: 'Action could not complete',
    permAutoCheck: 'Detecting automatically…',
    permOpenSettings: 'Open System Settings',
    permGrantedRetry: 'Granted, Retry',
    permTitles: {
      'screen-recording': 'Screen Recording Permission Required',
      accessibility: 'Accessibility Permission Required',
      microphone: 'Microphone Permission Required',
    } as Record<HelperPermissionKind, string>,
    permDescs: {
      'screen-recording':
        'Enable "DSH App Center Helper" in System Settings to capture screenshots. One-time grant shared across all apps and hotkeys.',
      accessibility:
        'Enable "DSH App Center Helper" in System Settings to capture selected text. One-time grant shared across all apps and hotkeys.',
      microphone:
        'Allow "DSH App Center Helper" to access the microphone for global voice input. One-time grant shared across all apps.',
    } as Record<HelperPermissionKind, string>,
  },
} as const

function resolveLang(raw?: string): Lang {
  const normalized = (raw || '').trim().toLowerCase()
  if (normalized.startsWith('en')) return 'en'
  if (normalized.startsWith('zh')) return 'zh'
  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
  }
  return 'zh'
}

function formatShortcutMac(shortcut: string): string {
  if (!shortcut) return ''
  return shortcut
    .split('+')
    .map((part) => {
      const p = part.trim().toLowerCase()
      if (p === 'commandorcontrol' || p === 'cmdorctrl' || p === 'command' || p === 'cmd' || p === 'meta' || p === 'super') return '⌘'
      if (p === 'option' || p === 'opt' || p === 'alt') return '⌥'
      if (p === 'shift') return '⇧'
      if (p === 'control' || p === 'ctrl') return '⌃'
      if (p === 'space') return 'Space'
      if (p === 'return' || p === 'enter') return '↩'
      if (p === 'escape' || p === 'esc') return 'Esc'
      if (p.length === 1) return p.toUpperCase()
      return part.trim()
    })
    .join(' ')
}

function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

function truncateText(text: string, maxLen: number): string {
  const singleLine = text.replace(/\s+/g, ' ').trim()
  if (singleLine.length <= maxLen) return singleLine
  return `${singleLine.slice(0, maxLen - 1)}…`
}

function baseName(filePath: string): string {
  const cleaned = filePath.replace(/\/+$/, '')
  const idx = cleaned.lastIndexOf('/')
  return idx >= 0 ? cleaned.slice(idx + 1) : cleaned
}

/* ---------------- Compact Inline Icons (zero external deps) ---------------- */

function RunnerSpinner({ size = 14 }: { size?: number }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className="dsh-hr-spinner" aria-hidden="true">
      {rays.map((deg, idx) => (
        <line
          key={deg}
          x1={8}
          y1={2.1}
          x2={8}
          y2={4.3}
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          opacity={Number((0.18 + (idx / 11) * 0.82).toFixed(2))}
          transform={`rotate(${deg} 8 8)`}
        />
      ))}
    </svg>
  )
}

function IconClose({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5" stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" />
    </svg>
  )
}

function IconCheck({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.25 8.5l3.1 3.1 6.4-6.8" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconZap({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8.9 1.85L3.35 8.75h4.3L7.1 14.15l5.55-6.9h-4.3l.55-5.4z" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconShield({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.9l5 2v3.8c0 3.1-2.1 5.3-5 6.3-2.9-1-5-3.2-5-6.3V3.9l5-2z" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M8 5.6v2.8M8 10.7h.01" stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" />
    </svg>
  )
}

function IconAlert({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx={8} cy={8} r={6} stroke="currentColor" strokeWidth={1.4} />
      <path d="M8 5.1v3.4M8 10.9h.01" stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" />
    </svg>
  )
}

function IconMic({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x={5.75} y={2.25} width={4.5} height={7.5} rx={2.25} stroke="currentColor" strokeWidth={1.4} />
      <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

function IconCopy({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x={5.5} y={5.5} width={7.75} height={7.75} rx={1.6} stroke="currentColor" strokeWidth={1.35} />
      <path d="M10.5 5.5V4.25A1.5 1.5 0 0 0 9 2.75H4.25a1.5 1.5 0 0 0-1.5 1.5V9a1.5 1.5 0 0 0 1.5 1.5H5.5" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
    </svg>
  )
}

function IconExternal({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6.5 3.5H4A1.5 1.5 0 0 0 2.5 5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconReturn({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M12.75 3.5v3.25A2.25 2.25 0 0 1 10.5 9H3.75M6.5 6.25L3.5 9l3 2.75" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconClipboard({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x={3.25} y={3.5} width={9.5} height={10.5} rx={1.6} stroke="currentColor" strokeWidth={1.35} />
      <path d="M6 2.5h4a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H6a.75.75 0 0 1-.75-.75v-1A.75.75 0 0 1 6 2.5z" fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.2} />
    </svg>
  )
}

function IconSelection({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 4h10M3 8h7M3 12h8.5" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" />
    </svg>
  )
}

function IconRetry({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 8a5 5 0 1 1-1.35-3.42M13 2.75v2.75h-2.75" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---------------- Lightweight Zero-Dependency Markdown Renderer ---------------- */

function renderInlineMarkdown(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const tokenRe =
    /(`[^`\n]+`|\*\*[^*\n]+?\*\*|__[^_\n]+?__|~~[^~\n]+?~~|\*[^*\n]+?\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let idx = 0

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    const k = `${keyPrefix}-${idx++}`
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(<code key={k}>{token.slice(1, -1)}</code>)
    } else if (
      (token.startsWith('**') && token.endsWith('**')) ||
      (token.startsWith('__') && token.endsWith('__'))
    ) {
      nodes.push(<strong key={k}>{renderInlineMarkdown(token.slice(2, -2), k)}</strong>)
    } else if (token.startsWith('~~') && token.endsWith('~~')) {
      nodes.push(<del key={k}>{renderInlineMarkdown(token.slice(2, -2), k)}</del>)
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={k}>{renderInlineMarkdown(token.slice(1, -1), k)}</em>)
    } else if (match[2] !== undefined && match[3] !== undefined) {
      nodes.push(
        <a key={k} href={match[3]} target="_blank" rel="noreferrer noopener">
          {match[2]}
        </a>,
      )
    } else {
      nodes.push(token)
    }
    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

interface MarkdownBlockProps {
  content: string
  streaming?: boolean
  onCopyCode: (code: string) => Promise<void>
  copyCodeLabel: string
  copiedLabel: string
}

function CodeBlockView({
  lang,
  code,
  onCopyCode,
  copyCodeLabel,
  copiedLabel,
}: {
  lang: string
  code: string
  onCopyCode: (code: string) => Promise<void>
  copyCodeLabel: string
  copiedLabel: string
}) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = () => {
    void onCopyCode(code).then(() => {
      setCopied(true)
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="dsh-hr-code-wrap" data-dsh-selectable="">
      <div className="dsh-hr-code-head">
        <span className="dsh-hr-code-lang">{lang || 'code'}</span>
        <button
          type="button"
          className="dsh-hr-code-copy"
          data-dsh-no-drag=""
          onClick={handleCopy}
        >
          {copied ? <IconCheck size={11} /> : <IconCopy size={11} />}
          <span>{copied ? copiedLabel : copyCodeLabel}</span>
        </button>
      </div>
      <pre className="dsh-hr-code-pre">
        <code className="dsh-hr-code-block-content">{code}</code>
      </pre>
    </div>
  )
}

function MarkdownView({
  content,
  streaming,
  onCopyCode,
  copyCodeLabel,
  copiedLabel,
}: MarkdownBlockProps) {
  const blocks = useMemo(() => {
    const lines = content.replace(/\r\n/g, '\n').split('\n')
    const result: React.ReactNode[] = []
    let i = 0
    let blockKey = 0

    const isBlockStart = (line: string): boolean => {
      const trimmed = line.trim()
      if (!trimmed) return true
      if (/^```/.test(trimmed)) return true
      if (/^#{1,4}\s+/.test(trimmed)) return true
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) return true
      if (/^>\s?/.test(trimmed)) return true
      if (/^[-*•]\s+/.test(trimmed)) return true
      if (/^\d+\.\s+/.test(trimmed)) return true
      return false
    }

    while (i < lines.length) {
      const line = lines[i] ?? ''
      const trimmed = line.trim()

      if (!trimmed) {
        i += 1
        continue
      }

      // Fenced code block (handles unclosed block gracefully while streaming)
      const fenceMatch = /^```([^\s`]*)/.exec(trimmed)
      if (fenceMatch) {
        const lang = fenceMatch[1] || ''
        i += 1
        const codeLines: string[] = []
        while (i < lines.length && !/^```\s*$/.test((lines[i] ?? '').trim())) {
          codeLines.push(lines[i] ?? '')
          i += 1
        }
        if (i < lines.length && /^```\s*$/.test((lines[i] ?? '').trim())) {
          i += 1
        }
        const key = `code-${blockKey++}`
        result.push(
          <CodeBlockView
            key={key}
            lang={lang}
            code={codeLines.join('\n')}
            onCopyCode={onCopyCode}
            copyCodeLabel={copyCodeLabel}
            copiedLabel={copiedLabel}
          />,
        )
        continue
      }

      // Headings h1-h4
      const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
      if (headingMatch) {
        const level = headingMatch[1].length
        const headingText = headingMatch[2]
        const key = `h-${blockKey++}`
        const children = renderInlineMarkdown(headingText, key)
        if (level === 1) result.push(<h1 key={key}>{children}</h1>)
        else if (level === 2) result.push(<h2 key={key}>{children}</h2>)
        else if (level === 3) result.push(<h3 key={key}>{children}</h3>)
        else result.push(<h4 key={key}>{children}</h4>)
        i += 1
        continue
      }

      // Horizontal rule
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        result.push(<hr key={`hr-${blockKey++}`} />)
        i += 1
        continue
      }

      // Blockquote (neutral card box — no left accent bar)
      if (/^>\s?/.test(trimmed)) {
        const quoteLines: string[] = []
        while (i < lines.length && /^>\s?/.test((lines[i] ?? '').trim())) {
          quoteLines.push((lines[i] ?? '').trim().replace(/^>\s?/, ''))
          i += 1
        }
        const key = `bq-${blockKey++}`
        result.push(
          <blockquote key={key}>
            <p>{renderInlineMarkdown(quoteLines.join(' '), key)}</p>
          </blockquote>,
        )
        continue
      }

      // Basic GFM table
      if (
        trimmed.includes('|') &&
        i + 1 < lines.length &&
        /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1] ?? '')
      ) {
        const splitRow = (row: string) =>
          row
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim())
        const headers = splitRow(trimmed)
        i += 2
        const rows: string[][] = []
        while (i < lines.length && (lines[i] ?? '').includes('|') && (lines[i] ?? '').trim() !== '') {
          rows.push(splitRow(lines[i] ?? ''))
          i += 1
        }
        const key = `tbl-${blockKey++}`
        result.push(
          <table key={key}>
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={`${key}-h-${ci}`}>{renderInlineMarkdown(h, `${key}-h-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={`${key}-r-${ri}`}>
                  {headers.map((_, ci) => (
                    <td key={`${key}-c-${ri}-${ci}`}>
                      {renderInlineMarkdown(r[ci] ?? '', `${key}-c-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>,
        )
        continue
      }

      // Unordered list
      if (/^[-*•]\s+/.test(trimmed)) {
        const items: string[] = []
        while (i < lines.length && /^[-*•]\s+/.test((lines[i] ?? '').trim())) {
          items.push((lines[i] ?? '').trim().replace(/^[-*•]\s+/, ''))
          i += 1
        }
        const key = `ul-${blockKey++}`
        result.push(
          <ul key={key}>
            {items.map((item, li) => (
              <li key={`${key}-${li}`}>{renderInlineMarkdown(item, `${key}-${li}`)}</li>
            ))}
          </ul>,
        )
        continue
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items: string[] = []
        while (i < lines.length && /^\d+\.\s+/.test((lines[i] ?? '').trim())) {
          items.push((lines[i] ?? '').trim().replace(/^\d+\.\s+/, ''))
          i += 1
        }
        const key = `ol-${blockKey++}`
        result.push(
          <ol key={key}>
            {items.map((item, li) => (
              <li key={`${key}-${li}`}>{renderInlineMarkdown(item, `${key}-${li}`)}</li>
            ))}
          </ol>,
        )
        continue
      }

      // Paragraph (collect consecutive non-block lines)
      const paraLines: string[] = [line]
      i += 1
      while (i < lines.length && !isBlockStart(lines[i] ?? '')) {
        paraLines.push(lines[i] ?? '')
        i += 1
      }
      const key = `p-${blockKey++}`
      result.push(
        <p key={key}>
          {paraLines.map((pl, pi) => (
            <React.Fragment key={`${key}-l-${pi}`}>
              {pi > 0 && <br />}
              {renderInlineMarkdown(pl, `${key}-l-${pi}`)}
            </React.Fragment>
          ))}
        </p>,
      )
    }

    return result
  }, [content, onCopyCode, copyCodeLabel, copiedLabel])

  return (
    <div className="dsh-hr-md" data-dsh-selectable="">
      {blocks}
      {streaming && <span className="dsh-hr-stream-cursor" aria-hidden="true" />}
    </div>
  )
}

/* ---------------- Main Overlay Component ---------------- */

export function HotkeyRunnerOverlay({ config }: { config: HotkeyRunnerBootConfig }) {
  const lang = useMemo(() => resolveLang(config.lang), [config.lang])
  const s = STRINGS[lang]

  const [state, setState] = useState<HotkeyRunState | null>(null)
  const [connectError, setConnectError] = useState<string | null>(null)

  // Input mode local state
  const [inputText, setInputText] = useState('')
  const [removedImages, setRemovedImages] = useState<Set<number>>(() => new Set())
  const [clearedClipboard, setClearedClipboard] = useState(false)
  const [clearedSelection, setClearedSelection] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [inlineError, setInlineError] = useState<string | null>(null)
  const [previewImg, setPreviewImg] = useState<HotkeyCollectedImage | null>(null)

  // Voice recording state
  const [voiceState, setVoiceState] = useState<VoiceState>('idle')
  const [voiceLevel, setVoiceLevel] = useState(0)
  const [voiceDurationMs, setVoiceDurationMs] = useState(0)

  // Result / follow-up / HUD actions state
  const [copiedResult, setCopiedResult] = useState(false)
  const [delegating, setDelegating] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [followupText, setFollowupText] = useState('')
  const [sendingFollowup, setSendingFollowup] = useState(false)
  const [hudHovered, setHudHovered] = useState(false)
  const [hudPinned, setHudPinned] = useState(false)

  // Refs
  const rootRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const followupInputRef = useRef<HTMLInputElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const stickToBottomRef = useRef(true)
  const seededTextRunRef = useRef<string | null>(null)
  const autoRecordedRunRef = useRef<string | null>(null)
  const voiceStateRef = useRef<VoiceState>('idle')
  const voiceTargetRef = useRef<'main' | 'followup'>('main')
  const closingRef = useRef(false)
  const permPollingRef = useRef(false)
  const lastResizeHeightRef = useRef<number>(0)
  const lastResizeAtRef = useRef<number>(0)
  const resizeTimerRef = useRef<number | undefined>(undefined)
  const copyTimerRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    voiceStateRef.current = voiceState
  }, [voiceState])

  // Apply explicit theme attribute on documentElement if provided
  useEffect(() => {
    const raw = (config.theme || '').trim().toLowerCase()
    if (raw === 'dark' || raw === 'light') {
      document.documentElement.setAttribute('data-theme', raw)
    }
  }, [config.theme])

  const apiBase = useMemo(() => {
    const base = (config.httpUrl || window.location.origin).replace(/\/+$/, '')
    return `${base}/v1/hotkey-runner/${encodeURIComponent(config.runId)}`
  }, [config.httpUrl, config.runId])

  const runnerFetch = useCallback(
    async <T = Record<string, unknown>>(path: string, init?: RequestInit): Promise<T> => {
      const headers = new Headers(init?.headers || {})
      if (config.token) {
        headers.set('X-DSH-Runner-Token', config.token)
      }
      if (init?.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
      }
      const res = await fetch(`${apiBase}${path}`, { ...init, headers })
      const data = (await res.json().catch(() => ({}))) as T & { error?: string }
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`)
      }
      return data
    },
    [apiBase, config.token],
  )

  const handleClose = useCallback(async () => {
    if (closingRef.current) return
    closingRef.current = true
    if (voiceStateRef.current === 'recording') {
      void runnerFetch('/voice/cancel', { method: 'POST', body: '{}' }).catch(() => {})
    }
    try {
      await runnerFetch('/close', { method: 'POST', body: '{}' })
    } catch {
      closingRef.current = false
    }
  }, [runnerFetch])

  // Initial fetch + SSE live subscription (with gentle fallback polling if SSE drops)
  useEffect(() => {
    let disposed = false
    let pollTimer: number | undefined
    let es: EventSource | null = null

    const applyState = (next: HotkeyRunState) => {
      if (disposed) return
      setState(next)
      setConnectError(null)
    }

    const fetchOnce = async () => {
      try {
        const res = await runnerFetch<{ ok: boolean; state: HotkeyRunState }>('')
        if (res?.state) applyState(res.state)
      } catch (err) {
        if (!disposed) {
          setConnectError(err instanceof Error ? err.message : String(err))
        }
      }
    }

    void fetchOnce()

    const sseUrl = `${apiBase}/events${config.token ? `?token=${encodeURIComponent(config.token)}` : ''}`
    try {
      es = new EventSource(sseUrl)
      es.addEventListener('state', (ev) => {
        try {
          const parsed = JSON.parse((ev as MessageEvent<string>).data) as HotkeyRunState
          if (parsed && typeof parsed.runId === 'string') {
            applyState(parsed)
          }
        } catch {
          // ignore malformed chunk
        }
      })
      es.addEventListener('closed', () => {
        es?.close()
      })
      es.onerror = () => {
        if (!disposed && pollTimer === undefined) {
          pollTimer = window.setInterval(() => {
            void fetchOnce()
          }, 1200)
        }
      }
      es.onopen = () => {
        if (pollTimer !== undefined) {
          window.clearInterval(pollTimer)
          pollTimer = undefined
        }
      }
    } catch {
      pollTimer = window.setInterval(() => {
        void fetchOnce()
      }, 1200)
    }

    return () => {
      disposed = true
      es?.close()
      if (pollTimer !== undefined) window.clearInterval(pollTimer)
    }
  }, [apiBase, config.token, runnerFetch])

  // Seed initial textarea text once per runId if pre-collected
  useEffect(() => {
    if (!state) return
    if (seededTextRunRef.current !== state.runId) {
      seededTextRunRef.current = state.runId
      setRemovedImages(new Set())
      setClearedClipboard(false)
      setClearedSelection(false)
      setInlineError(null)
      setPreviewImg(null)
      if (state.collected?.text) {
        setInputText(state.collected.text)
      }
    }
  }, [state])

  // Auto-focus Spotlight textarea when entering awaiting_input
  useEffect(() => {
    if (state?.status !== 'awaiting_input') return
    const raf = window.requestAnimationFrame(() => {
      const el = textareaRef.current
      if (el) {
        el.focus()
        const len = el.value.length
        el.setSelectionRange(len, len)
      }
    })
    return () => window.cancelAnimationFrame(raf)
  }, [state?.status, state?.runId])

  // Auto-resize textarea height cleanly (up to 5 lines / 124px)
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(124, Math.max(24, el.scrollHeight))}px`
  }, [inputText, state?.status])

  // Auto-measure container height via ResizeObserver -> POST /resize (throttled/debounced)
  const sendResize = useCallback(
    (rawHeight: number, force = false) => {
      const clamped = Math.max(64, Math.min(560, Math.ceil(rawHeight)))
      if (!force && Math.abs(clamped - lastResizeHeightRef.current) < 2) return

      const dispatch = () => {
        lastResizeHeightRef.current = clamped
        lastResizeAtRef.current = Date.now()
        void runnerFetch('/resize', {
          method: 'POST',
          body: JSON.stringify({ height: clamped, animate: true }),
        }).catch(() => {})
      }

      if (resizeTimerRef.current !== undefined) {
        window.clearTimeout(resizeTimerRef.current)
        resizeTimerRef.current = undefined
      }

      const elapsed = Date.now() - lastResizeAtRef.current
      if (force || elapsed >= 65) {
        dispatch()
      } else {
        resizeTimerRef.current = window.setTimeout(dispatch, 65 - elapsed)
      }
    },
    [runnerFetch],
  )

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const measure = (force = false) => {
      const h = previewImg ? 480 : node.getBoundingClientRect().height
      if (h > 0) sendResize(h, force)
    }
    measure(Boolean(previewImg))
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => measure(false))
    ro.observe(node)
    return () => {
      ro.disconnect()
      if (resizeTimerRef.current !== undefined) window.clearTimeout(resizeTimerRef.current)
    }
  }, [sendResize, previewImg])

  // Voice recording helpers (Start / Poll level / Stop / Cancel)
  const stopVoiceRecording = useCallback(async () => {
    if (voiceStateRef.current !== 'recording') return
    setVoiceState('transcribing')
    setVoiceLevel(0)
    try {
      const res = await runnerFetch<{ ok: boolean; text?: string }>('/voice/stop', {
        method: 'POST',
        body: '{}',
      })
      const transcript = (res.text || '').trim()
      if (transcript) {
        if (voiceTargetRef.current === 'followup') {
          setFollowupText((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript))
          window.requestAnimationFrame(() => followupInputRef.current?.focus())
        } else {
          setInputText((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript))
          window.requestAnimationFrame(() => {
            const el = textareaRef.current
            if (el) {
              el.focus()
              const len = el.value.length
              el.setSelectionRange(len, len)
            }
          })
        }
        setInlineError(null)
      } else {
        setInlineError(s.voiceEmpty)
      }
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    } finally {
      setVoiceState('idle')
      setVoiceDurationMs(0)
    }
  }, [runnerFetch, s.voiceEmpty])

  const cancelVoiceRecording = useCallback(async () => {
    if (voiceStateRef.current !== 'recording') return
    setVoiceState('idle')
    setVoiceLevel(0)
    setVoiceDurationMs(0)
    try {
      await runnerFetch('/voice/cancel', { method: 'POST', body: '{}' })
    } catch {
      // ignore
    }
  }, [runnerFetch])

  const startVoiceRecording = useCallback(
    async (target: 'main' | 'followup' = 'main') => {
      if (voiceStateRef.current !== 'idle') return
      voiceTargetRef.current = target
      setInlineError(null)
      setVoiceLevel(0.12)
      setVoiceDurationMs(0)
      setVoiceState('recording')
      try {
        await runnerFetch('/voice/start', { method: 'POST', body: '{}' })
      } catch (err) {
        setVoiceState('idle')
        setVoiceLevel(0)
        setInlineError(err instanceof Error ? err.message : String(err))
      }
    },
    [runnerFetch],
  )

  // Poll live mic level while recording
  useEffect(() => {
    if (voiceState !== 'recording') return
    let active = true
    const id = window.setInterval(() => {
      void runnerFetch<{ ok: boolean; recording: boolean; level: number; durationMs: number }>(
        '/voice/level',
      )
        .then((res) => {
          if (!active) return
          if (typeof res.level === 'number') {
            setVoiceLevel(Math.max(0, Math.min(1, res.level)))
          }
          if (typeof res.durationMs === 'number') {
            setVoiceDurationMs(res.durationMs)
          }
          if (res.recording === false && voiceStateRef.current === 'recording') {
            void stopVoiceRecording()
          }
        })
        .catch(() => {})
    }, 90)
    return () => {
      active = false
      window.clearInterval(id)
    }
  }, [voiceState, runnerFetch, stopVoiceRecording])

  // Auto-record voice on mount when `autoRecordVoice === true`
  useEffect(() => {
    if (
      state &&
      state.status === 'awaiting_input' &&
      state.autoRecordVoice === true &&
      autoRecordedRunRef.current !== state.runId
    ) {
      autoRecordedRunRef.current = state.runId
      void startVoiceRecording('main')
    }
  }, [state, startVoiceRecording])

  // Permission required: gentle 2s auto-poll so toggling in System Settings advances smoothly
  useEffect(() => {
    if (state?.status !== 'permission_required') return
    const id = window.setInterval(() => {
      if (permPollingRef.current) return
      permPollingRef.current = true
      void runnerFetch<{ ok: boolean; state?: HotkeyRunState }>('/retry', {
        method: 'POST',
        body: '{}',
      })
        .then((res) => {
          if (res?.state) setState(res.state)
        })
        .catch(() => {})
        .finally(() => {
          permPollingRef.current = false
        })
    }, 2000)
    return () => window.clearInterval(id)
  }, [state?.status, runnerFetch])

  // Compact HUD: auto-close 2000ms after completion (cancelled if user hovers or interacts)
  useEffect(() => {
    if (!state || !state.hudMode || state.status !== 'completed' || hudHovered || hudPinned) {
      return
    }
    const timer = window.setTimeout(() => {
      void handleClose()
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [state?.hudMode, state?.status, hudHovered, hudPinned, handleClose])

  // Compute latest assistant text for copy & display
  const latestCopyText = useMemo(() => {
    if (!state) return ''
    for (let i = state.messages.length - 1; i >= 0; i -= 1) {
      const m = state.messages[i]
      if (m && m.role === 'assistant' && m.text.trim()) {
        return m.text
      }
    }
    return state.outputText || state.summaryText || ''
  }, [state])

  const copyTextViaBridge = useCallback(
    async (text: string) => {
      await runnerFetch('/copy', {
        method: 'POST',
        body: JSON.stringify({ text }),
      })
    },
    [runnerFetch],
  )

  const handleCopyResult = useCallback(async () => {
    if (!latestCopyText.trim()) return
    try {
      await copyTextViaBridge(latestCopyText)
      setCopiedResult(true)
      if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopiedResult(false), 1500)
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    }
  }, [copyTextViaBridge, latestCopyText])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  // Global keyboard shortcuts: Esc & Cmd+C
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (previewImg) {
          setPreviewImg(null)
          return
        }
        if (voiceStateRef.current === 'recording') {
          void cancelVoiceRecording()
          return
        }
        void handleClose()
        return
      }

      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'c') {
        const active = document.activeElement
        const inInput =
          active instanceof HTMLInputElement ||
          active instanceof HTMLTextAreaElement ||
          (active instanceof HTMLElement && active.isContentEditable)
        if (inInput) return
        const selected = window.getSelection()?.toString() ?? ''
        if (selected.length > 0) return
        if (latestCopyText.trim()) {
          e.preventDefault()
          void handleCopyResult()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewImg, cancelVoiceRecording, handleClose, latestCopyText, handleCopyResult])

  // Smart auto-scroll for streaming result viewport
  const handleResultScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    stickToBottomRef.current = distFromBottom < 44
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el || !stickToBottomRef.current) return
    el.scrollTop = el.scrollHeight
  }, [state?.outputText, state?.messages, state?.status])

  // Action handlers
  const handleSubmitInput = useCallback(async () => {
    if (submitting || voiceState !== 'idle') return
    setSubmitting(true)
    setInlineError(null)
    try {
      const res = await runnerFetch<{ ok: boolean; state?: HotkeyRunState }>('/submit', {
        method: 'POST',
        body: JSON.stringify({
          text: inputText.trim(),
          removeImageIndexes: Array.from(removedImages),
          clearClipboard: clearedClipboard,
          clearSelection: clearedSelection,
        }),
      })
      if (res?.state) setState(res.state)
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }, [submitting, voiceState, runnerFetch, inputText, removedImages, clearedClipboard, clearedSelection])

  const handleSendFollowup = useCallback(async () => {
    const text = followupText.trim()
    if (!text || sendingFollowup || voiceState !== 'idle') return
    setSendingFollowup(true)
    setInlineError(null)
    stickToBottomRef.current = true
    try {
      const res = await runnerFetch<{ ok: boolean; state?: HotkeyRunState }>('/followup', {
        method: 'POST',
        body: JSON.stringify({ text }),
      })
      setFollowupText('')
      if (res?.state) setState(res.state)
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    } finally {
      setSendingFollowup(false)
    }
  }, [followupText, sendingFollowup, voiceState, runnerFetch])

  const handleDelegate = useCallback(async () => {
    if (delegating) return
    setDelegating(true)
    setInlineError(null)
    try {
      await runnerFetch('/delegate', {
        method: 'POST',
        body: JSON.stringify({}),
      })
      void handleClose()
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
      setDelegating(false)
    }
  }, [delegating, runnerFetch, handleClose])

  const handleRetry = useCallback(async () => {
    if (retrying) return
    setRetrying(true)
    setInlineError(null)
    try {
      const res = await runnerFetch<{ ok: boolean; state?: HotkeyRunState }>('/retry', {
        method: 'POST',
        body: '{}',
      })
      if (res?.state) setState(res.state)
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    } finally {
      setRetrying(false)
    }
  }, [retrying, runnerFetch])

  const handleOpenPermission = useCallback(async () => {
    const perm = state?.missingPermission
    try {
      await runnerFetch('/permission/open', {
        method: 'POST',
        body: JSON.stringify(perm ? { permission: perm } : {}),
      })
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err))
    }
  }, [runnerFetch, state?.missingPermission])

  // Derived view data
  const visibleImages = useMemo(() => {
    if (!state?.collected?.images) return []
    return state.collected.images.filter((img) => !removedImages.has(img.index))
  }, [state?.collected?.images, removedImages])

  const visibleClipboard = useMemo(() => {
    if (clearedClipboard || !state?.collected?.clipboard) return null
    const cb = state.collected.clipboard
    if (cb.kind === 'empty') return null
    // If clipboard only contains an image that is already shown in visibleImages, don't duplicate chip
    if (cb.kind === 'image' && !cb.text && (!cb.files || cb.files.length === 0)) {
      const hasClipboardImg = visibleImages.some((img) => img.source === 'clipboard')
      if (hasClipboardImg) return null
    }
    return cb
  }, [clearedClipboard, state?.collected?.clipboard, visibleImages])

  const visibleSelection = useMemo(() => {
    if (clearedSelection) return ''
    return (state?.collected?.selection || '').trim()
  }, [clearedSelection, state?.collected?.selection])

  const hasContextStrip =
    visibleImages.length > 0 || Boolean(visibleClipboard) || visibleSelection.length > 0

  const renderVoiceBars = () => {
    const level = Math.max(0.08, voiceLevel)
    const scales = [0.65, 1.0, 0.82, 0.55]
    return (
      <span className="dsh-hr-voice-bars" aria-hidden="true">
        {scales.map((factor, idx) => {
          const px = Math.max(4, Math.min(14, Math.round(4 + level * 10 * factor)))
          return <span key={idx} className="dsh-hr-voice-bar" style={{ height: `${px}px` }} />
        })}
      </span>
    )
  }

  const renderStepsBar = (steps: HotkeyRunnerStepState[]) => {
    if (steps.length <= 1 && state?.status !== 'running') return null
    if (steps.length === 0) return null
    return (
      <div className="dsh-hr-steps-bar">
        {steps.map((step, idx) => (
          <React.Fragment key={`${step.index}-${step.kind}`}>
            {idx > 0 && <span className="dsh-hr-step-sep">›</span>}
            <span className="dsh-hr-step-pill" data-status={step.status} title={step.error || step.summary || step.label}>
              {step.status === 'running' ? (
                <RunnerSpinner size={11} />
              ) : step.status === 'done' ? (
                <span className="dsh-hr-step-check">
                  <IconCheck size={11} />
                </span>
              ) : step.status === 'error' ? (
                <IconAlert size={11} />
              ) : (
                <span className="dsh-hr-step-dot" />
              )}
              <span className="dsh-hr-step-label">{step.label}</span>
            </span>
          </React.Fragment>
        ))}
      </div>
    )
  }

  const renderConversationContent = (run: HotkeyRunState) => {
    const messages = run.messages ?? []
    const isStreaming = run.status === 'streaming'
    const isRunning = run.status === 'running'

    // Build visible turns: skip the very first user turn if it is single-turn to keep Spotlight clean;
    // when multi-turn follow-ups exist, show user follow-up turns clearly!
    const assistantCount = messages.filter((m) => m.role === 'assistant').length
    const hasMultiTurn = assistantCount > 1 || messages.filter((m) => m.role === 'user').length > 1
    const displayMessages: HotkeyRunnerMessage[] = []
    let skippedInitialUser = false
    for (const msg of messages) {
      if (msg.role === 'user' && !skippedInitialUser) {
        skippedInitialUser = true
        if (!hasMultiTurn) continue
        // In multi-turn, still skip the initial auto-generated prompt if it's only the first turn before follow-ups
        continue
      }
      displayMessages.push(msg)
    }

    const hasMessageText = displayMessages.some((m) => m.text.trim().length > 0)
    const fallbackOutput = run.outputText || ''

    if (!hasMessageText && !fallbackOutput.trim()) {
      const activeStep = run.steps.find((st) => st.status === 'running')
      return (
        <div className="dsh-hr-running-placeholder">
          <RunnerSpinner size={14} />
          <span>{activeStep?.label || (isStreaming ? s.generating : s.runningDefault)}</span>
        </div>
      )
    }

    if (hasMessageText) {
      return (
        <div className="dsh-hr-thread">
          {displayMessages.map((msg, idx) => {
            const isLast = idx === displayMessages.length - 1
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="dsh-hr-turn-user" data-dsh-selectable="">
                  {msg.text}
                </div>
              )
            }
            return (
              <div key={msg.id} className="dsh-hr-turn-assistant">
                <MarkdownView
                  content={msg.text}
                  streaming={Boolean(msg.streaming || (isLast && isStreaming))}
                  onCopyCode={copyTextViaBridge}
                  copyCodeLabel={s.copyCode}
                  copiedLabel={s.copied}
                />
              </div>
            )
          })}
          {isRunning && (
            <div className="dsh-hr-running-placeholder">
              <RunnerSpinner size={13} />
              <span>{s.generating}</span>
            </div>
          )}
        </div>
      )
    }

    return (
      <MarkdownView
        content={fallbackOutput}
        streaming={isStreaming}
        onCopyCode={copyTextViaBridge}
        copyCodeLabel={s.copyCode}
        copiedLabel={s.copied}
      />
    )
  }

  // ---- Initial loading / connection error ----
  if (!state) {
    return (
      <div className="dsh-hr-root" ref={rootRef}>
        <div className="dsh-hr-card" data-hud="true">
          {connectError ? (
            <div className="dsh-hr-error-body">
              <div className="dsh-hr-error-head">
                <span className="dsh-hr-error-icon">
                  <IconAlert size={15} />
                </span>
                <div className="dsh-hr-error-text">
                  <p className="dsh-hr-error-title">{s.errorTitle}</p>
                  <p className="dsh-hr-error-msg">{connectError}</p>
                </div>
              </div>
              <div className="dsh-hr-error-actions">
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-secondary dsh-hr-btn-sm"
                  data-dsh-no-drag=""
                  onClick={() => void handleClose()}
                >
                  {s.close}
                </button>
              </div>
            </div>
          ) : (
            <div className="dsh-hr-hud" data-dsh-drag="">
              <div className="dsh-hr-hud-main">
                <span className="dsh-hr-hud-status-icon">
                  <RunnerSpinner size={13} />
                </span>
                <div className="dsh-hr-hud-copy">
                  <span className="dsh-hr-hud-title">{s.connecting}</span>
                </div>
              </div>
              <button
                type="button"
                className="dsh-hr-icon-btn"
                data-dsh-no-drag=""
                aria-label={s.close}
                onClick={() => void handleClose()}
              >
                <IconClose size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  const shortcutDisplay = formatShortcutMac(state.shortcut)
  const activeStep = state.steps.find((st) => st.status === 'running')
  const lastDoneStep = [...state.steps].reverse().find((st) => st.status === 'done')

  // ---- State 0: Collecting pre-inputs ----
  if (state.status === 'collecting') {
    return (
      <div className="dsh-hr-root" ref={rootRef}>
        <div className="dsh-hr-card" data-hud="true">
          <div className="dsh-hr-hud" data-dsh-drag="">
            <div className="dsh-hr-hud-main">
              <span className="dsh-hr-hud-status-icon">
                <RunnerSpinner size={13} />
              </span>
              <div className="dsh-hr-hud-copy">
                <span className="dsh-hr-hud-title">{state.bindingLabel || s.collecting}</span>
                <span className="dsh-hr-hud-sub">{s.collecting}</span>
              </div>
            </div>
            <div className="dsh-hr-hud-actions">
              {shortcutDisplay && <span className="dsh-hr-kbd">{shortcutDisplay}</span>}
              <button
                type="button"
                className="dsh-hr-icon-btn"
                data-dsh-no-drag=""
                aria-label={s.close}
                onClick={() => void handleClose()}
              >
                <IconClose size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ---- State 3a: Compact HUD Mode (background-only actions) ----
  if (
    state.hudMode &&
    (state.status === 'running' || state.status === 'streaming' || state.status === 'completed')
  ) {
    const isDone = state.status === 'completed'
    const hudTitle = isDone
      ? state.summaryText ||
        lastDoneStep?.summary ||
        (state.outputText ? truncateText(state.outputText, 80) : '') ||
        s.doneDefault
      : activeStep?.label || state.bindingLabel || s.runningDefault
    const hudSub = isDone
      ? hudHovered || hudPinned
        ? s.hudPaused
        : s.hudClosing
      : state.steps.length > 1
        ? `${state.steps.filter((st) => st.status === 'done').length + 1}/${state.steps.length}`
        : state.bindingLabel

    return (
      <div className="dsh-hr-root" ref={rootRef}>
        <div
          className="dsh-hr-card"
          data-hud="true"
          onMouseEnter={() => setHudHovered(true)}
          onMouseLeave={() => setHudHovered(false)}
          onPointerDown={() => setHudPinned(true)}
          onFocusCapture={() => setHudPinned(true)}
        >
          <div className="dsh-hr-hud" data-dsh-drag="">
            <div className="dsh-hr-hud-main">
              <span className="dsh-hr-hud-status-icon" data-state={isDone ? 'completed' : 'running'}>
                {isDone ? <IconCheck size={13} /> : <RunnerSpinner size={13} />}
              </span>
              <div className="dsh-hr-hud-copy">
                <span className="dsh-hr-hud-title">{hudTitle}</span>
                {hudSub && <span className="dsh-hr-hud-sub dsh-hr-num">{hudSub}</span>}
              </div>
            </div>
            <div className="dsh-hr-hud-actions">
              <button
                type="button"
                className="dsh-hr-icon-btn"
                data-dsh-no-drag=""
                aria-label={s.close}
                title={`${s.close} (Esc)`}
                onClick={() => void handleClose()}
              >
                <IconClose size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Determine header tone for standard card states
  const headerTone =
    state.status === 'permission_required'
      ? 'warn'
      : state.status === 'error'
        ? 'danger'
        : state.status === 'completed'
          ? 'success'
          : 'accent'

  const hasPriorOutput =
    Boolean(state.outputText.trim()) ||
    state.messages.some((m) => m.role === 'assistant' && m.text.trim().length > 0)

  return (
    <div className="dsh-hr-root" ref={rootRef}>
      <div className="dsh-hr-card">
        {/* Top Drag-Friendly Header */}
        <header className="dsh-hr-header" data-dsh-drag="">
          <div className="dsh-hr-header-left">
            <span className="dsh-hr-badge-icon" data-tone={headerTone}>
              {state.status === 'running' || state.status === 'streaming' ? (
                <RunnerSpinner size={12} />
              ) : state.status === 'completed' ? (
                <IconCheck size={12} />
              ) : state.status === 'error' ? (
                <IconAlert size={12} />
              ) : state.status === 'permission_required' ? (
                <IconShield size={12} />
              ) : (
                <IconZap size={12} />
              )}
            </span>
            <span className="dsh-hr-label" title={state.bindingLabel}>
              {state.bindingLabel}
            </span>
            {state.scope === 'system' && <span className="dsh-hr-scope-pill">{s.systemScope}</span>}
          </div>
          <div className="dsh-hr-header-right">
            {shortcutDisplay && <span className="dsh-hr-kbd">{shortcutDisplay}</span>}
            <button
              type="button"
              className="dsh-hr-icon-btn"
              data-dsh-no-drag=""
              aria-label={s.close}
              title={`${s.close} (Esc)`}
              onClick={() => void handleClose()}
            >
              <IconClose size={13} />
            </button>
          </div>
        </header>

        {/* ---- State 1: Permission Required ---- */}
        {state.status === 'permission_required' && (
          <div className="dsh-hr-perm-body">
            <div className="dsh-hr-perm-head">
              <span className="dsh-hr-perm-icon">
                <IconShield size={17} />
              </span>
              <div className="dsh-hr-perm-text">
                <h2 className="dsh-hr-perm-title">
                  {s.permTitles[state.missingPermission ?? 'screen-recording']}
                </h2>
                <p className="dsh-hr-perm-desc">
                  {s.permDescs[state.missingPermission ?? 'screen-recording']}
                </p>
              </div>
            </div>
            {inlineError && (
              <div className="dsh-hr-inline-notice" role="alert">
                <span>{inlineError}</span>
              </div>
            )}
            <div className="dsh-hr-perm-foot">
              <span className="dsh-hr-perm-status">
                <RunnerSpinner size={11} />
                <span>{s.permAutoCheck}</span>
              </span>
              <div className="dsh-hr-perm-actions">
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-secondary"
                  data-dsh-no-drag=""
                  disabled={retrying}
                  onClick={() => void handleRetry()}
                >
                  {retrying ? <RunnerSpinner size={12} /> : <IconRetry size={12} />}
                  <span>{s.permGrantedRetry}</span>
                </button>
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-primary"
                  data-dsh-no-drag=""
                  onClick={() => void handleOpenPermission()}
                >
                  <IconExternal size={12} />
                  <span>{s.permOpenSettings}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ---- State 2: Spotlight Input ---- */}
        {state.status === 'awaiting_input' && (
          <>
            {hasContextStrip && (
              <div className="dsh-hr-context-strip" data-dsh-no-drag="">
                {visibleImages.map((img) => {
                  const srcLabel =
                    img.source === 'screenshot-region'
                      ? s.sourceRegion
                      : img.source === 'clipboard'
                        ? s.sourceClipboardImg
                        : s.sourceScreen
                  const dims =
                    img.width && img.height ? `${img.width}×${img.height}` : ''
                  return (
                    <div key={img.index} className="dsh-hr-img-chip">
                      <button
                        type="button"
                        className="dsh-hr-img-thumb-btn"
                        title={s.previewImage}
                        onClick={() => setPreviewImg(img)}
                      >
                        <img
                          src={img.dataUrl}
                          alt={srcLabel}
                          className="dsh-hr-img-thumb"
                        />
                        <span className="dsh-hr-img-meta dsh-hr-num">
                          {srcLabel}
                          {dims ? ` · ${dims}` : ''}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="dsh-hr-chip-remove"
                        aria-label={s.removeItem}
                        onClick={() =>
                          setRemovedImages((prev) => {
                            const next = new Set(prev)
                            next.add(img.index)
                            return next
                          })
                        }
                      >
                        <IconClose size={11} />
                      </button>
                    </div>
                  )
                })}

                {visibleClipboard && (
                  <div className="dsh-hr-ctx-pill">
                    <span className="dsh-hr-ctx-pill-icon">
                      <IconClipboard size={12} />
                    </span>
                    <span className="dsh-hr-ctx-pill-kind">{s.clipboardLabel}</span>
                    <span className="dsh-hr-ctx-pill-text">
                      {visibleClipboard.kind === 'files' && visibleClipboard.files?.length
                        ? `${s.filesCount(visibleClipboard.files.length)} · ${baseName(visibleClipboard.files[0])}`
                        : visibleClipboard.text
                          ? truncateText(visibleClipboard.text, 44)
                          : s.sourceClipboardImg}
                    </span>
                    <button
                      type="button"
                      className="dsh-hr-chip-remove"
                      aria-label={s.removeItem}
                      onClick={() => {
                        setClearedClipboard(true)
                        // Also remove any clipboard-sourced image chips for consistency
                        const cbImgs = (state.collected.images || []).filter(
                          (img) => img.source === 'clipboard',
                        )
                        if (cbImgs.length > 0) {
                          setRemovedImages((prev) => {
                            const next = new Set(prev)
                            for (const img of cbImgs) next.add(img.index)
                            return next
                          })
                        }
                      }}
                    >
                      <IconClose size={11} />
                    </button>
                  </div>
                )}

                {visibleSelection && (
                  <div className="dsh-hr-ctx-pill">
                    <span className="dsh-hr-ctx-pill-icon">
                      <IconSelection size={12} />
                    </span>
                    <span className="dsh-hr-ctx-pill-kind">{s.selectionLabel}</span>
                    <span className="dsh-hr-ctx-pill-text">
                      {truncateText(visibleSelection, 48)}
                    </span>
                    <button
                      type="button"
                      className="dsh-hr-chip-remove"
                      aria-label={s.removeItem}
                      onClick={() => setClearedSelection(true)}
                    >
                      <IconClose size={11} />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="dsh-hr-composer" data-dsh-no-drag="">
              <textarea
                ref={textareaRef}
                className="dsh-hr-textarea"
                rows={1}
                value={inputText}
                placeholder={
                  hasContextStrip ? s.inputPlaceholderWithContext : s.inputPlaceholderEmpty
                }
                disabled={submitting}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing || e.key === 'Process') return
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    if (voiceState === 'recording') {
                      // Stop recording & put recognized text into textarea (do NOT auto-submit)
                      void stopVoiceRecording()
                      return
                    }
                    if (voiceState === 'idle' && (inputText.trim().length > 0 || hasContextStrip)) {
                      void handleSubmitInput()
                    }
                  }
                }}
              />
              <div className="dsh-hr-composer-tools">
                {state.speechAvailable !== false && (
                  <button
                    type="button"
                    className="dsh-hr-voice-btn"
                    data-recording={voiceState === 'recording' ? 'true' : undefined}
                    data-transcribing={voiceState === 'transcribing' ? 'true' : undefined}
                    disabled={submitting || voiceState === 'transcribing'}
                    aria-label={voiceState === 'recording' ? s.voiceStop : s.voiceStart}
                    title={voiceState === 'recording' ? s.voiceStop : s.voiceStart}
                    onClick={() => {
                      if (voiceState === 'recording') {
                        void stopVoiceRecording()
                      } else if (voiceState === 'idle') {
                        void startVoiceRecording('main')
                      }
                    }}
                  >
                    {voiceState === 'recording' ? (
                      <>
                        {renderVoiceBars()}
                        <span className="dsh-hr-num">{formatDuration(voiceDurationMs)}</span>
                      </>
                    ) : voiceState === 'transcribing' ? (
                      <>
                        <RunnerSpinner size={12} />
                        <span>{s.voiceTranscribing}</span>
                      </>
                    ) : (
                      <IconMic size={14} />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  className="dsh-hr-submit-btn"
                  disabled={submitting || voiceState !== 'idle' || (!inputText.trim() && !hasContextStrip)}
                  aria-label={s.send}
                  title={`${s.send} (Enter)`}
                  onClick={() => void handleSubmitInput()}
                >
                  {submitting ? <RunnerSpinner size={12} /> : <IconReturn size={13} />}
                </button>
              </div>
            </div>

            {inlineError && (
              <div className="dsh-hr-inline-notice" role="alert">
                <span>{inlineError}</span>
                <button
                  type="button"
                  className="dsh-hr-chip-remove"
                  aria-label={s.close}
                  onClick={() => setInlineError(null)}
                >
                  <IconClose size={11} />
                </button>
              </div>
            )}

            <footer className="dsh-hr-composer-footer">
              <span className="dsh-hr-hint-group">
                <span>{s.hintEnter}</span>
                <span>{s.hintNewline}</span>
              </span>
              <span>{voiceState === 'recording' ? s.hintEscVoice : s.hintEsc}</span>
            </footer>
          </>
        )}

        {/* ---- State 3b: Running / Streaming / Completed (Expanded Card) ---- */}
        {(state.status === 'running' ||
          state.status === 'streaming' ||
          state.status === 'completed' ||
          (state.status === 'error' && hasPriorOutput)) && (
          <>
            {renderStepsBar(state.steps)}

            <div
              ref={scrollRef}
              className="dsh-hr-result-scroll"
              data-dsh-selectable=""
              onScroll={handleResultScroll}
            >
              {renderConversationContent(state)}
            </div>

            {(inlineError || (state.status === 'error' && state.error)) && (
              <div className="dsh-hr-inline-notice" role="alert">
                <span>{inlineError || state.error}</span>
                {state.status === 'error' && (
                  <button
                    type="button"
                    className="dsh-hr-btn dsh-hr-btn-secondary dsh-hr-btn-sm"
                    data-dsh-no-drag=""
                    disabled={retrying}
                    onClick={() => void handleRetry()}
                  >
                    {s.retry}
                  </button>
                )}
              </div>
            )}

            <div className="dsh-hr-actions-bar" data-dsh-no-drag="">
              <div className="dsh-hr-actions-left">
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-secondary dsh-hr-btn-sm"
                  disabled={!latestCopyText.trim()}
                  title={s.hintCopy}
                  onClick={() => void handleCopyResult()}
                >
                  {copiedResult ? <IconCheck size={12} /> : <IconCopy size={12} />}
                  <span>{copiedResult ? s.copied : s.copy}</span>
                </button>
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-primary dsh-hr-btn-sm"
                  disabled={delegating}
                  onClick={() => void handleDelegate()}
                >
                  {delegating ? <RunnerSpinner size={12} /> : <IconExternal size={12} />}
                  <span>{delegating ? s.delegating : s.delegate}</span>
                </button>
              </div>
              <div className="dsh-hr-actions-right">
                <button
                  type="button"
                  className="dsh-hr-btn dsh-hr-btn-ghost dsh-hr-btn-sm"
                  onClick={() => void handleClose()}
                >
                  <span>{s.close}</span>
                  <span className="dsh-hr-kbd">Esc</span>
                </button>
              </div>
            </div>

            {state.status === 'completed' && (
              <div className="dsh-hr-followup-bar" data-dsh-no-drag="">
                <input
                  ref={followupInputRef}
                  type="text"
                  className="dsh-hr-followup-input"
                  value={followupText}
                  placeholder={s.followupPlaceholder}
                  disabled={sendingFollowup}
                  onChange={(e) => setFollowupText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing || e.key === 'Process') return
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      if (voiceState === 'recording') {
                        void stopVoiceRecording()
                        return
                      }
                      void handleSendFollowup()
                    }
                  }}
                />
                {state.speechAvailable !== false && (
                  <button
                    type="button"
                    className="dsh-hr-voice-btn"
                    data-recording={voiceState === 'recording' ? 'true' : undefined}
                    data-transcribing={voiceState === 'transcribing' ? 'true' : undefined}
                    disabled={sendingFollowup || voiceState === 'transcribing'}
                    aria-label={voiceState === 'recording' ? s.voiceStop : s.voiceStart}
                    onClick={() => {
                      if (voiceState === 'recording') {
                        void stopVoiceRecording()
                      } else if (voiceState === 'idle') {
                        void startVoiceRecording('followup')
                      }
                    }}
                  >
                    {voiceState === 'recording' ? (
                      <>
                        {renderVoiceBars()}
                        <span className="dsh-hr-num">{formatDuration(voiceDurationMs)}</span>
                      </>
                    ) : voiceState === 'transcribing' ? (
                      <RunnerSpinner size={12} />
                    ) : (
                      <IconMic size={13} />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  className="dsh-hr-submit-btn"
                  disabled={!followupText.trim() || sendingFollowup || voiceState !== 'idle'}
                  aria-label={s.followupSend}
                  onClick={() => void handleSendFollowup()}
                >
                  {sendingFollowup ? <RunnerSpinner size={12} /> : <IconReturn size={12} />}
                </button>
              </div>
            )}
          </>
        )}

        {/* ---- State 4: Pure Error Card (when no prior output exists) ---- */}
        {state.status === 'error' && !hasPriorOutput && (
          <div className="dsh-hr-error-body">
            <div className="dsh-hr-error-head">
              <span className="dsh-hr-error-icon">
                <IconAlert size={15} />
              </span>
              <div className="dsh-hr-error-text">
                <p className="dsh-hr-error-title">{s.errorTitle}</p>
                <p className="dsh-hr-error-msg" data-dsh-selectable="">
                  {state.error || inlineError || s.errorTitle}
                </p>
              </div>
            </div>
            <div className="dsh-hr-error-actions" data-dsh-no-drag="">
              <button
                type="button"
                className="dsh-hr-btn dsh-hr-btn-secondary"
                onClick={() => void handleClose()}
              >
                {s.close}
              </button>
              <button
                type="button"
                className="dsh-hr-btn dsh-hr-btn-primary"
                disabled={retrying}
                onClick={() => void handleRetry()}
              >
                {retrying ? <RunnerSpinner size={12} /> : <IconRetry size={12} />}
                <span>{s.retry}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* In-panel Image Zoom Preview Lightbox */}
      {previewImg && (
        <div
          className="dsh-hr-lightbox"
          role="dialog"
          aria-modal="true"
          data-dsh-no-drag=""
          onClick={() => setPreviewImg(null)}
        >
          <div className="dsh-hr-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="dsh-hr-lightbox-head">
              <span className="dsh-hr-num">
                {previewImg.source === 'screenshot-region'
                  ? s.sourceRegion
                  : previewImg.source === 'clipboard'
                    ? s.sourceClipboardImg
                    : s.sourceScreen}
                {previewImg.width && previewImg.height
                  ? ` · ${previewImg.width}×${previewImg.height}`
                  : ''}
              </span>
              <button
                type="button"
                className="dsh-hr-icon-btn"
                aria-label={s.close}
                onClick={() => setPreviewImg(null)}
              >
                <IconClose size={13} />
              </button>
            </div>
            <img src={previewImg.dataUrl} alt="" className="dsh-hr-lightbox-img" />
          </div>
        </div>
      )}
    </div>
  )
}
