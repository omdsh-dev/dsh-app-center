/**
 * Declarative App Settings bridge (`src/app-settings.ts`) for 随记 (`knowledge-studio`).
 *
 * Connects all four settings declared in `app.json`:
 *   - `vaultPath`: custom local Obsidian Vault directory (empty = built-in default vault)
 *   - `defaultTemplate`: `'blank' | 'daily' | 'meeting' | 'research'`
 *   - `autoTag`: whether AI auto-extracts tags & wikilinks during ingest/save
 *   - `floatingQuickSave`: whether Floating Capsule saves notes silently or asks preview confirmation
 */

export type SuijiNoteTemplate = 'blank' | 'daily' | 'meeting' | 'research'

export interface SuijiAppSettings {
  vaultPath: string
  defaultTemplate: SuijiNoteTemplate
  autoTag: boolean
  floatingQuickSave: boolean
}

export const DEFAULT_SUIJI_SETTINGS: SuijiAppSettings = {
  vaultPath: '',
  defaultTemplate: 'blank',
  autoTag: true,
  floatingQuickSave: true,
}

export function normalizeSuijiSettings(raw: unknown): SuijiAppSettings {
  const rec =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {}
  const rawTpl = typeof rec.defaultTemplate === 'string' ? rec.defaultTemplate.trim() : ''
  const defaultTemplate: SuijiNoteTemplate =
    rawTpl === 'daily' || rawTpl === 'meeting' || rawTpl === 'research' || rawTpl === 'blank'
      ? rawTpl
      : DEFAULT_SUIJI_SETTINGS.defaultTemplate

  return {
    vaultPath: typeof rec.vaultPath === 'string' ? rec.vaultPath.trim() : '',
    defaultTemplate,
    autoTag: typeof rec.autoTag === 'boolean' ? rec.autoTag : DEFAULT_SUIJI_SETTINGS.autoTag,
    floatingQuickSave:
      typeof rec.floatingQuickSave === 'boolean'
        ? rec.floatingQuickSave
        : DEFAULT_SUIJI_SETTINGS.floatingQuickSave,
  }
}

export async function loadSuijiSettings(): Promise<SuijiAppSettings> {
  const api = window.DSHApp?.settings
  if (!api?.get) return { ...DEFAULT_SUIJI_SETTINGS }
  try {
    const raw = await api.get()
    return normalizeSuijiSettings(raw)
  } catch {
    return { ...DEFAULT_SUIJI_SETTINGS }
  }
}

export async function saveSuijiSettingsPatch(
  patch: Partial<SuijiAppSettings>,
): Promise<SuijiAppSettings | null> {
  const api = window.DSHApp?.settings
  if (!api?.set) return null
  try {
    const updated = await api.set(patch as Record<string, unknown>)
    return normalizeSuijiSettings(updated)
  } catch {
    return null
  }
}

export function subscribeSuijiSettings(
  onChange: (settings: SuijiAppSettings, changedKeys: string[]) => void,
): () => void {
  const api = window.DSHApp?.settings
  if (!api?.onChange) return () => {}
  return api.onChange((values, meta) => {
    onChange(normalizeSuijiSettings(values), Array.isArray(meta?.changedKeys) ? meta.changedKeys : [])
  })
}

export function buildNoteFromTemplate(
  template: SuijiNoteTemplate,
  now: Date = new Date(),
): { title: string; tags: string[]; markdown: string } {
  const dateStr = now.toISOString().slice(0, 10)
  switch (template) {
    case 'daily':
      return {
        title: `${dateStr} 每日记录`,
        tags: ['每日记录'],
        markdown: `## 今日重点\n\n- [ ] \n\n## 随手记\n\n- \n\n## 复盘与明日计划\n\n- \n`,
      }
    case 'meeting':
      return {
        title: `会议纪要 ${dateStr}`,
        tags: ['会议纪要'],
        markdown: `## 会议信息\n\n- 日期：${dateStr}\n- 参会人：\n- 主题：\n\n## 讨论要点\n\n- \n\n## 决议与行动项\n\n- [ ] 负责人 / 截止时间：\n`,
      }
    case 'research':
      return {
        title: '主题研究卡片',
        tags: ['主题研究'],
        markdown: `## 研究问题\n\n\n## 核心发现\n\n- \n\n## 关键证据与来源\n\n- \n\n## 延伸关联\n\n- \n`,
      }
    case 'blank':
    default:
      return {
        title: '未命名笔记',
        tags: [],
        markdown: '',
      }
  }
}
