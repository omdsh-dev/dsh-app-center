/**
 * Runtime settings loader & normalizer wired to `DSHApp.settings` for `app.json`-declared preferences:
 *   - `libraryDir`: optional custom local folder for PDF & translation caches
 *   - `targetLanguage`: default translation language (`zh-CN` | `zh-TW` | `en` | `ja`)
 *   - `translateConcurrency`: concurrent translation page limit (1..6, default 3)
 *   - `autoSummarize`: auto-generate Chinese title, summary, highlights & tags on import
 */
import type { PaperReaderSettings, TargetLanguageCode } from './types.ts'

export const DEFAULT_PAPER_READER_SETTINGS: Readonly<PaperReaderSettings> = {
  libraryDir: '',
  targetLanguage: 'zh-CN',
  translateConcurrency: 3,
  autoSummarize: true,
}

const VALID_TARGET_LANGUAGES = new Set<TargetLanguageCode>(['zh-CN', 'zh-TW', 'en', 'ja'])

export function normalizeTargetLanguage(raw: unknown): TargetLanguageCode {
  if (typeof raw === 'string' && VALID_TARGET_LANGUAGES.has(raw as TargetLanguageCode)) {
    return raw as TargetLanguageCode
  }
  return DEFAULT_PAPER_READER_SETTINGS.targetLanguage
}

export function normalizeTranslateConcurrency(raw: unknown): number {
  const num = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw) : NaN
  if (!Number.isFinite(num)) return DEFAULT_PAPER_READER_SETTINGS.translateConcurrency
  return Math.max(1, Math.min(6, Math.round(num)))
}

export function normalizePaperReaderSettings(
  raw: Record<string, unknown> | null | undefined,
): PaperReaderSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PAPER_READER_SETTINGS }
  }
  const libraryDir =
    typeof raw.libraryDir === 'string' ? raw.libraryDir.trim().replace(/\/+$/, '') : ''
  const targetLanguage = normalizeTargetLanguage(raw.targetLanguage)
  const translateConcurrency = normalizeTranslateConcurrency(raw.translateConcurrency)
  const autoSummarize =
    typeof raw.autoSummarize === 'boolean'
      ? raw.autoSummarize
      : DEFAULT_PAPER_READER_SETTINGS.autoSummarize

  return {
    libraryDir,
    targetLanguage,
    translateConcurrency,
    autoSummarize,
  }
}

export function getTargetLanguageInstructionName(lang: TargetLanguageCode): string {
  switch (lang) {
    case 'zh-TW':
      return '繁體中文'
    case 'en':
      return 'English'
    case 'ja':
      return '日本語'
    case 'zh-CN':
    default:
      return '简体中文'
  }
}

export async function loadPaperReaderSettings(): Promise<PaperReaderSettings> {
  const api = typeof window !== 'undefined' ? window.DSHApp?.settings : undefined
  if (!api?.get) return { ...DEFAULT_PAPER_READER_SETTINGS }
  try {
    const raw = await api.get()
    return normalizePaperReaderSettings(raw)
  } catch {
    return { ...DEFAULT_PAPER_READER_SETTINGS }
  }
}

export function subscribePaperReaderSettings(
  onChange: (settings: PaperReaderSettings, changedKeys: string[]) => void,
): () => void {
  const api = typeof window !== 'undefined' ? window.DSHApp?.settings : undefined
  if (!api?.onChange) return () => {}
  try {
    return api.onChange((values, meta) => {
      onChange(normalizePaperReaderSettings(values), meta?.changedKeys ?? [])
    })
  } catch {
    return () => {}
  }
}
