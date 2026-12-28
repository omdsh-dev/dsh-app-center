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

/**
 * Stacked app-cards + creation spark emblem for the DSH sidebar (matches icon.svg).
 * Crisp monochrome stroke at 16-20px with zero resemblance to the 4-square grid icon.
 */
export function SidebarIcon({ size }: { size?: number | null }) {
  const edge = size == null ? 18 : size
  return (
    <svg width={edge} height={edge} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M11.6 4.6H16.6A2.8 2.8 0 0 1 19.4 7.4V12.4"
        stroke="currentColor"
        strokeOpacity={0.6}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <rect x={4.6} y={9.6} width={9.8} height={9.8} rx={2.8} stroke="currentColor" strokeWidth={1.8} />
      <path
        d="M9.5 11.6C9.79 13.282 10.718 14.21 12.4 14.5C10.718 14.79 9.79 15.718 9.5 17.4C9.21 15.718 8.282 14.79 6.6 14.5C8.282 14.21 9.21 13.282 9.5 11.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Minimal stacked app-cards & spark empty-state emblem matching App Center's brand mark. */
export function EmptyArt() {
  return (
    <svg
      className="dsh-app-center-empty-art"
      width={64}
      height={64}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M30 14H43A7 7 0 0 1 50 21V34"
        stroke="currentColor"
        strokeOpacity={0.28}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <rect
        x={14}
        y={24}
        width={26}
        height={26}
        rx={7}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="currentColor"
        strokeOpacity={0.5}
        strokeWidth={1.5}
      />
      <path
        d="M27 30.5C27.65 34.27 29.73 36.35 33.5 37C29.73 37.65 27.65 39.73 27 43.5C26.35 39.73 24.27 37.65 20.5 37C24.27 36.35 26.35 34.27 27 30.5Z"
        fill="currentColor"
        fillOpacity={0.78}
      />
      <circle cx={49.5} cy={14.5} r={2} fill="currentColor" fillOpacity={0.35} />
      <circle cx={14.5} cy={49.5} r={1.6} fill="currentColor" fillOpacity={0.28} />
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

export function DownloadIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2.75v7.5M5 7.5L8 10.5l3-3M2.75 12.25v.5a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1v-.5" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function EditIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M11.35 2.65a1.5 1.5 0 0 1 2.12 2.12l-7.2 7.2-2.77.65.65-2.77 7.2-7.2z" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LayoutSidebarIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={2.75} width={11.5} height={10.5} rx={2} stroke="currentColor" strokeWidth={1.35} />
      <path d="M6 2.75v10.5" stroke="currentColor" strokeWidth={1.35} />
    </svg>
  )
}

export function AppWindowIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={2.75} width={11.5} height={10.5} rx={2} stroke="currentColor" strokeWidth={1.35} />
      <path d="M2.25 6h11.5" stroke="currentColor" strokeWidth={1.35} />
      <circle cx={4.25} cy={4.4} r={0.55} fill="currentColor" />
      <circle cx={6} cy={4.4} r={0.55} fill="currentColor" />
    </svg>
  )
}

export function LayersIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2.5L2.5 5.5 8 8.5l5.5-3L8 2.5zM2.5 8.25L8 11.25l5.5-3M2.5 11L8 14l5.5-3" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function UploadIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 10.5V3M5 5.75L8 2.75l3 3M2.75 12.25v.5a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1v-.5" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PauseIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={4.25} y={3.25} width={2.5} height={9.5} rx={0.9} fill="currentColor" />
      <rect x={9.25} y={3.25} width={2.5} height={9.5} rx={0.9} fill="currentColor" />
    </svg>
  )
}

export function BookOpenIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.25 3.75h3.75a2 2 0 0 1 2 2v7.5a1.5 1.5 0 0 0-1.5-1.5H2.25v-8zM13.75 3.75H10a2 2 0 0 0-2 2v7.5a1.5 1.5 0 0 1 1.5-1.5h4.25v-8z" stroke="currentColor" strokeWidth={1.35} strokeLinejoin="round" />
    </svg>
  )
}

export function PackageIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2.25L13.25 5v6L8 13.75 2.75 11V5L8 2.25zM8 7.75V13.75M8 7.75L13.25 5M8 7.75L2.75 5" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" />
    </svg>
  )
}

export function ArchiveIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={2.75} width={11.5} height={3} rx={1} stroke="currentColor" strokeWidth={1.35} />
      <path d="M3.25 5.75v6.5a1.25 1.25 0 0 0 1.25 1.25h7a1.25 1.25 0 0 0 1.25-1.25v-6.5M6.5 8.75h3" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SlidersIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.5 4.5h7M12 4.5h1.5M2.5 8h2M7 8h6.5M2.5 11.5h8.5M13.5 11.5H13.5" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
      <circle cx={10.75} cy={4.5} r={1.4} stroke="currentColor" strokeWidth={1.3} />
      <circle cx={5.75} cy={8} r={1.4} stroke="currentColor" strokeWidth={1.3} />
      <circle cx={12} cy={11.5} r={1.4} stroke="currentColor" strokeWidth={1.3} />
    </svg>
  )
}

export function WandIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M2.5 13.5l7.75-7.75M8.25 4.75l3 3M11.5 2v2M13 3.5h-2M5.5 2.5v1.5M6.25 3.25h-1.5M12.5 8.5V10M13.25 9.25h-1.5" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function FloatingPanelIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={2.75} width={11.5} height={10.5} rx={2} stroke="currentColor" strokeWidth={1.35} />
      <rect x={7.25} y={7.25} width={4.75} height={4} rx={1} fill="currentColor" fillOpacity={0.22} stroke="currentColor" strokeWidth={1.25} />
    </svg>
  )
}

export function KeyboardIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={1.75} y={3.75} width={12.5} height={8.5} rx={1.75} stroke="currentColor" strokeWidth={1.35} />
      <path d="M4.25 6.5h1M6.75 6.5h1M9.25 6.5h1M11.75 6.5h.5M4.5 9.5h7" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
    </svg>
  )
}

export function ShieldCheckIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 2l5 2v3.75c0 3.1-2.1 5.3-5 6.25-2.9-.95-5-3.15-5-6.25V4l5-2z" stroke="currentColor" strokeWidth={1.35} strokeLinejoin="round" />
      <path d="M5.75 8.15l1.6 1.6 3-3.25" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ZapIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M8.9 1.85L3.35 8.75h4.3L7.1 14.15l5.55-6.9h-4.3l.55-5.4z"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GridAppsIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2.25} y={2.25} width={4.5} height={4.5} rx={1.1} stroke="currentColor" strokeWidth={1.35} />
      <rect x={9.25} y={2.25} width={4.5} height={4.5} rx={1.1} stroke="currentColor" strokeWidth={1.35} />
      <rect x={2.25} y={9.25} width={4.5} height={4.5} rx={1.1} stroke="currentColor" strokeWidth={1.35} />
      <rect x={9.25} y={9.25} width={4.5} height={4.5} rx={1.1} stroke="currentColor" strokeWidth={1.35} />
    </svg>
  )
}

export function PlugIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M6 2.5v3M10 2.5v3M4.25 5.5h7.5v2.25a3.75 3.75 0 0 1-7.5 0V5.5zM8 11.5v2.25"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function WorkflowIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2} y={2.5} width={4.25} height={4} rx={1} stroke="currentColor" strokeWidth={1.3} />
      <rect x={9.75} y={9.5} width={4.25} height={4} rx={1} stroke="currentColor" strokeWidth={1.3} />
      <path
        d="M6.25 4.5h2.25a1.5 1.5 0 0 1 1.5 1.5v1.25M9.75 11.5H7.5A1.5 1.5 0 0 1 6 10V8.75"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={11.85} cy={4.5} r={1.35} stroke="currentColor" strokeWidth={1.3} />
    </svg>
  )
}

export function RotateCcwIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M3.25 6.5A5 5 0 1 1 4.4 11.35M3 3.25v3.25h3.25"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowsExchangeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M3 5.5h9.5M10 3l2.5 2.5L10 8M13 10.5H3.5M6 8l-2.5 2.5L6 13"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowDownIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M8 3.25v9.25M4 8.75L8 12.75l4-4" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MonitorIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={2} y={2.5} width={12} height={8.5} rx={1.6} stroke="currentColor" strokeWidth={1.35} />
      <path d="M5.75 13.5h4.5M8 11v2.5" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
    </svg>
  )
}

export function CropIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4.5 2v9.5H14M2 4.5h9.5V14" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ClipboardIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x={5.25} y={2} width={5.5} height={2.5} rx={0.9} stroke="currentColor" strokeWidth={1.3} />
      <path d="M5.25 3.25H4a1.25 1.25 0 0 0-1.25 1.25v8.25A1.25 1.25 0 0 0 4 14h8a1.25 1.25 0 0 0 1.25-1.25V4.5A1.25 1.25 0 0 0 12 3.25h-1.25" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TextSelectIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3 3.75h10M3 7.25h6.5M3 10.75h4.5" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
      <path d="M11.75 7.5v5.5M10.25 7.5h3M10.25 13h3" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" />
    </svg>
  )
}

export function MessageSquareIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 2.75h9A1.5 1.5 0 0 1 14 4.25v6a1.5 1.5 0 0 1-1.5 1.5H6.5l-3.25 2v-2H3.5A1.5 1.5 0 0 1 2 10.25v-6a1.5 1.5 0 0 1 1.5-1.5z" stroke="currentColor" strokeWidth={1.35} strokeLinejoin="round" />
    </svg>
  )
}

export function GlobeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={8} cy={8} r={5.75} stroke="currentColor" strokeWidth={1.35} />
      <ellipse cx={8} cy={8} rx={2.5} ry={5.75} stroke="currentColor" strokeWidth={1.25} />
      <path d="M2.5 8h11" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" />
    </svg>
  )
}

export function AlertTriangleIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M7.14 2.72a1 1 0 0 1 1.72 0l5.2 8.84A1 1 0 0 1 13.2 13H2.8a1 1 0 0 1-.86-1.44l5.2-8.84z" stroke="currentColor" strokeWidth={1.35} strokeLinejoin="round" />
      <path d="M8 6.25v2.75M8 11h.01" stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" />
    </svg>
  )
}

export function AccessibilityIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <circle cx={8} cy={3.25} r={1.35} stroke="currentColor" strokeWidth={1.3} />
      <path d="M3.25 6.25h9.5M8 6.25v3.5M6 13.5l2-3.75 2 3.75" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
