/**
 * Semantic UI chrome icons backed by `lucide-react`, plus the brand
 * App Center prism emblem (`SidebarIcon`, `EmptyArt`) and the 12-ray
 * `QuietSpinner` per uiux-design.
 */
import React from 'react';
export interface IconProps {
    size?: number;
    className?: string;
    strokeWidth?: number;
}
export declare function PlusIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CloseIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
/**
 * Pure monochrome single-weight line-art rounded cube/prism emblem for the DSH sidebar.
 * Matches DSH's native sidebar icons (`插件`, `自动化任务`, `更多`) in optical weight
 * (`fill="none"`, uniform `strokeWidth={1.5}`, zero filled blobs, zero opacity layers)
 * while staying unmistakably distinct from the 4-dot grid and puzzle piece.
 */
export declare function SidebarIcon({ size }: {
    size?: number | null;
}): React.JSX.Element;
/** Minimal stacked app-cards & spark empty-state emblem matching App Center's brand mark. */
export declare function EmptyArt(): React.JSX.Element;
export declare function AppFallbackIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function PlayIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function StopIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function MicIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArrowLeftIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ExternalLinkIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function RefreshIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function SparklesIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function TrashIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CheckIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ChevronRightIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ChevronDownIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function BranchIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ExpandIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ShieldAlertIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function SendIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
/** 12-ray quiet spinner per uiux-design (`960ms linear`, zero bounce). */
export declare function QuietSpinner({ size, className }: IconProps): React.JSX.Element;
export declare function GearIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function SearchIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function MoreHorizontalIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function FolderIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArrowUpIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function DownloadIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function EditIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function LayoutSidebarIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function AppWindowIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function LayersIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function UploadIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function PauseIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function BookOpenIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function PackageIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArchiveIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function SlidersIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function WandIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function FloatingPanelIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function KeyboardIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ShieldCheckIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ZapIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function GridAppsIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function PlugIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function WorkflowIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function RotateCcwIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArrowsExchangeIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArrowDownIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function MonitorIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CropIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ClipboardIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function TextSelectIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function MessageSquareIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function GlobeIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function AlertTriangleIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function AccessibilityIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CompassIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function Settings2Icon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function ArrowUpCircleIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function GitMergeIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CheckCircle2Icon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CircleAlertIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function TerminalIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function FileTextIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function CameraIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
export declare function SparkleIcon({ size, className, strokeWidth }: IconProps): React.JSX.Element;
