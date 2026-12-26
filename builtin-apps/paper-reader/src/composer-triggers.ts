/**
 * Global `#` / `@` / `/` Trigger Autocomplete Builders for Paper Reader (`composer-triggers.ts`).
 *
 * Shared cleanly across:
 *   - `BookshelfView.tsx` (`ChatComposer variant="hero"` Super Omnibox)
 *   - `VisualQaSidebar.tsx` (both Global Bookshelf AI Panel and Reader Visual Q&A Sidebar)
 *
 * Mirroring 随记's `composer-triggers.ts` with DSH-aligned groups, monochrome SVG icons
 * (zero `lucide-react` runtime dep so both esbuild & Node unit tests run cleanly),
 * `secondaryLabel`, and right-aligned `description`.
 */
import React from 'react'
import type { ComposerTriggerConfig, ComposerTriggerItem } from '@deepseek-ai/dsh-app-ui'
import { collectBookshelfTags } from './pure-llm.ts'
import { formatPaperAttachmentContext } from './qa-prompt.ts'
import type { PaperRecord } from './types.ts'

export const PAPER_DRAG_MIME = 'application/x-dsh-paper-reader-paper'

export type PaperSlashActionId = 'import-pdf' | 'open-delegate'

export interface PaperSlashCommandDef {
  id: string
  command: string
  label: string
  secondaryLabel: string
  group: '发现与导入' | '精读与可视化'
  description: string
  insertText: string
  contexts: ReadonlyArray<'bookshelf' | 'reader'>
  actionId?: PaperSlashActionId
}

export const PAPER_SLASH_COMMANDS: readonly PaperSlashCommandDef[] = [
  {
    id: 'cmd-hf',
    command: '/hf',
    label: 'HF 每日论文',
    secondaryLabel: 'hf',
    group: '发现与导入',
    description: '获取 Hugging Face 每日热门论文榜单',
    insertText: '/hf ',
    contexts: ['bookshelf', 'reader'],
  },
  {
    id: 'cmd-find-papers',
    command: '/找论文',
    label: '找论文',
    secondaryLabel: 'search',
    group: '发现与导入',
    description: '联网 / arXiv 检索论文并可选一键入库',
    insertText: '/找论文 ',
    contexts: ['bookshelf', 'reader'],
  },
  {
    id: 'cmd-import-pdf',
    command: '/导入',
    label: '导入 PDF',
    secondaryLabel: 'import',
    group: '发现与导入',
    description: '选择本地 PDF 论文文件导入书架',
    insertText: '',
    contexts: ['bookshelf', 'reader'],
    actionId: 'import-pdf',
  },
  {
    id: 'cmd-guide',
    command: '/导读',
    label: '一键论文导读',
    secondaryLabel: 'guide',
    group: '精读与可视化',
    description: '生成含核心贡献、架构图与必读公式的结构化导读',
    insertText: '/导读 ',
    contexts: ['reader'],
  },
  {
    id: 'cmd-arch',
    command: '/架构图',
    label: '方法架构图',
    secondaryLabel: 'diagram',
    group: '精读与可视化',
    description: '生成论文方法框架与数据流 GenUI 可视化图解',
    insertText: '/架构图 ',
    contexts: ['reader'],
  },
  {
    id: 'cmd-formula',
    command: '/公式',
    label: '拆解核心公式',
    secondaryLabel: 'math',
    group: '精读与可视化',
    description: '提取并逐步推导核心数学公式与符号含义',
    insertText: '/公式 ',
    contexts: ['reader'],
  },
  {
    id: 'cmd-compare',
    command: '/对比',
    label: '跨论文对比',
    secondaryLabel: 'compare',
    group: '精读与可视化',
    description: '横向对比多篇论文的核心思路、优劣与指标',
    insertText: '/对比 ',
    contexts: ['bookshelf', 'reader'],
  },
  {
    id: 'cmd-delegate-dsh',
    command: '/交给DSH',
    label: '交给 DSH 复现/研究',
    secondaryLabel: 'dsh',
    group: '精读与可视化',
    description: '在指定工作目录开启 DSH 主对话复现实验或深入研究',
    insertText: '',
    contexts: ['reader'],
    actionId: 'open-delegate',
  },
] as const

function svgIcon(paths: ReadonlyArray<string>): React.ReactNode {
  return React.createElement(
    'svg',
    {
      width: 14,
      height: 14,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.45,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: 'dui-trigger-item-icon',
      'aria-hidden': true,
    },
    ...paths.map((d, idx) => React.createElement('path', { key: idx, d })),
  )
}

function iconForKind(kind: string): React.ReactNode {
  switch (kind) {
    case 'tag':
      return svgIcon(['M6 2.5L4.5 13.5', 'M11.5 2.5L10 13.5', 'M2.5 6h11', 'M2 10h11'])
    case 'paper':
      return svgIcon([
        'M3.5 2.25h6.25L13 5.5v8.25a.75.75 0 0 1-.75.75h-8.75a.75.75 0 0 1-.75-.75V3a.75.75 0 0 1 .75-.75z',
        'M9.5 2.25V5.75H13',
        'M5.5 8.5h5',
        'M5.5 11h3.5',
      ])
    case 'page':
      return svgIcon(['M3 3h10v10H3z', 'M5.5 6.5h5', 'M5.5 9.5h3.5'])
    case 'cmd-hf':
      return svgIcon([
        'M8 2.2l1.6 3.3 3.6.5-2.6 2.5.6 3.6L8 10.4l-3.2 1.7.6-3.6L2.8 6l3.6-.5L8 2.2z',
      ])
    case 'cmd-find-papers':
      return svgIcon(['M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z', 'M10.4 10.4L13.8 13.8'])
    case 'cmd-import-pdf':
      return svgIcon(['M8 10.5V2.75', 'M5 5.75L8 2.75l3 3', 'M2.75 11.25v1.5a.75.75 0 0 0 .75.75h9a.75.75 0 0 0 .75-.75v-1.5'])
    case 'cmd-guide':
      return svgIcon(['M2.5 3.5h4.5a2 2 0 0 1 2 2v7.5a1.5 1.5 0 0 0-1.5-1.5h-5V3.5z', 'M13.5 3.5H9a2 2 0 0 0-2 2v7.5a1.5 1.5 0 0 1 1.5-1.5h5V3.5z'])
    case 'cmd-arch':
      return svgIcon(['M2.5 3h4v3.5h-4z', 'M9.5 3h4v3.5h-4z', 'M6 10h4v3.5H6z', 'M4.5 6.5V8.5h7V6.5', 'M8 8.5V10'])
    case 'cmd-formula':
      return svgIcon(['M12 3H4.5l4 5-4 5H12'])
    case 'cmd-compare':
      return svgIcon(['M3 5h10', 'M10.5 2.5L13 5l-2.5 2.5', 'M13 11H3', 'M5.5 8.5L3 11l2.5 2.5'])
    case 'cmd-delegate-dsh':
      return svgIcon([
        'M6.5 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3',
        'M9.5 2.5h4v4',
        'M13.5 2.5L7.5 8.5',
      ])
    default:
      return svgIcon(['M8 2.5v11', 'M2.5 8h11'])
  }
}

function extractYear(published?: string): string {
  if (!published) return ''
  const m = /^(\d{4})/.exec(published.trim())
  return m ? m[1] : ''
}

export interface BuildPaperTriggersOptions {
  papers: ReadonlyArray<PaperRecord>
  context: 'bookshelf' | 'reader'
  activePaper?: PaperRecord | null
  currentPage?: number
  /**
   * When `true`, selecting an `@` paper / quick-ref item attaches a `ContextChipItem`
   * and consumes the `@query` token cleanly.
   */
  attachContextChips?: boolean
  onSlashAction?: (actionId: PaperSlashActionId) => boolean | void
}

export function buildPaperComposerTriggers(
  options: BuildPaperTriggersOptions,
): ComposerTriggerConfig[] {
  const {
    papers,
    context,
    activePaper = null,
    currentPage = 1,
    attachContextChips = true,
    onSlashAction,
  } = options

  // 1. `#` -> Bookshelf domain tags (`标签`)
  const tagStats = collectBookshelfTags([...papers])
  const tagItems: ComposerTriggerItem[] = tagStats.map(({ tag, count }) => ({
    id: `tag:${tag}`,
    label: `#${tag}`,
    secondaryLabel: 'tag',
    group: '标签',
    icon: iconForKind('tag'),
    value: tag,
    description: `${count} 篇论文`,
    kind: 'tag',
    insertText: `#${tag} `,
  }))

  // 2. `@` -> Reader quick refs (`当前阅读`) + All bookshelf papers (`论文`)
  const refItems: ComposerTriggerItem[] = []

  if (context === 'reader' && activePaper) {
    refItems.push(
      {
        id: `ref:current-page:${currentPage}`,
        label: '当前页',
        secondaryLabel: `p.${currentPage}`,
        group: '当前阅读',
        icon: iconForKind('page'),
        value: '当前页 page',
        description: `引用第 ${currentPage} 页全文上下文`,
        kind: 'page',
        insertText: `@当前页 `,
        ...(attachContextChips
          ? {
              chip: {
                id: `ref:current-page:${currentPage}`,
                kind: 'text' as const,
                label: `当前页 (p.${currentPage})`,
                preview: `引用《${activePaper.zhTitle || activePaper.title}》第 ${currentPage} 页全文`,
                meta: `p.${currentPage}`,
              },
            }
          : {}),
      },
      {
        id: 'ref:outline',
        label: '全文导读',
        secondaryLabel: 'outline',
        group: '当前阅读',
        icon: iconForKind('cmd-guide'),
        value: '全文导读 outline',
        description: '附带论文前几页结构化概览上下文',
        kind: 'outline',
        insertText: `@全文导读 `,
        ...(attachContextChips
          ? {
              chip: {
                id: 'ref:outline',
                kind: 'text' as const,
                label: '全文导读上下文',
                preview: `附带《${activePaper.zhTitle || activePaper.title}》前 4 页概览`,
                meta: '导读',
              },
            }
          : {}),
      },
    )
  }

  for (const p of papers) {
    const primaryTitle = (p.zhTitle || p.title || '未命名论文').trim()
    const year = extractYear(p.published)
    const secondary = p.arxivId ? `arXiv:${p.arxivId}` : year || '本地 PDF'
    const desc = p.summary || p.abstract?.slice(0, 96) || p.title
    const shortLabel =
      primaryTitle.length > 26 ? `${primaryTitle.slice(0, 25).trimEnd()}…` : primaryTitle

    refItems.push({
      id: `paper:${p.id}`,
      label: primaryTitle,
      secondaryLabel: secondary,
      group: '论文',
      icon: iconForKind('paper'),
      value: `${primaryTitle} ${p.title} ${p.arxivId || ''} ${(p.tags || []).join(' ')}`,
      description: desc,
      kind: 'paper',
      insertText: `@[[${primaryTitle}]] `,
      ...(attachContextChips
        ? {
            chip: {
              id: `paper:${p.id}`,
              kind: 'note' as const,
              label: shortLabel,
              preview: formatPaperAttachmentContext(p),
              meta: secondary,
            },
          }
        : {}),
    })
  }

  // 3. `/` -> Grouped slash commands (`发现与导入` & `精读与可视化`)
  const commandById = new Map<string, PaperSlashCommandDef>()
  const commandItems: ComposerTriggerItem[] = PAPER_SLASH_COMMANDS.filter((cmd) =>
    cmd.contexts.includes(context),
  ).map((cmd) => {
    commandById.set(cmd.id, cmd)
    return {
      id: cmd.id,
      label: `${cmd.command} · ${cmd.label}`,
      secondaryLabel: cmd.secondaryLabel,
      group: cmd.group,
      icon: iconForKind(cmd.id),
      value: `${cmd.command.slice(1)} ${cmd.label} ${cmd.secondaryLabel}`,
      description: cmd.description,
      kind: 'command',
      insertText: cmd.insertText,
    }
  })

  return [
    {
      char: '#',
      title: '论文标签',
      emptyText: '暂无匹配标签',
      items: tagItems,
      keepTriggerOnInsert: true,
    },
    {
      char: '@',
      title: context === 'reader' ? '引用当前页或书架论文' : '引用书架论文',
      emptyText: '没有匹配的论文',
      items: refItems,
      keepTriggerOnInsert: true,
      ...(attachContextChips
        ? {
            onSelect: () => 'consume' as const,
          }
        : {}),
    },
    {
      char: '/',
      title: '发现与精读命令',
      emptyText: '没有匹配的快捷命令',
      items: commandItems,
      keepTriggerOnInsert: false,
      onSelect: (item) => {
        const def = commandById.get(item.id)
        if (!def?.actionId) return 'insert'
        if (onSlashAction) {
          const consumed = onSlashAction(def.actionId)
          if (consumed !== false) return 'consume'
        }
        return def.insertText ? 'insert' : 'consume'
      },
    },
  ]
}
