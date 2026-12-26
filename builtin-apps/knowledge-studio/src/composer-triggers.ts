/**
 * Global `#` / `@` / `/` Trigger Autocomplete Builders (`src/composer-triggers.ts`).
 *
 * Shared identically across:
 *   - `RightAgentPane.tsx` (`AgentOutputView` with chip attachment)
 *   - `HomeHub.tsx` (Unified Omnibox via `useComposerTriggers` + `ComposerTriggerPopover`)
 *   - `floating.tsx` (`CompactChatDock` compact floating capsule)
 */
import type { ComposerTriggerConfig, ComposerTriggerItem } from '@deepseek-ai/dsh-app-ui'
import type { KnowledgeItem } from './types'

export interface SuijiSlashCommandDef {
  id: string
  command: string
  label: string
  description: string
  insertText: string
}

export const SUIJI_SLASH_COMMANDS: readonly SuijiSlashCommandDef[] = [
  {
    id: 'cmd-summary',
    command: '/总结',
    label: '/总结',
    description: '提炼知识库或当前上下文的核心要点与结论',
    insertText: '/总结 ',
  },
  {
    id: 'cmd-compare',
    command: '/对比',
    label: '/对比',
    description: '横向对比多篇笔记或方案的异同并标注 [[来源]]',
    insertText: '/对比 ',
  },
  {
    id: 'cmd-report',
    command: '/深度报告',
    label: '/深度报告',
    description: '基于知识库撰写结构化深度研究报告（支持导出 Word）',
    insertText: '/深度报告 ',
  },
  {
    id: 'cmd-ppt',
    command: '/制作PPT',
    label: '/制作PPT',
    description: '提炼核心论点与指标并编排 8 页汇报 PPT 方案',
    insertText: '/制作PPT ',
  },
  {
    id: 'cmd-graph',
    command: '/知识图谱',
    label: '/知识图谱',
    description: '梳理概念脉络并输出 dsh-ui 可视化结构关系图',
    insertText: '/知识图谱 ',
  },
  {
    id: 'cmd-save-note',
    command: '/记为笔记',
    label: '/记为笔记',
    description: '将后续想法或内容整理并直接入库为 Obsidian 双链笔记',
    insertText: '/记为笔记 ',
  },
] as const

export interface BuildSuijiTriggersOptions {
  items: KnowledgeItem[]
  folders: string[]
  allTags: Array<{ tag: string; count: number }>
  /**
   * When `true` (e.g. RightAgentPane with chip bar), selecting an `@` note/folder attaches a
   * `ContextChipItem` and consumes the `@query` token.
   * When `false` (e.g. HomeHub & Floating Capsule), inserts `@[[Note]] ` / `@folder/ ` inline.
   */
  attachContextChips?: boolean
}

export function buildSuijiComposerTriggers(
  options: BuildSuijiTriggersOptions,
): ComposerTriggerConfig[] {
  const { items, folders, allTags, attachContextChips = false } = options

  // 1. `#` -> Vault tags with note counts
  const tagItems: ComposerTriggerItem[] = allTags.map(({ tag, count }) => ({
    id: `tag:${tag}`,
    label: `#${tag}`,
    value: tag,
    meta: `${count} 篇`,
    kind: 'tag',
    insertText: `#${tag} `,
  }))

  // 2. `@` -> Vault notes & folders
  const folderCounts = new Map<string, number>()
  for (const f of folders) folderCounts.set(f, 0)
  for (const it of items) {
    if (!it.topic) continue
    const parts = it.topic.split('/')
    for (let i = 0; i < parts.length; i += 1) {
      const prefix = parts.slice(0, i + 1).join('/')
      folderCounts.set(prefix, (folderCounts.get(prefix) || 0) + 1)
    }
  }

  const noteTriggerItems: ComposerTriggerItem[] = items.map((it) => ({
    id: `note:${it.id}`,
    label: it.title,
    value: it.title,
    description: it.summary || it.excerpt || it.notePath,
    meta: it.topic || '根目录',
    kind: 'note',
    insertText: `@[[${it.title}]] `,
    ...(attachContextChips
      ? {
          chip: {
            id: `note:${it.id}`,
            kind: 'note' as const,
            label: it.title,
            preview: (it.summary || it.excerpt || '').slice(0, 120),
            meta: it.topic || '根目录',
          },
        }
      : {}),
  }))

  const folderTriggerItems: ComposerTriggerItem[] = folders.map((folderPath) => {
    const count = folderCounts.get(folderPath) || 0
    return {
      id: `folder:${folderPath}`,
      label: folderPath,
      value: folderPath,
      description: '文件夹范围',
      meta: `${count} 篇`,
      kind: 'folder',
      insertText: `@${folderPath}/ `,
      ...(attachContextChips
        ? {
            chip: {
              id: `folder:${folderPath}`,
              kind: 'file' as const,
              label: `目录 · ${folderPath}`,
              preview: `包含 ${count} 篇笔记`,
              meta: `${count} 篇`,
            },
          }
        : {}),
    }
  })

  const refItems: ComposerTriggerItem[] = [...noteTriggerItems, ...folderTriggerItems]

  // 3. `/` -> Suiji slash commands
  const commandItems: ComposerTriggerItem[] = SUIJI_SLASH_COMMANDS.map((cmd) => ({
    id: cmd.id,
    label: cmd.label,
    value: cmd.command.slice(1),
    description: cmd.description,
    kind: 'command',
    insertText: cmd.insertText,
  }))

  return [
    {
      char: '#',
      title: '标签',
      emptyText: '暂无匹配标签',
      items: tagItems,
      keepTriggerOnInsert: true,
    },
    {
      char: '@',
      title: '引用笔记与目录',
      emptyText: '没有匹配的笔记或目录',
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
      title: '快捷命令',
      emptyText: '没有匹配的快捷命令',
      items: commandItems,
      keepTriggerOnInsert: false,
    },
  ]
}
