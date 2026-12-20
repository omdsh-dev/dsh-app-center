/**
 * Minimal semantic SVG icons using `currentColor` — zero external icon imports.
 */
import React from 'react'

interface IconProps {
  size?: number
  className?: string
}

export function PlusIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3.25v9.5M3.25 8h9.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function SidebarIcon({ size }: { size?: number | null }) {
  const edge = size == null ? 18 : size
  return (
    <svg width={edge} height={edge} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <rect x={3.25} y={3.25} width={5.5} height={5.5} rx={1.5} stroke="currentColor" strokeWidth={1.4} />
      <rect x={11.25} y={3.25} width={5.5} height={5.5} rx={1.5} stroke="currentColor" strokeWidth={1.4} />
      <rect x={3.25} y={11.25} width={5.5} height={5.5} rx={1.5} stroke="currentColor" strokeWidth={1.4} />
      <path d="M14 11.5v5M11.5 14h5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

export function EmptyArt() {
  return (
    <svg className="dsh-app-center-empty-art" width={64} height={64} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <rect x={9} y={10.5} width={22} height={22} rx={6} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.3} />
      <rect x={35} y={10.5} width={20} height={20} rx={5} stroke="currentColor" strokeWidth={1.3} />
      <rect x={9} y={36.5} width={20} height={20} rx={5} stroke="currentColor" strokeWidth={1.3} />
      <path d="M45 36.5v20M35 46.5h20" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
    </svg>
  )
}

export function AppFallbackIcon({ size = 22, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={3.5} y={3.5} width={7.5} height={7.5} rx={2} fill="currentColor" fillOpacity={0.18} stroke="currentColor" strokeWidth={1.5} />
      <rect x={13} y={3.5} width={7.5} height={7.5} rx={2} stroke="currentColor" strokeWidth={1.5} />
      <rect x={3.5} y={13} width={7.5} height={7.5} rx={2} stroke="currentColor" strokeWidth={1.5} />
      <rect x={13} y={13} width={7.5} height={7.5} rx={2} stroke="currentColor" strokeWidth={1.5} />
    </svg>
  )
}

export function PlayIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M5 3.6v8.8L12.4 8 5 3.6z" fill="currentColor" />
    </svg>
  )
}

export function StopIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={4} y={4} width={8} height={8} rx={1.5} fill="currentColor" />
    </svg>
  )
}

export function MicIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={5.75} y={2.25} width={4.5} height={7.5} rx={2.25} stroke="currentColor" strokeWidth={1.4} />
      <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}

export function ArrowLeftIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M9.75 3.5L5.25 8l4.5 4.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ExternalLinkIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RefreshIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M13 8a5 5 0 1 1-1.35-3.42M13 2.75v2.75h-2.75" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SparklesIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" />
    </svg>
  )
}

export function TrashIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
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

export function ExpandIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ShieldAlertIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2l5 2v3.75c0 3.1-2.1 5.3-5 6.25-2.9-.95-5-3.15-5-6.25V4l5-2z" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M8 5.75v2.75M8 10.75h.01" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

export function SendIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.75 8h10.5M8.75 3.75L13 8l-4.25 4.25" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 12-ray quiet spinner per uiux-design (`960ms linear`, zero bounce). */
export function QuietSpinner({ size = 14, className }: IconProps) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={className ? `dsh-app-center-spinner ${className}` : 'dsh-app-center-spinner'}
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

export function GearIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={12} cy={12} r={3} stroke="currentColor" strokeWidth={1.7} />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SearchIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={11} cy={11} r={7} stroke="currentColor" strokeWidth={1.8} />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  )
}

export function MoreHorizontalIcon({ size = 15, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={3.5} cy={8} r={1.2} fill="currentColor" />
      <circle cx={8} cy={8} r={1.2} fill="currentColor" />
      <circle cx={12.5} cy={8} r={1.2} fill="currentColor" />
    </svg>
  )
}

export function FolderIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.25 4.25A1.25 1.25 0 0 1 3.5 3h2.6l1.25 1.5h5.15a1.25 1.25 0 0 1 1.25 1.25v5.75a1.25 1.25 0 0 1-1.25 1.25H3.5a1.25 1.25 0 0 1-1.25-1.25V4.25z" stroke="currentColor" strokeWidth={1.35} strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 12.75V3.5M4 7.25L8 3.25l4 4" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
