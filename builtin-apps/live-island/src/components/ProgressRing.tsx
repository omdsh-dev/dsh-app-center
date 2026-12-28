/**
 * Circular SVG progress ring for Dynamic Island compact pill & session cards.
 * Respects light/dark theme tokens (`--dui-accent`, `--dui-success`, `--dui-warn`).
 */
import React from 'react'

export interface ProgressRingProps {
  /** Progress ratio in [0, 1]. */
  ratio: number
  /** Whether there are active Timeline tasks backing `ratio`. */
  hasTasks?: boolean
  running?: boolean
  attention?: boolean
  done?: boolean
  size?: number
  strokeWidth?: number
  className?: string
}

export function ProgressRing({
  ratio,
  hasTasks = false,
  running = false,
  attention = false,
  done = false,
  size = 24,
  strokeWidth = 2.6,
  className,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  // When running with no timeline tasks yet, show a subtle 28% rotating arc
  const indeterminate = running && !hasTasks
  const effectiveRatio = indeterminate ? 0.28 : hasTasks ? Math.max(clamped, running ? 0.08 : 0) : 0
  const dashOffset = circumference * (1 - effectiveRatio)

  const tone = attention
    ? 'attention'
    : done && !running
      ? 'done'
      : running || hasTasks
        ? 'active'
        : 'idle'

  return (
    <span
      className={[
        'li-ring',
        indeterminate ? 'is-indeterminate' : '',
        running ? 'is-running' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-tone={tone}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="li-ring-svg">
        <circle
          className="li-ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
        />
        {effectiveRatio > 0 && (
          <circle
            className="li-ring-arc"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        )}
      </svg>
      <span className="li-ring-core" data-tone={tone} />
    </span>
  )
}
