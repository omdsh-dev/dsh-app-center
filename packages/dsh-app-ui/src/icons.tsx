/**
 * Minimal semantic SVG icons using `currentColor` — zero external icon dependencies.
 */
import React from 'react'

export interface IconProps {
  size?: number
  className?: string
}

export function QuietSpinner({ size = 14, className }: IconProps) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={className ? `dui-spinner ${className}` : 'dui-spinner'}
      aria-hidden="true"
      focusable="false"
    >
      {rays.map((deg, idx) => (
        <line
          key={deg}
          x1={8}
          y1={2.2}
          x2={8}
          y2={4.4}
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

export function ArrowUpIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 12.75V3.5M4 7.25L8 3.25l4 4" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowDownIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3.25v9.25M4 8.75L8 12.75l4-4" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StopIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={4} y={4} width={8} height={8} rx={1.6} fill="currentColor" />
    </svg>
  )
}

export function MicIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={5.75} y={2.25} width={4.5} height={7.5} rx={2.25} stroke="currentColor" strokeWidth={1.4} />
      <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function CheckIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronRightIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M6 3.75L10.25 8 6 12.25" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.75 6L8 10.25 12.25 6" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronUpIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.75 10L8 5.75 12.25 10" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PlusIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3.25v9.5M3.25 8h9.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function HistoryIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.75 8a5.25 5.25 0 1 0 1.4-3.58L2.75 5.8" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.75 3.25v2.6h2.6" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 5.25V8l2 1.25" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TrashIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PlayIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M5 3.6v8.8L12.4 8 5 3.6z" fill="currentColor" />
    </svg>
  )
}

export function BranchIcon({ size = 11, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={4.5} cy={4} r={1.5} stroke="currentColor" strokeWidth={1.3} />
      <circle cx={4.5} cy={12} r={1.5} stroke="currentColor" strokeWidth={1.3} />
      <circle cx={11.5} cy={8} r={1.5} stroke="currentColor" strokeWidth={1.3} />
      <path d="M4.5 5.5v5M4.5 8h5.5" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  )
}

export function BoxSelectIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={3} width={11.5} height={10} rx={2} stroke="currentColor" strokeWidth={1.45} strokeDasharray="3 2" />
    </svg>
  )
}

export function ArrowDrawIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3 13L13 3M6.75 3H13v6.25" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PenDrawIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M11.6 2.4a1.6 1.6 0 0 1 2.2 2.2L6 12.4 2.5 13.5 3.6 10l8-7.6z" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function UndoIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 6.5h6a3.5 3.5 0 1 1 0 7H6M6 4L3.5 6.5 6 9" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CopyIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={5.25} y={5.25} width={8} height={8} rx={1.5} stroke="currentColor" strokeWidth={1.35} />
      <path d="M10.75 5.25V3.75a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1.5" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
    </svg>
  )
}

export function AlertCircleIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={8} cy={8} r={6} stroke="currentColor" strokeWidth={1.45} />
      <path d="M8 5v3.4M8 11h.01" stroke="currentColor" strokeWidth={1.55} strokeLinecap="round" />
    </svg>
  )
}

export function WrenchIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M10.8 2.6a3.2 3.2 0 0 0-3.9 4.3L3.1 10.7a1.5 1.5 0 1 0 2.1 2.1l3.8-3.8a3.2 3.2 0 0 0 4.3-3.9l-1.9 1.9-1.6-.4-.4-1.6 1.4-2.4z" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function FileTextIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4.25 2.5h5L12.5 5.75v7.75a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M5.75 8h4.5M5.75 10.5h3" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  )
}

export function ImageIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.5} y={3} width={11} height={10} rx={1.75} stroke="currentColor" strokeWidth={1.3} />
      <circle cx={6} cy={6.25} r={1} fill="currentColor" />
      <path d="M3.25 11.25l3-3 2.25 2 2-1.75 2.25 2.75" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SparklesIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" />
    </svg>
  )
}

export function SearchIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={7.25} cy={7.25} r={4.5} stroke="currentColor" strokeWidth={1.4} />
      <path d="M10.75 10.75L13.5 13.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function PinIcon({ size = 12, className, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M5.75 2.75h4.5l-.6 3.6 1.85 1.85v1.05H4.5V8.2l1.85-1.85-.6-3.6z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path d="M8 9.25V13.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

export function PencilIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M11.2 2.6a1.45 1.45 0 0 1 2.05 2.05L6.1 11.8l-2.85.75.75-2.85 7.2-7.1z" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LayersIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2.5L2.5 5.5 8 8.5l5.5-3L8 2.5z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M2.5 8.25L8 11.25l5.5-3M2.5 10.75L8 13.75l5.5-3" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ContextInjectIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.75 9.75v2.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-2.5" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 2.5v6.75M5.5 6.75L8 9.25l2.5-2.5" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ThinkingIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={8} cy={8} r={2} stroke="currentColor" strokeWidth={1.4} />
      <ellipse cx={8} cy={8} rx={5.75} ry={2.75} transform="rotate(-30 8 8)" stroke="currentColor" strokeWidth={1.35} />
      <ellipse cx={8} cy={8} rx={5.75} ry={2.75} transform="rotate(30 8 8)" stroke="currentColor" strokeWidth={1.35} />
    </svg>
  )
}

export function TerminalIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={3} width={11.5} height={10} rx={2} stroke="currentColor" strokeWidth={1.45} />
      <path d="M4.75 6.5L7 8.25 4.75 10M8.25 10h2.75" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CodeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M5.25 5L2.5 8l2.75 3M10.75 5L13.5 8l-2.75 3M9.1 3.75L6.9 12.25" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function EditIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M11.35 2.65a1.5 1.5 0 0 1 2.1 2.1L6.2 12l-3 .75.75-3 7.4-7.1z" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.75 4.25l2 2" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

export function GlobeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={8} cy={8} r={5.75} stroke="currentColor" strokeWidth={1.4} />
      <ellipse cx={8} cy={8} rx={2.6} ry={5.75} stroke="currentColor" strokeWidth={1.3} />
      <path d="M2.5 8h11" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  )
}

export function MessageSquareIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3 4a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 13 4v5.25a1.5 1.5 0 0 1-1.5 1.5H6.5L3.5 13v-2.25A1.5 1.5 0 0 1 3 9.25V4z" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  )
}
