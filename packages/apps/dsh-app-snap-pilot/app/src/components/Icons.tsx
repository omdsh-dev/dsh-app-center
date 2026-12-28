import React from 'react'

interface IconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

const baseProps = (size: number, strokeWidth: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
})

export function RegionCaptureIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M4 8V5a1 1 0 0 1 1-1h3" />
      <path d="M16 4h3a1 1 0 0 1 1 1v3" />
      <path d="M20 16v3a1 1 0 0 1-1 1h-3" />
      <path d="M8 20H5a1 1 0 0 1-1-1v-3" />
      <rect x="8" y="8" width="8" height="8" rx="1.5" strokeDasharray="2.5 2" />
    </svg>
  )
}

export function ScreenCaptureIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 17v3" />
    </svg>
  )
}

export function ClipboardIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="8" y="2.5" width="8" height="3.5" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    </svg>
  )
}

export function UploadImageIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18" />
    </svg>
  )
}

export function PointerSelectIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M5 4l6 15 2.3-5.6L19 11 5 4z" />
    </svg>
  )
}

export function CropIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M6 2v14a2 2 0 0 0 2 2h14" />
      <path d="M18 22V8a2 2 0 0 0-2-2H2" />
    </svg>
  )
}

export function RectToolIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
    </svg>
  )
}

export function ArrowToolIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M5 19 19 5" />
      <path d="M10 5h9v9" />
    </svg>
  )
}

export function HighlightToolIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="m9 11-6 6v3h9l3-3" />
      <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
    </svg>
  )
}

export function MosaicToolIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="3" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.55" />
      <rect x="3" y="15" width="6" height="6" rx="1" fill="currentColor" fillOpacity="0.3" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
    </svg>
  )
}

export function TextToolIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M4 7V5h16v2" />
      <path d="M12 5v14" />
      <path d="M9 19h6" />
    </svg>
  )
}

export function UndoIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M3 7v6h6" />
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
    </svg>
  )
}

export function RedoIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M21 7v6h-6" />
      <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
    </svg>
  )
}

export function ResetIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}

export function CopySmallIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

export function SaveIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <path d="M17 21v-8H7v8" />
      <path d="M7 3v5h8" />
    </svg>
  )
}

export function PinIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </svg>
  )
}

export function SparkIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    </svg>
  )
}

export function PluginHubIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z" />
    </svg>
  )
}

export function SendArrowIcon({ size = 14, strokeWidth = 1.9, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  )
}

export function TrashIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  )
}

export function FolderRevealIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export function ExternalOpenIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

export function RefreshIcon({ size = 13, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  )
}

export function SearchGlassIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function PlusSmallIcon({ size = 14, strokeWidth = 1.9, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

export function CloseSmallIcon({ size = 14, strokeWidth = 1.85, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function CheckSmallIcon({ size = 14, strokeWidth = 2, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function TableIcon({ size = 14, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M9 10v10" />
      <path d="M15 10v10" />
    </svg>
  )
}

export function PanelRightIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M15 4v16" />
    </svg>
  )
}

export function FloatingWindowIcon({ size = 15, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <rect x="11" y="10" width="7" height="6" rx="1.2" fill="currentColor" fillOpacity="0.16" />
    </svg>
  )
}

export function ShieldAlertIcon({ size = 16, strokeWidth = 1.75, className }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M12 3 4 6v6c0 5 3.4 8.2 8 9 4.6-.8 8-4 8-9V6l-8-3z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}
