import React from 'react'

export interface IconProps {
  size?: number
  className?: string
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
  focusable: false as const,
})

export function BoltIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M9.2 1.75 3.6 8.8h4.2L6.8 14.25l5.6-7.05H8.2l1-5.45Z" />
    </svg>
  )
}

export function PlaySolidIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.2 3.1a.85.85 0 0 1 1.28-.73l7.9 4.9a.85.85 0 0 1 0 1.46l-7.9 4.9a.85.85 0 0 1-1.28-.73V3.1Z" />
    </svg>
  )
}

export function PauseIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x={3.75} y={2.75} width={2.75} height={10.5} rx={0.8} fill="currentColor" stroke="none" />
      <rect x={9.5} y={2.75} width={2.75} height={10.5} rx={0.8} fill="currentColor" stroke="none" />
    </svg>
  )
}

export function StopSolidIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <rect x={3} y={3} width={10} height={10} rx={2} />
    </svg>
  )
}

export function HandIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.2 8.2V3.2a.9.9 0 0 1 1.8 0v4.3" />
      <path d="M8 7.5V2.6a.9.9 0 0 1 1.8 0v5.1" />
      <path d="M9.8 7.7V3.8a.9.9 0 0 1 1.8 0v4.6" />
      <path d="M11.6 8.4V5.6a.9.9 0 0 1 1.8 0v4.4a4.4 4.4 0 0 1-4.4 4.4H7.7a4 4 0 0 1-3.3-1.8L2.6 9.8a.95.95 0 0 1 1.5-1.15L6.2 10.2V8.2" />
    </svg>
  )
}

export function MonitorIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x={1.75} y={2.5} width={12.5} height={8.5} rx={1.75} />
      <path d="M5.5 13.75h5M8 11v2.75" />
    </svg>
  )
}

export function SparkleIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8 6.6 6.6 8 2.2Z" />
    </svg>
  )
}

export function PlugIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6 2.25v3M10 2.25v3M4.25 5.25h7.5v2.2a3.75 3.75 0 0 1-7.5 0v-2.2ZM8 11.2v2.55" />
    </svg>
  )
}

export function ShieldCheckIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 1.8 13.2 3.9v3.6c0 3.2-2.2 5.4-5.2 6.7-3-1.3-5.2-3.5-5.2-6.7V3.9L8 1.8Z" />
      <path d="m5.7 8.1 1.6 1.6 3.1-3.2" />
    </svg>
  )
}

export function ClockIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx={8} cy={8} r={6} />
      <path d="M8 4.75V8l2.25 1.5" />
    </svg>
  )
}

export function TableIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x={2} y={2.5} width={12} height={11} rx={1.75} />
      <path d="M2 6h12M2 9.75h12M6.25 6v7.5" />
    </svg>
  )
}

export function PlusIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  )
}

export function TrashIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.5 4.25h11M5.75 4.25V2.9c0-.5.4-.9.9-.9h2.7c.5 0 .9.4.9.9v1.35M4 4.25l.6 8.5c.05.7.6 1.25 1.3 1.25h4.2c.7 0 1.25-.55 1.3-1.25l.6-8.5" />
    </svg>
  )
}

export function CopyIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x={5.25} y={5.25} width={8.25} height={8.25} rx={1.5} />
      <path d="M10.75 5.25V3.75a1.5 1.5 0 0 0-1.5-1.5h-5.5a1.5 1.5 0 0 0-1.5 1.5v5.5a1.5 1.5 0 0 0 1.5 1.5h1.5" />
    </svg>
  )
}

export function ArrowUpIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 12.5V3.5M4.5 7 8 3.5 11.5 7" />
    </svg>
  )
}

export function ArrowDownIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M8 3.5v9M4.5 9 8 12.5 11.5 9" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx={8} cy={8} r={6} />
      <path d="m5.5 8.1 1.7 1.7 3.4-3.5" />
    </svg>
  )
}

export function AlertIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx={8} cy={8} r={6} />
      <path d="M8 5v3.5M8 11h.01" />
    </svg>
  )
}

export function RotateCcwIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M3.2 6.2A5.25 5.25 0 1 1 4.2 11.4M3 3.2v3.1h3.1" />
    </svg>
  )
}

export function ExternalLinkIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5M12 9.2v3a1.3 1.3 0 0 1-1.3 1.3H3.8a1.3 1.3 0 0 1-1.3-1.3V5.3A1.3 1.3 0 0 1 3.8 4h3" />
    </svg>
  )
}

export function CameraIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2.25 5.25h2l1.1-1.5h5.3l1.1 1.5h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-11.5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z" />
      <circle cx={8} cy={9.1} r={2.1} />
    </svg>
  )
}

export function FolderIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M2 4.25A1.25 1.25 0 0 1 3.25 3h3l1.3 1.5h5.2A1.25 1.25 0 0 1 14 5.75v6A1.25 1.25 0 0 1 12.75 13h-9.5A1.25 1.25 0 0 1 2 11.75v-7.5Z" />
    </svg>
  )
}

export function FloatingWindowIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x={2} y={2.5} width={12} height={11} rx={2} />
      <rect x={7} y={7.25} width={5.25} height={4.25} rx={1} fill="currentColor" fillOpacity={0.18} />
    </svg>
  )
}

export function CloseIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m4.25 6.25 3.75 3.75 3.75-3.75" />
    </svg>
  )
}

export function ChevronRightIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="m6.25 4.25 3.75 3.75-3.75 3.75" />
    </svg>
  )
}

export function SearchIcon({ size = 13, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx={7.2} cy={7.2} r={4.7} />
      <path d="m10.7 10.7 3 3" />
    </svg>
  )
}

export function MoreHorizontalIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx={3.5} cy={8} r={1} fill="currentColor" stroke="none" />
      <circle cx={8} cy={8} r={1} fill="currentColor" stroke="none" />
      <circle cx={12.5} cy={8} r={1} fill="currentColor" stroke="none" />
    </svg>
  )
}
