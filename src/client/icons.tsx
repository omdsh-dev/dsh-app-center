/**
 * Semantic UI chrome icons backed by `lucide-react`, plus the brand
 * App Center prism emblem (`SidebarIcon`, `EmptyArt`) and the 12-ray
 * `QuietSpinner` per uiux-design.
 */
import React from 'react'
import {
  Accessibility,
  AppWindow,
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Box,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleArrowUp,
  CircleCheck,
  Clipboard,
  Compass,
  Crop,
  Download,
  Ellipsis,
  ExternalLink,
  FileText,
  Folder,
  GitBranch,
  GitMerge,
  Globe,
  Keyboard,
  Layers,
  LayoutGrid,
  Maximize2,
  MessageSquare,
  Mic,
  Monitor,
  Package,
  PanelLeft,
  Pause,
  Pencil,
  PictureInPicture2,
  Play,
  Plug,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkle,
  Sparkles,
  Square,
  Terminal,
  TextSelect,
  Trash2,
  TriangleAlert,
  Upload,
  WandSparkles,
  Workflow,
  X,
  Zap,
} from 'lucide-react'

export interface IconProps {
  size?: number
  className?: string
  strokeWidth?: number
}

const DEFAULT_STROKE = 1.75
const FINE_STROKE = 1.65

export function PlusIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <Plus size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CloseIcon({ size = 16, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <X size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

/**
 * Pure monochrome single-weight line-art rounded cube/prism emblem for the DSH sidebar.
 * Matches DSH's native sidebar icons (`插件`, `自动化任务`, `更多`) in optical weight
 * (`fill="none"`, uniform `strokeWidth={1.5}`, zero filled blobs, zero opacity layers)
 * while staying unmistakably distinct from the 4-dot grid and puzzle piece.
 */
export function SidebarIcon({ size }: { size?: number | null }) {
  const edge = size == null ? 18 : size
  return (
    <svg width={edge} height={edge} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M10 2.6L16.35 6.2a1 1 0 0 1 .5.86v5.88a1 1 0 0 1-.5.86L10 17.4l-6.35-3.6a1 1 0 0 1-.5-.86V7.06a1 1 0 0 1 .5-.86L10 2.6Z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.4 6.75L10 10.4l6.6-3.65M10 10.4V17.4"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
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

export function AppFallbackIcon({ size = 22, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Box size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function PlayIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return (
    <Play
      size={size}
      strokeWidth={strokeWidth}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  )
}

export function StopIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return (
    <Square
      size={size}
      strokeWidth={strokeWidth}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  )
}

export function MicIcon({ size = 15, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Mic size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArrowLeftIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ArrowLeft size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ExternalLinkIcon({ size = 13, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <ExternalLink size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function RefreshIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <RefreshCw size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function SparklesIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Sparkles size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function TrashIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Trash2 size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CheckIcon({ size = 12, className, strokeWidth = 2 }: IconProps) {
  return <Check size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ChevronRightIcon({ size = 12, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ChevronRight size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ChevronDownIcon({ size = 12, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ChevronDown size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function BranchIcon({ size = 11, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <GitBranch size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ExpandIcon({ size = 13, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Maximize2 size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ShieldAlertIcon({ size = 15, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <ShieldAlert size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function SendIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ArrowRight size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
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

export function GearIcon({ size = 15, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Settings size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function SearchIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <Search size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function MoreHorizontalIcon({ size = 15, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <Ellipsis size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function FolderIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Folder size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArrowUpIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ArrowUp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function DownloadIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Download size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function EditIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Pencil size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function LayoutSidebarIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <PanelLeft size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function AppWindowIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <AppWindow size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function LayersIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Layers size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function UploadIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Upload size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function PauseIcon({ size = 12, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return (
    <Pause
      size={size}
      strokeWidth={strokeWidth}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  )
}

export function BookOpenIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <BookOpen size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function PackageIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Package size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArchiveIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Archive size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function SlidersIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <SlidersHorizontal size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function WandIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <WandSparkles size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function FloatingPanelIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <PictureInPicture2 size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function KeyboardIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Keyboard size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ShieldCheckIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <ShieldCheck size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ZapIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Zap size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function GridAppsIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <LayoutGrid size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function PlugIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Plug size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function WorkflowIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Workflow size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function RotateCcwIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <RotateCcw size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArrowsExchangeIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <ArrowLeftRight size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArrowDownIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }: IconProps) {
  return <ArrowDown size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function MonitorIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Monitor size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CropIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Crop size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ClipboardIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Clipboard size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function TextSelectIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <TextSelect size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function MessageSquareIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <MessageSquare size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function GlobeIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Globe size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function AlertTriangleIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <TriangleAlert size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function AccessibilityIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Accessibility size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

/* ---- Additional Lucide wrappers for upgraded App Center UI ---- */

export function CompassIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Compass size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function Settings2Icon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Settings2 size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function ArrowUpCircleIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <CircleArrowUp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function GitMergeIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <GitMerge size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CheckCircle2Icon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <CircleCheck size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CircleAlertIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <CircleAlert size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function TerminalIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Terminal size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function FileTextIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <FileText size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function CameraIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Camera size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}

export function SparkleIcon({ size = 14, className, strokeWidth = FINE_STROKE }: IconProps) {
  return <Sparkle size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" />
}
