/**
 * Editable rehearsal strategy presets & persistence helpers (`data/strategies.json`).
 *
 * Pure TypeScript so both the browser UI and `node --test` can import directly.
 */
import type { RehearsalStrategy, StrictnessLevel } from './types.ts'

export const DEFAULT_STRATEGIES: RehearsalStrategy[] = [
  {
    id: 'friendly',
    name: '友善引导',
    baseLevel: 'friendly',
    personaPrompt:
      '语气鼓励、循序渐进，肯定演练者的亮点，遇到逻辑断层或指标缺失时先给一句温和启发，再抛出下一层追问。',
    focusAreas: ['表达完整性', '逻辑顺序', '核心亮点提炼'],
    targetSeconds: 90,
    isBuiltin: true,
  },
  {
    id: 'senior',
    name: '资深专家',
    baseLevel: 'senior',
    personaPrompt:
      '专业客观、直奔核心工程与业务细节，每次回答后用一句话点出关键缺口，随即追问架构权衡、落地数据或真实复盘证据。',
    focusAreas: ['技术/业务深度', '量化结果', '关键权衡取舍'],
    targetSeconds: 75,
    isBuiltin: true,
  },
  {
    id: 'pressure',
    name: '压力深挖',
    baseLevel: 'pressure',
    personaPrompt:
      '高强度压力面与挑刺风格：敏锐打断空泛套话，紧盯数据矛盾、极端边界条件、失败反例与投入产出比，追问紧凑犀利不轻易放过模糊表述。',
    focusAreas: ['抗压应变', '边界条件与反例', '结论先行与精炼度'],
    targetSeconds: 60,
    isBuiltin: true,
  },
]

export function cloneDefaultStrategies(): RehearsalStrategy[] {
  return DEFAULT_STRATEGIES.map((s) => ({ ...s, focusAreas: [...s.focusAreas] }))
}

export function normalizeStrategy(raw: unknown, fallbackIndex = 0): RehearsalStrategy | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  const id =
    typeof obj.id === 'string' && obj.id.trim()
      ? obj.id.trim()
      : `custom_${fallbackIndex + 1}`
  const name =
    typeof obj.name === 'string' && obj.name.trim()
      ? obj.name.trim().slice(0, 28)
      : `自定义策略 ${fallbackIndex + 1}`
  const baseLevel: StrictnessLevel =
    obj.baseLevel === 'friendly' || obj.baseLevel === 'pressure' ? obj.baseLevel : 'senior'
  const personaPrompt =
    typeof obj.personaPrompt === 'string' && obj.personaPrompt.trim()
      ? obj.personaPrompt.trim()
      : '专业客观地针对核心论点、量化指标与边界权衡持续追问。'
  const focusAreas = Array.isArray(obj.focusAreas)
    ? obj.focusAreas.map((x) => String(x || '').trim()).filter(Boolean).slice(0, 8)
    : typeof obj.focusAreas === 'string'
      ? obj.focusAreas
          .split(/[,，、;\n]+/)
          .map((x) => x.trim())
          .filter(Boolean)
          .slice(0, 8)
      : ['逻辑结构', '量化结果']
  const rawSec = Number(obj.targetSeconds)
  const targetSeconds = Number.isFinite(rawSec)
    ? Math.max(20, Math.min(300, Math.round(rawSec)))
    : 75

  return {
    id,
    name,
    baseLevel,
    personaPrompt,
    focusAreas: focusAreas.length > 0 ? focusAreas : ['逻辑结构'],
    targetSeconds,
    isBuiltin: Boolean(obj.isBuiltin) || DEFAULT_STRATEGIES.some((d) => d.id === id),
  }
}

export function parseStrategiesPayload(raw: unknown): RehearsalStrategy[] {
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object' && Array.isArray((raw as { strategies?: unknown }).strategies)
      ? (raw as { strategies: unknown[] }).strategies
      : []

  const parsed: RehearsalStrategy[] = []
  const seen = new Set<string>()
  for (let i = 0; i < list.length; i += 1) {
    const item = normalizeStrategy(list[i], i)
    if (!item || seen.has(item.id)) continue
    seen.add(item.id)
    parsed.push(item)
  }

  return parsed.length > 0 ? parsed : cloneDefaultStrategies()
}

export function serializeStrategiesPayload(strategies: RehearsalStrategy[]): string {
  return JSON.stringify(
    {
      version: 1,
      updatedAt: new Date().toISOString(),
      strategies,
    },
    null,
    2,
  )
}

export function upsertStrategy(
  strategies: RehearsalStrategy[],
  next: RehearsalStrategy,
): RehearsalStrategy[] {
  const idx = strategies.findIndex((s) => s.id === next.id)
  if (idx >= 0) {
    return strategies.map((s, i) => (i === idx ? next : s))
  }
  return [...strategies, next]
}

export function deleteStrategyById(
  strategies: RehearsalStrategy[],
  id: string,
): RehearsalStrategy[] {
  const target = strategies.find((s) => s.id === id)
  if (!target || target.isBuiltin) return strategies
  const remaining = strategies.filter((s) => s.id !== id)
  return remaining.length > 0 ? remaining : cloneDefaultStrategies()
}

export function resolveActiveStrategy(
  strategies: RehearsalStrategy[],
  strategyId?: string,
  strictnessFallback: StrictnessLevel = 'senior',
): RehearsalStrategy {
  if (strategyId) {
    const exact = strategies.find((s) => s.id === strategyId)
    if (exact) return exact
  }
  const byLevel = strategies.find((s) => s.id === strictnessFallback || s.baseLevel === strictnessFallback)
  return byLevel || strategies[0] || DEFAULT_STRATEGIES[1]!
}
