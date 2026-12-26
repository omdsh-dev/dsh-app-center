/**
 * Global `#` / `@` / `/` Trigger Autocomplete Builders (`src/composer-triggers.ts`).
 *
 * Shared identically across:
 *   - `HomeHub.tsx` (`ChatComposer variant="hero"`)
 *   - `RightAgentPane.tsx` (`AgentOutputView` with chip attachment)
 *   - `floating.tsx` (`CompactChatDock` compact floating capsule)
 *
 * Uses DSH-native `group` sections (`添加`, `导出与生成`, `指令`, `标签`, `笔记`, `目录`),
 * crisp `lucide-react` icons, `secondaryLabel` (`word`, `ppt`, `file`, `note`, `graph`, ...),
 * and right-aligned `description`.
 */
import React from 'react'
import {
  BookOpen,
  FilePlus2,
  FileText,
  FileUp,
  Folder,
  GitCompareArrows,
  Hash,
  Network,
  PenLine,
  Presentation,
  Sparkles,
} from 'lucide-react'
import type { ComposerTriggerConfig, ComposerTriggerItem } from '@deepseek-ai/dsh-app-ui'
import type { KnowledgeItem } from './types'

export type SuijiSlashActionId = 'import-file' | 'new-note' | 'export-word' | 'export-ppt'

export interface SuijiSlashCommandDef {
  id: string
  command: string
  label: string
  secondaryLabel: string
  group: '添加' | '导出与生成' | '指令'
  description: string
  insertText: string
  actionId?: SuijiSlashActionId
}

function renderTriggerIcon(
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>,
): React.ReactNode {
  return React.createElement(Icon, {
    size: 15,
    strokeWidth: 1.65,
    className: 'dui-trigger-item-icon',
  })
}

export const SUIJI_SLASH_COMMANDS: readonly SuijiSlashCommandDef[] = [
  {
    id: 'cmd-import-file',
    command: '/file',
    label: '导入文件',
    secondaryLabel: 'file',
    group: '添加',
    description: '选择本地文件转写为双链笔记',
    insertText: '',
    actionId: 'import-file',
  },
  {
    id: 'cmd-new-note',
    command: '/note',
    label: '新建笔记',
    secondaryLabel: 'note',
    group: '添加',
    description: '在当前目录新建一篇空白笔记',
    insertText: '',
    actionId: 'new-note',
  },
  {
    id: 'cmd-word',
    command: '/word',
    label: '导出 Word',
    secondaryLabel: 'word',
    group: '导出与生成',
    description: '基于当前笔记或上下文生成 .docx 文档',
    insertText: '/word ',
    actionId: 'export-word',
  },
  {
    id: 'cmd-ppt',
    command: '/ppt',
    label: '生成 PPT',
    secondaryLabel: 'ppt',
    group: '导出与生成',
    description: '提炼核心论点并编排 16:9 汇报 PPT',
    insertText: '/ppt ',
    actionId: 'export-ppt',
  },
  {
    id: 'cmd-report',
    command: '/深度报告',
    label: '深度报告',
    secondaryLabel: 'report',
    group: '导出与生成',
    description: '基于知识库撰写结构化深度研究报告',
    insertText: '/深度报告 ',
  },
  {
    id: 'cmd-graph',
    command: '/知识图谱',
    label: '知识图谱',
    secondaryLabel: 'graph',
    group: '导出与生成',
    description: '梳理概念脉络并输出 dsh-ui 可视化关系图',
    insertText: '/知识图谱 ',
  },
  {
    id: 'cmd-summary',
    command: '/总结',
    label: '总结要点',
    secondaryLabel: 'summary',
    group: '指令',
    description: '提炼知识库或当前上下文的核心要点与结论',
    insertText: '/总结 ',
  },
  {
    id: 'cmd-compare',
    command: '/对比',
    label: '对比分析',
    secondaryLabel: 'compare',
    group: '指令',
    description: '横向对比多篇笔记或方案并标注 [[来源]]',
    insertText: '/对比 ',
  },
  {
    id: 'cmd-save-note',
    command: '/记为笔记',
    label: '记为笔记',
    secondaryLabel: 'save',
    group: '指令',
    description: '将后续想法整理并直接入库为 Obsidian 双链笔记',
    insertText: '/记为笔记 ',
  },
] as const

function iconForSlashCommand(id: string): React.ReactNode {
  switch (id) {
    case 'cmd-import-file':
      return renderTriggerIcon(FileUp)
    case 'cmd-new-note':
      return renderTriggerIcon(FilePlus2)
    case 'cmd-word':
      return renderTriggerIcon(FileText)
    case 'cmd-ppt':
      return renderTriggerIcon(Presentation)
    case 'cmd-report':
      return renderTriggerIcon(BookOpen)
    case 'cmd-graph':
      return renderTriggerIcon(Network)
    case 'cmd-summary':
      return renderTriggerIcon(Sparkles)
    case 'cmd-compare':
      return renderTriggerIcon(GitCompareArrows)
    case 'cmd-save-note':
      return renderTriggerIcon(PenLine)
    default:
      return renderTriggerIcon(Sparkles)
  }
}

/**
 * Parse submitted slash commands that directly compile Word (.docx) or PPT (.pptx) artifacts:
 *   - `/word`, `/word 主题...`, `/导出word ...`
 *   - `/ppt`, `/ppt 主题...`, `/制作ppt ...`, `/生成ppt ...`
 */
export function parseSlashArtifactCommand(
  rawText: string,
): { format: 'docx' | 'pptx'; topic: string } | null {
  const trimmed = String(rawText || '').trim()
  if (!trimmed.startsWith('/')) return null

  const wordMatch = /^\/(?:word|docx|导出\s*word)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (wordMatch) {
    return { format: 'docx', topic: (wordMatch[1] || '').trim() }
  }

  const pptMatch = /^\/(?:ppt|pptx|制作\s*ppt|生成\s*ppt)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (pptMatch) {
    return { format: 'pptx', topic: (pptMatch[1] || '').trim() }
  }

  return null
}

export interface BuildSuijiTriggersOptions {
  items: KnowledgeItem[]
  folders: string[]
  allTags: Array<{ tag: string; count: number }>
  /**
   * When `true` (e.g. RightAgentPane & HomeHub with chip bar), selecting an `@` note/folder
   * attaches a `ContextChipItem` and consumes the `@query` token.
   * When `false` (e.g. Floating Capsule), inserts `@[[Note]] ` / `@folder/ ` inline.
   */
  attachContextChips?: boolean
  /**
   * Optional immediate handler for action slash items (`import-file`, `new-note`,
   * `export-word`, `export-ppt`). Return `true` to consume the `/` trigger cleanly,
   * or `false` to fall back to inserting the slash command text.
   */
  onSlashAction?: (actionId: SuijiSlashActionId) => boolean | void
}

export function buildSuijiComposerTriggers(
  options: BuildSuijiTriggersOptions,
): ComposerTriggerConfig[] {
  const { items, folders, allTags, attachContextChips = false, onSlashAction } = options

  // 1. `#` -> Vault tags grouped under `标签`
  const tagItems: ComposerTriggerItem[] = allTags.map(({ tag, count }) => ({
    id: `tag:${tag}`,
    label: `#${tag}`,
    secondaryLabel: 'tag',
    group: '标签',
    icon: renderTriggerIcon(Hash),
    value: tag,
    description: `${count} 篇笔记`,
    kind: 'tag',
    insertText: `#${tag} `,
  }))

  // 2. `@` -> Vault notes (`笔记`) & folders (`目录`)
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
    secondaryLabel: it.topic || '根目录',
    group: '笔记',
    icon: renderTriggerIcon(FileText),
    value: it.title,
    description: it.summary || it.excerpt || it.notePath,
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
      secondaryLabel: `${count} 篇`,
      group: '目录',
      icon: renderTriggerIcon(Folder),
      value: folderPath,
      description: '引用目录内笔记',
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

  // 3. `/` -> Grouped Suiji slash commands (`添加`, `导出与生成`, `指令`)
  const commandById = new Map<string, SuijiSlashCommandDef>()
  const commandItems: ComposerTriggerItem[] = SUIJI_SLASH_COMMANDS.map((cmd) => {
    commandById.set(cmd.id, cmd)
    return {
      id: cmd.id,
      label: cmd.label,
      secondaryLabel: cmd.secondaryLabel,
      group: cmd.group,
      icon: iconForSlashCommand(cmd.id),
      value: cmd.command.slice(1),
      description: cmd.description,
      kind: 'command',
      insertText: cmd.insertText,
    }
  })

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
