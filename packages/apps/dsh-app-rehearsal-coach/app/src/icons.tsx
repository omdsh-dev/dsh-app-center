/**
 * Crisp 1.5px stroke SVG icons for 实战演练 (`rehearsal-coach`).
 * Zero external icon-library dependency so the app builds cleanly with root node_modules.
 */
import React from 'react'

export interface IconProps {
  size?: number
  className?: string
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
  focusable: false as const,
})

export function MicIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="9" y="2.5" width="6" height="11" rx="3" />
      <path d="M5 10.5a7 7 0 0 0 14 0" />
      <line x1="12" y1="17.5" x2="12" y2="21.5" />
      <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" />
    </svg>
  )
}

export function StopCircleIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9.5" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function VolumeOnIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.8 5.8a9 9 0 0 1 0 12.4" />
    </svg>
  )
}

export function VolumeOffIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5" />
      <line x1="21" y1="9" x2="15" y2="15" />
      <line x1="15" y1="9" x2="21" y2="15" />
    </svg>
  )
}

export function InterruptBoltIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="13 2 4.5 13.5 11.5 13.5 10.5 22 19.5 10.5 12.5 10.5 13 2" />
    </svg>
  )
}

export function BriefcaseIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
      <path d="M3 12.5h18" />
    </svg>
  )
}

export function PresentationIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="3.5" width="19" height="12.5" rx="2" />
      <path d="M12 16v4.5" />
      <path d="M8 20.5h8" />
      <path d="M7.5 11.5l3-3 2.5 2 3.5-3.5" />
    </svg>
  )
}

export function PitchIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <line x1="8.5" y1="10" x2="15.5" y2="10" />
      <line x1="8.5" y1="13.5" x2="13" y2="13.5" />
    </svg>
  )
}

export function ScreenSyncIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="2.5" y="4" width="19" height="13" rx="2" />
      <path d="M8.5 20.5h7" />
      <path d="M12 17v3.5" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  )
}

export function FloatingPillIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <rect x="11" y="11" width="7.5" height="5.5" rx="1.5" fill="currentColor" fillOpacity="0.2" />
    </svg>
  )
}

export function FolderCodeIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3 6.5a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11z" />
      <path d="M10 12.5l-1.8 1.8L10 16" />
      <path d="M14 12.5l1.8 1.8L14 16" />
    </svg>
  )
}

export function FileUploadIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2.5 14 8 19.5 8" />
      <line x1="12" y1="17" x2="12" y2="11" />
      <polyline points="9.5 13.5 12 11 14.5 13.5" />
    </svg>
  )
}

export function BookNoteIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2.5H20v19H6.5A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5z" />
    </svg>
  )
}

export function SparkleIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3l2.2 6.2L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.8L12 3z" />
    </svg>
  )
}

export function SendIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="6.5 10.5 12 5 17.5 10.5" />
    </svg>
  )
}

export function HistoryClockIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  )
}

export function ChartRadarIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 2.5 21 9 17.5 19.5 6.5 19.5 3 9 12 2.5" />
      <polygon points="12 7 16.5 10.5 15 16 9 16 7.5 10.5 12 7" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12.5 11 15 16 9.5" />
    </svg>
  )
}

export function CloseXIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

export function TrashBinIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polyline points="3.5 6 5.5 6 20.5 6" />
      <path d="M18.5 6l-1 14a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2l-1-14" />
      <path d="M9 6V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V6" />
    </svg>
  )
}

export function ChevronLeftIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

export function ChevronRightIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

export function RefreshIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M20 11a8 8 0 1 0 1.4 4.5" />
      <polyline points="20 4 20 11 13 11" />
    </svg>
  )
}

export function PlusIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

export function ArrowLeftIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="11.5 5.5 5 12 11.5 18.5" />
    </svg>
  )
}

export function SlidersIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="4" y1="6.5" x2="20" y2="6.5" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17.5" x2="20" y2="17.5" />
      <circle cx="9" cy="6.5" r="2" fill="var(--rc-bg-surface, #fff)" />
      <circle cx="15.5" cy="12" r="2" fill="var(--rc-bg-surface, #fff)" />
      <circle cx="10.5" cy="17.5" r="2" fill="var(--rc-bg-surface, #fff)" />
    </svg>
  )
}

export function EditPenIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  )
}

export function FileTextIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2.5 14 8 19.5 8" />
      <line x1="8.5" y1="13" x2="15.5" y2="13" />
      <line x1="8.5" y1="16.5" x2="13.5" y2="16.5" />
    </svg>
  )
}

export function MoreHorizontalIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function PlayIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="7 4.5 19.5 12 7 19.5 7 4.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LayersIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <polygon points="12 3 21 7.8 12 12.6 3 7.8 12 3" />
      <polyline points="3 12.5 12 17.3 21 12.5" />
      <polyline points="3 17 12 21.5 21 17" />
    </svg>
  )
}

export function MicOffIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <line x1="2.5" y1="2.5" x2="21.5" y2="21.5" />
      <path d="M9 9v1.5a3 3 0 0 0 5.12 2.12" />
      <path d="M15 9.34V5.5a3 3 0 0 0-5.94-.6" />
      <path d="M17 16.95A7 7 0 0 1 5 10.5" />
      <path d="M19 10.5a7 7 0 0 1-.11 1.23" />
      <line x1="12" y1="17.5" x2="12" y2="21.5" />
      <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" />
    </svg>
  )
}

export function PauseIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6.5" y="4.5" width="3.8" height="15" rx="1" fill="currentColor" stroke="none" />
      <rect x="13.7" y="4.5" width="3.8" height="15" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function HeadphonesIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3.5 18v-5.5a8.5 8.5 0 0 1 17 0V18" />
      <path d="M20.5 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
      <path d="M3.5 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2h-3z" />
    </svg>
  )
}
