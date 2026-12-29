/**
 * Pure step-by-step import progress state helpers for Paper Reader (`import-progress.ts`).
 * Supports single & batch local PDF imports, arXiv / Hugging Face URL imports,
 * and background Chinese metadata summarization stages.
 */

export type ImportSourceKind = 'arxiv' | 'local'

export type ImportStage =
  | 'queued'
  | 'fetching-meta'
  | 'downloading-pdf'
  | 'reading-pdf'
  | 'saving'
  | 'summarizing'
  | 'done'
  | 'error'

export interface ImportTaskProgress {
  taskId: string
  kind: ImportSourceKind
  label: string
  stage: ImportStage
  detail: string
  paperId?: string
  batchIndex?: number
  batchTotal?: number
  retrySource?: string
  warning?: string
  error?: string
  updatedAt: number
}

export const ARXIV_STAGE_ORDER: readonly ImportStage[] = [
  'fetching-meta',
  'downloading-pdf',
  'saving',
  'summarizing',
  'done',
]

export const LOCAL_STAGE_ORDER: readonly ImportStage[] = [
  'reading-pdf',
  'saving',
  'summarizing',
  'done',
]

export const MAX_IMPORT_TASKS = 12

export function formatImportStageLabel(stage: ImportStage): string {
  switch (stage) {
    case 'queued':
      return '排队等待'
    case 'fetching-meta':
      return '查询元数据'
    case 'downloading-pdf':
      return '下载 PDF'
    case 'reading-pdf':
      return '读取本地 PDF'
    case 'saving':
      return '写入书架'
    case 'summarizing':
      return '生成摘要与标签'
    case 'done':
      return '导入完成'
    case 'error':
      return '导入失败'
  }
}

/**
 * Returns normalized `[0..1]` step progress for a task given its source kind & current stage.
 */
export function computeImportStepProgress(
  kind: ImportSourceKind,
  stage: ImportStage,
): { step: number; totalSteps: number; ratio: number } {
  const order = kind === 'arxiv' ? ARXIV_STAGE_ORDER : LOCAL_STAGE_ORDER
  const totalSteps = order.length - 1 // exclude terminal 'done' from step denominator
  if (stage === 'done') {
    return { step: totalSteps, totalSteps, ratio: 1 }
  }
  if (stage === 'queued' || stage === 'error') {
    return { step: 0, totalSteps, ratio: 0 }
  }
  const idx = order.indexOf(stage)
  if (idx < 0) return { step: 0, totalSteps, ratio: 0 }
  const step = Math.min(totalSteps, idx + 1)
  return {
    step,
    totalSteps,
    ratio: Math.max(0.08, Math.min(0.95, (idx + 0.5) / totalSteps)),
  }
}

export function isImportTaskActive(task: Pick<ImportTaskProgress, 'stage'>): boolean {
  return task.stage !== 'done' && task.stage !== 'error'
}

export function upsertImportTask(
  prev: readonly ImportTaskProgress[],
  nextTask: ImportTaskProgress,
): ImportTaskProgress[] {
  const idx = prev.findIndex((t) => t.taskId === nextTask.taskId)
  if (idx >= 0) {
    const copy = [...prev]
    copy[idx] = nextTask
    return copy
  }
  return [nextTask, ...prev].slice(0, MAX_IMPORT_TASKS)
}

export function patchImportTask(
  prev: readonly ImportTaskProgress[],
  taskId: string,
  patch: Partial<Omit<ImportTaskProgress, 'taskId'>>,
): ImportTaskProgress[] {
  const idx = prev.findIndex((t) => t.taskId === taskId)
  if (idx < 0) return [...prev]
  const copy = [...prev]
  copy[idx] = {
    ...copy[idx],
    ...patch,
    updatedAt: patch.updatedAt ?? Date.now(),
  }
  return copy
}

export function patchImportTaskByPaperId(
  prev: readonly ImportTaskProgress[],
  paperId: string,
  patch: Partial<Omit<ImportTaskProgress, 'taskId'>>,
): ImportTaskProgress[] {
  const idx = prev.findIndex((t) => t.paperId === paperId && t.stage === 'summarizing')
  if (idx < 0) return [...prev]
  const copy = [...prev]
  copy[idx] = {
    ...copy[idx],
    ...patch,
    updatedAt: patch.updatedAt ?? Date.now(),
  }
  return copy
}

export function dismissImportTask(
  prev: readonly ImportTaskProgress[],
  taskId: string,
): ImportTaskProgress[] {
  return prev.filter((t) => t.taskId !== taskId)
}

export function clearFinishedImportTasks(
  prev: readonly ImportTaskProgress[],
): ImportTaskProgress[] {
  return prev.filter((t) => isImportTaskActive(t))
}

export function getActiveImportCount(tasks: readonly ImportTaskProgress[]): number {
  let count = 0
  for (const t of tasks) {
    if (isImportTaskActive(t)) count += 1
  }
  return count
}
