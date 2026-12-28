/**
 * Crisp 16x16 stroke icons (`currentColor`) for 执行悬浮窗 (`live-island`).
 * Zero runtime icon library dependency.
 */
import React from 'react'

export interface IconSvgProps {
  size?: number
  className?: string
}

export function GripDotsIcon({ size = 14, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="5.5" cy="4.25" r="1.15" />
      <circle cx="10.5" cy="4.25" r="1.15" />
      <circle cx="5.5" cy="8" r="1.15" />
      <circle cx="10.5" cy="8" r="1.15" />
      <circle cx="5.5" cy="11.75" r="1.15" />
      <circle cx="10.5" cy="11.75" r="1.15" />
    </svg>
  )
}

export function ExternalOpenIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.5 3.5H3.75A1.25 1.25 0 0 0 2.5 4.75v7.5A1.25 1.25 0 0 0 3.75 13.5h7.5a1.25 1.25 0 0 0 1.25-1.25V9.5" />
      <path d="M9.5 2.5h4v4" />
      <path d="M13.5 2.5L7.5 8.5" />
    </svg>
  )
}

export function RefreshIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13.5 8a5.5 5.5 0 1 1-1.45-3.72" />
      <path d="M13.5 2.75v2.75h-2.75" />
    </svg>
  )
}

export function ScreenCropIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 5.5V3.75A1.25 1.25 0 0 1 3.75 2.5H5.5" />
      <path d="M10.5 2.5h1.75A1.25 1.25 0 0 1 13.5 3.75V5.5" />
      <path d="M13.5 10.5v1.75a1.25 1.25 0 0 1-1.25 1.25H10.5" />
      <path d="M5.5 13.5H3.75a1.25 1.25 0 0 1-1.25-1.25V10.5" />
      <circle cx="8" cy="8" r="1.75" />
    </svg>
  )
}

export function ClipboardIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5.25" y="2" width="5.5" height="2.5" rx="0.9" />
      <path d="M5.25 3.25H4A1.25 1.25 0 0 0 2.75 4.5v8.25A1.25 1.25 0 0 0 4 14h8a1.25 1.25 0 0 0 1.25-1.25V4.5A1.25 1.25 0 0 0 12 3.25h-1.25" />
      <path d="M5.5 8h5" />
      <path d="M5.5 10.75h3.25" />
    </svg>
  )
}

export function FolderIcon({ size = 12, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 4.25A1.25 1.25 0 0 1 3.25 3h2.9c.38 0 .74.18.97.48l.63.84c.23.3.59.48.97.48h4.03A1.25 1.25 0 0 1 14 6.05v5.7A1.25 1.25 0 0 1 12.75 13h-9.5A1.25 1.25 0 0 1 2 11.75v-7.5Z" />
    </svg>
  )
}

export function ChatReplyIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 4.25A1.75 1.75 0 0 1 4.25 2.5h7.5A1.75 1.75 0 0 1 13.5 4.25v5.25a1.75 1.75 0 0 1-1.75 1.75H6.5L3.5 13.75V11.25h.75A1.75 1.75 0 0 1 2.5 9.5V4.25Z" />
      <path d="M5.5 6.75h5" />
    </svg>
  )
}

export function CollapseIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 10L8 5.5L12.5 10" />
    </svg>
  )
}

export function ExpandIcon({ size = 13, className }: IconSvgProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 6L8 10.5L12.5 6" />
    </svg>
  )
}
