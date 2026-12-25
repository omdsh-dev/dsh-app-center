/**
 * Official DeepSeek Harness (`@deepseek-ai/dsh-client-ui-primitives@0.3.0-rc.5`)
 * icon artwork rendered as standalone `currentColor` SVG components with zero
 * runtime dependency on DSH client primitives (works in iframes and standalone `.app`).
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
          strokeWidth={1.25}
          strokeLinecap="round"
          opacity={Number((0.18 + (idx / 11) * 0.82).toFixed(2))}
          transform={`rotate(${deg} 8 8)`}
        />
      ))}
    </svg>
  )
}

/** Official DSH `send-outline` (Regular) */
export function ArrowUpIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path d="M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z" fill="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M7.97571 14.5732L8.02421 2.34139" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `send-outline` rotated 180° */
export function ArrowDownIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <g transform="rotate(180 8 8)">
        <path d="M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z" fill="currentColor" />
        <path vectorEffect="non-scaling-stroke" d="M7.97571 14.5732L8.02421 2.34139" stroke="currentColor" />
      </g>
    </svg>
  )
}

/** Official DSH `stop-fill` */
export function StopIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z" fill="currentColor" />
    </svg>
  )
}

/** Official DSH `microphone-outline` (Regular) */
export function MicIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <rect vectorEffect="non-scaling-stroke" x={5} y={1.5} width={6} height={9} rx={3} />
      <path vectorEffect="non-scaling-stroke" d="M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15" />
    </svg>
  )
}

/** Official DSH `close-outline` (Regular) */
export function CloseIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M2.5 2.5L13.5 13.5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M13.5 2.5L2.5 13.5" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `check-outline` (Regular) */
export function CheckIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `chevron-right-outline` (Regular) */
export function ChevronRightIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="1 1 14 14" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `chevron-down-outline` (Regular) */
export function ChevronDownIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="1 1 14 14" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `chevron-up-outline` (Regular) */
export function ChevronUpIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="1 1 14 14" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `plus-outline` (Regular) */
export function PlusIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8 2V14" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2 8H14" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `clock-outline` (Regular) */
export function HistoryIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <circle vectorEffect="non-scaling-stroke" cx={8} cy={8} r={6.5} stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M8 4V8.5L11 10" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `trash-outline` (Regular) */
export function TrashIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M1.28149 3.88831H14.7187" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M6.44946 6.98926V11.1238" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M9.55054 6.98926V11.1238" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `play-outline` (Regular) */
export function PlayIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `branch-outline` (Regular) */
export function BranchIcon({ size = 11, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944" stroke="currentColor" />
      <circle vectorEffect="non-scaling-stroke" cx={12.4502} cy={3.3079} r={1.56962} stroke="currentColor" />
      <circle vectorEffect="non-scaling-stroke" cx={12.4502} cy={12.6921} r={1.56962} stroke="currentColor" />
    </svg>
  )
}

export function BoxSelectIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <rect vectorEffect="non-scaling-stroke" x={2} y={2.75} width={12} height={10.5} rx={2} stroke="currentColor" strokeDasharray="3 2" />
    </svg>
  )
}

/** Official DSH `right-up-outline` (Regular) */
export function ArrowDrawIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path d="M11.7256 2.77441C12.5538 2.77469 13.2256 3.44616 13.2256 4.27441V10.1416H12.2256V4.27441C12.2256 3.99844 12.0015 3.77469 11.7256 3.77441H5.7207V2.77441H11.7256Z" fill="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.77441 13.2255L12.3756 3.62427" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `edit-outline` (Regular) */
export function PenDrawIcon({ size = 14, className }: IconProps) {
  return <EditIcon size={size} className={className} />
}

export function UndoIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M3.25 6.5h6.25a3.5 3.5 0 1 1 0 7H6M5.75 4L3.25 6.5 5.75 9" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `copy-outline` (Regular) */
export function CopyIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <rect vectorEffect="non-scaling-stroke" x={1.52075} y={4.07373} width={10.3932} height={10.3932} rx={2} stroke="currentColor" />
      <path d="M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z" fill="currentColor" />
    </svg>
  )
}

/** Official DSH `warning-outline` (Regular) */
export function AlertCircleIcon({ size = 13, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M8 4.29199V9.79199" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M8 10.708V11.708" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `sparkle` (Regular — used for generic/other tools in DSH) */
export function WrenchIcon({ size = 14, className }: IconProps) {
  return <SparklesIcon size={size} className={className} />
}

/** Official DSH `browse-outline` (Regular — used for read / readImage / webFetch in DSH) */
export function FileTextIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M4.9375 5.90295H11.0625" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M4.9375 9.02991H8.27841" stroke="currentColor" />
      <path d="M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z" fill="currentColor" />
    </svg>
  )
}

/** Official DSH `screenshot-outline` (Regular) */
export function ImageIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11" stroke="currentColor" />
      <circle vectorEffect="non-scaling-stroke" cx={8} cy={8} r={3} stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `sparkle` (Regular) */
export function SparklesIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `search-outline` (Regular) */
export function SearchIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M10.2991 10.3933L14.7783 14.8725" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `pin-outline` / `pin-fill` (Regular) */
export function PinIcon({ size = 12, className, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path
        vectorEffect="non-scaling-stroke"
        d="M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeLinejoin="round"
      />
      <path d="M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z" fill="currentColor" />
    </svg>
  )
}

/** Official DSH `edit-outline` (Regular) */
export function PencilIcon({ size = 12, className }: IconProps) {
  return <EditIcon size={size} className={className} />
}

/** Official DSH `layers-outline` (Regular) */
export function LayersIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `context-injection-outline` (Regular) */
export function ContextInjectIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M8 0.5V7.5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M5.5 5L8 7.5L10.5 5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M5.5 11H10.5" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `think-outline` (Regular) */
export function ThinkingIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox=".75 .75 14.5 14.5" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z" stroke="currentColor" />
      <path d="M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z" fill="currentColor" />
    </svg>
  )
}

/** Official DSH `api-outline` (Regular — used for bash / commands in DSH) */
export function TerminalIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M2 3L7 8L2 13" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M9 13H14" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `code-outline` (Regular — used for PTC `run_code` in DSH) */
export function CodeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M6.27612 1.5L4.52612 14.5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M11.4739 1.5L9.72388 14.5" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.39868 5.5H14.0681" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M1.93188 10.5H13.6013" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `edit-outline` (Regular) */
export function EditIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M7.7849 8.23878L13.888 2.13574" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `globe-outline` (Regular) */
export function GlobeIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.34619 8H13.6538" stroke="currentColor" strokeLinecap="square" />
      <path vectorEffect="non-scaling-stroke" d="M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `question-outline` (Regular — used for ask-user / questions in DSH) */
export function MessageSquareIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M8 10.7416V11.7416" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `agents-outline` (Regular — used for subagents in DSH) */
export function AgentsIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <rect vectorEffect="non-scaling-stroke" x={2.6} y={3.35} width={7.6} height={5.4} rx={1.8} stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M6.4 3.35V1.85" stroke="currentColor" />
      <circle cx={5.05} cy={6.05} r={0.65} fill="currentColor" />
      <circle cx={7.75} cy={6.05} r={0.65} fill="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85" stroke="currentColor" />
    </svg>
  )
}

/** Official DSH `plan-outline` (Regular — used for plan steps in DSH) */
export function PlanIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox=".5 0 16 16" fill="none" strokeWidth={1} className={className} aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M4.9375 5.90295H11.0625" stroke="currentColor" />
      <path vectorEffect="non-scaling-stroke" d="M4.9375 9.02991H8.27841" stroke="currentColor" />
      <path d="M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z" fill="currentColor" />
      <path d="M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z" fill="currentColor" />
      <path d="M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z" fill="currentColor" />
    </svg>
  )
}
