/**
 * Official `@changfenhuang/dsh-genui/embed` Scorecard Renderer + Native SVG Radar Fallback.
 *
 * Configures `setGenuiAssetBase` synchronously at module load to match DSH embedded
 * iframe paths (`/v1/apps/:appId/t/:token/sdk/genui-assets/`) and standalone shell paths.
 */
import React, { useMemo, useState } from 'react'
import {
  ErrorBoundary,
  GenuiBlock,
  isRenderableProcess,
  processGenuiSpec,
  setGenuiAssetBase,
  type GenuiSpec,
} from '@changfenhuang/dsh-genui/embed'
import type { RehearsalScorecard, RehearsalTurn } from '../types.ts'

let assetBaseConfigured = false

function resolveEmbeddedAssetBaseSync(): string | null {
  if (typeof window === 'undefined') return null
  const embed = window.__DSH_APP_EMBED__
  if (embed?.httpUrl && embed.appId && embed.token) {
    const base = embed.httpUrl.replace(/\/+$/, '')
    return `${base}/v1/apps/${encodeURIComponent(embed.appId)}/t/${encodeURIComponent(embed.token)}/sdk/genui-assets/`
  }
  try {
    const match = /^(\/v1\/apps\/[^/]+\/t\/[^/]+)\//.exec(window.location.pathname || '')
    if (match) {
      const origin =
        window.location.origin && window.location.origin !== 'null'
          ? window.location.origin.replace(/\/+$/, '')
          : ''
      return `${origin}${match[1]}/sdk/genui-assets/`
    }
  } catch {
    // ignore
  }
  return null
}

export function initGenuiAssetBase(): void {
  if (assetBaseConfigured) return
  assetBaseConfigured = true
  const embeddedBase = resolveEmbeddedAssetBaseSync()
  if (embeddedBase) {
    try {
      setGenuiAssetBase(embeddedBase)
    } catch {
      // ignore
    }
    return
  }
  try {
    setGenuiAssetBase('/sdk/genui-assets/')
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    void window.DSHApp?.getRuntimeConfig?.()
      .then((cfg) => {
        if (cfg?.httpUrl) {
          const base = cfg.httpUrl.replace(/\/+$/, '')
          try {
            setGenuiAssetBase(`${base}/sdk/genui-assets/`)
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {})
  }
}

initGenuiAssetBase()

const DIMENSION_LABELS: Array<{ key: keyof RehearsalScorecard['dimensions']; label: string }> = [
  { key: 'logic', label: '逻辑结构' },
  { key: 'depth', label: '切题深度' },
  { key: 'conciseness', label: '表达精炼' },
  { key: 'pacing', label: '语速节奏' },
  { key: 'adaptability', label: '应变能力' },
]

export function buildScorecardGenuiSpec(
  scorecard: RehearsalScorecard,
  turns: RehearsalTurn[],
): GenuiSpec {
  const userTurns = turns.filter((t) => t.role === 'user')
  const radarData = DIMENSION_LABELS.map((d) => ({
    label: d.label,
    value: scorecard.dimensions[d.key],
  }))
  const pacingData = userTurns.map((t, idx) => ({
    label: `第${idx + 1}轮`,
    value: t.metrics?.wpm || scorecard.avgWpm || 175,
  }))
  const fillerData = userTurns.map((t, idx) => ({
    label: `第${idx + 1}轮`,
    value: t.metrics?.fillerCount ?? 0,
  }))

  const items: unknown[] = [
    {
      type: 'grid',
      cols: 2,
      items: [
        {
          type: 'echart',
          title: '五维能力雷达图',
          height: 256,
          preset: 'radar',
          palette: ['#4176E6'],
          series: [
            {
              label: '本场得分',
              color: '#4176E6',
              data: radarData,
            },
          ],
          data: radarData,
        },
        pacingData.length > 0
          ? {
              type: 'echart',
              title: '各轮语速与填充词节奏',
              height: 256,
              option: {
                color: ['#4176E6', '#D97706'],
                tooltip: { trigger: 'axis' },
                grid: { top: 24, left: 46, right: 20, bottom: 58 },
                legend: { bottom: 4, itemGap: 18 },
                xAxis: {
                  type: 'category',
                  data: pacingData.map((d) => d.label),
                  axisLabel: { margin: 12 },
                },
                yAxis: { type: 'value' },
                series: [
                  {
                    name: '语速 (字/分)',
                    type: 'line',
                    smooth: true,
                    showSymbol: true,
                    symbolSize: 7,
                    itemStyle: { color: '#4176E6' },
                    lineStyle: { color: '#4176E6', width: 2.2 },
                    data: pacingData.map((d) => d.value),
                  },
                  {
                    name: '填充词 (次×20)',
                    type: 'line',
                    smooth: true,
                    showSymbol: true,
                    symbolSize: 7,
                    itemStyle: { color: '#D97706' },
                    lineStyle: { color: '#D97706', width: 2.2 },
                    data: fillerData.map((d) => d.value * 20),
                  },
                ],
              },
            }
          : {
              type: 'echart',
              title: '五维能力分布',
              height: 256,
              preset: 'bar',
              palette: ['#4176E6'],
              data: radarData,
            },
      ],
    },
  ]

  return {
    title: `GenUI 演练表现分析（综合 ${scorecard.overallScore} 分 · ${scorecard.grade}）`,
    items,
  }
}

function NativeSvgRadarAndPacing({
  scorecard,
  turns,
}: {
  scorecard: RehearsalScorecard
  turns: RehearsalTurn[]
}) {
  const cx = 130
  const cy = 118
  const maxR = 82
  const levels = [0.25, 0.5, 0.75, 1]

  const angleFor = (idx: number) => -Math.PI / 2 + (idx * 2 * Math.PI) / 5
  const pointAt = (idx: number, ratio: number) => {
    const a = angleFor(idx)
    return {
      x: cx + Math.cos(a) * maxR * ratio,
      y: cy + Math.sin(a) * maxR * ratio,
    }
  }

  const dataPolygon = DIMENSION_LABELS.map((d, idx) => {
    const pt = pointAt(idx, Math.max(0.08, scorecard.dimensions[d.key] / 100))
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
  }).join(' ')

  const userTurns = turns.filter((t) => t.role === 'user')
  const wpmValues = userTurns.map((t) => t.metrics?.wpm || 0).filter((v) => v > 0)
  const maxWpm = Math.max(260, ...wpmValues)

  return (
    <div className="rc-native-charts-grid">
      <div className="rc-chart-card">
        <div className="rc-chart-card-head">
          <span className="rc-chart-card-title">五维能力雷达</span>
          <span className="rc-chart-card-meta dsh-num">满分 100</span>
        </div>
        <svg viewBox="0 0 260 236" className="rc-radar-svg" role="img" aria-label="五维能力雷达图">
          {levels.map((lv) => (
            <polygon
              key={lv}
              points={DIMENSION_LABELS.map((_, idx) => {
                const p = pointAt(idx, lv)
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
              }).join(' ')}
              className="rc-radar-grid"
            />
          ))}
          {DIMENSION_LABELS.map((_, idx) => {
            const p = pointAt(idx, 1)
            return <line key={idx} x1={cx} y1={cy} x2={p.x} y2={p.y} className="rc-radar-axis" />
          })}
          <polygon points={dataPolygon} className="rc-radar-area" />
          {DIMENSION_LABELS.map((d, idx) => {
            const val = scorecard.dimensions[d.key]
            const pt = pointAt(idx, Math.max(0.08, val / 100))
            const labelPt = pointAt(idx, 1.24)
            return (
              <g key={d.key}>
                <circle cx={pt.x} cy={pt.y} r="3.6" className="rc-radar-dot" />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="rc-radar-label"
                >
                  {d.label}
                </text>
                <text
                  x={labelPt.x}
                  y={labelPt.y + 13}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="rc-radar-score"
                >
                  {val}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="rc-chart-card">
        <div className="rc-chart-card-head">
          <span className="rc-chart-card-title">各轮语速与填充词节奏</span>
          <span className="rc-chart-card-meta dsh-num">理想区间 150–240 字/分</span>
        </div>
        <div className="rc-dim-bars">
          {DIMENSION_LABELS.map((d) => {
            const val = scorecard.dimensions[d.key]
            const tone = val >= 84 ? 'is-ok' : val >= 70 ? 'is-accent' : 'is-warn'
            return (
              <div key={d.key} className="rc-dim-bar-row">
                <span className="rc-dim-bar-name">{d.label}</span>
                <div className="rc-dim-bar-track">
                  <div className={`rc-dim-bar-fill ${tone}`} style={{ width: `${val}%` }} />
                </div>
                <span className="rc-dim-bar-val dsh-num">{val}</span>
              </div>
            )
          })}
        </div>

        {userTurns.length > 0 && (
          <div className="rc-pacing-bars" aria-label="每轮语速对比">
            {userTurns.map((t, idx) => {
              const wpm = t.metrics?.wpm || 0
              const pct = Math.max(12, Math.min(100, Math.round((wpm / maxWpm) * 100)))
              const fillers = t.metrics?.fillerCount ?? 0
              return (
                <div key={t.id} className="rc-pacing-col" title={`第 ${idx + 1} 轮 · ${wpm} 字/分 · 填充词 ${fillers} 次`}>
                  <div className="rc-pacing-col-track">
                    <div
                      className={`rc-pacing-col-fill ${t.metrics?.pacingStatus === 'fast' ? 'is-warn' : 'is-accent'}`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="rc-pacing-col-wpm dsh-num">{wpm || '—'}</span>
                  <span className="rc-pacing-col-lbl">R{idx + 1}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export interface GenuiScorecardBlockProps {
  sessionId: string
  scorecard: RehearsalScorecard
  turns: RehearsalTurn[]
}

export function GenuiScorecardBlock({ sessionId, scorecard, turns }: GenuiScorecardBlockProps) {
  initGenuiAssetBase()
  const [chartMode, setChartMode] = useState<'genui' | 'svg'>('genui')

  const processed = useMemo(() => {
    try {
      const rawSpec = buildScorecardGenuiSpec(scorecard, turns)
      const res = processGenuiSpec(rawSpec)
      if (res.spec && isRenderableProcess(res)) {
        return res.spec
      }
      return res.spec || null
    } catch {
      return null
    }
  }, [scorecard, turns])

  const stateKey = `rc-scorecard:${sessionId}:${scorecard.generatedAt}`

  return (
    <div className="rc-genui-section">
      <div className="rc-genui-toolbar">
        <span className="rc-genui-badge">GenUI 五维可视化评分卡</span>
        <div className="rc-segmented rc-segmented-sm" role="tablist" aria-label="图表视图切换">
          <button
            type="button"
            role="tab"
            aria-selected={chartMode === 'genui'}
            className={`rc-seg-btn ${chartMode === 'genui' ? 'is-active' : ''}`}
            onClick={() => setChartMode('genui')}
          >
            交互图表 (GenUI)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={chartMode === 'svg'}
            className={`rc-seg-btn ${chartMode === 'svg' ? 'is-active' : ''}`}
            onClick={() => setChartMode('svg')}
          >
            极速雷达视图
          </button>
        </div>
      </div>

      {chartMode === 'genui' && processed ? (
        <div className="rc-genui-canvas">
          <ErrorBoundary key={stateKey} label="演练五维评分卡">
            <GenuiBlock key={stateKey} stateKey={stateKey} spec={processed} sessionId={sessionId} />
          </ErrorBoundary>
        </div>
      ) : (
        <NativeSvgRadarAndPacing scorecard={scorecard} turns={turns} />
      )}
    </div>
  )
}
