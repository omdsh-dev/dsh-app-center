import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Copy, Maximize2, X } from "lucide-react";

/** Shared critically damped ease-out curve — zero bounce/overshoot. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/* --------------------------------------------------------------------------
 * Reveal — Scroll-triggered entrance with generous viewport margin
 * so tall sections and anchor jumps never remain hidden.
 * -------------------------------------------------------------------------- */
export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 14 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02, margin: "0px 0px 96px 0px" }}
      transition={{ duration: 0.36, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
 * StudioStage — Concentric dual-layer backdrop + physical macOS frame
 * Exact concentric geometry (16px padding + 12px inner = 28px outer)
 * calibrated to neutral porcelain light and pure graphite dark modes.
 * -------------------------------------------------------------------------- */
export type StudioTone = "ice" | "lavender" | "mint" | "sand" | "neutral";

const STUDIO_TONE_CLASS: Record<StudioTone, string> = {
  ice: "studio-ice",
  lavender: "studio-lavender",
  mint: "studio-mint",
  sand: "studio-sand",
  neutral: "studio-neutral",
};

export interface StudioStageProps {
  tone?: StudioTone;
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onZoom?: () => void;
  zoomLabel?: string;
  className?: string;
  frameClassName?: string;
}

export function StudioStage({
  tone = "neutral",
  children,
  header,
  footer,
  onZoom,
  zoomLabel = "Zoom",
  className,
  frameClassName,
}: StudioStageProps) {
  return (
    <div className={cn("studio-stage", STUDIO_TONE_CLASS[tone], className)}>
      {header ? (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          {header}
        </div>
      ) : null}

      <div className={cn("app-stage-frame group", frameClassName)}>
        {children}
        {onZoom ? (
          <button
            type="button"
            onClick={onZoom}
            aria-label={zoomLabel}
            className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-media-pill-border)] bg-[var(--ui-media-pill-bg)] text-[var(--ui-media-pill-ink)] opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 max-sm:opacity-90"
          >
            <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        ) : null}
      </div>

      {footer ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * SectionHeader — Balanced showcase heading (weights 400 / 500 / 600 only)
 * -------------------------------------------------------------------------- */
export interface SectionHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subline?: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  variant?: "default" | "editorial";
  trailing?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subline,
  subtitle,
  align = "center",
  variant = "default",
  trailing,
  className,
}: SectionHeaderProps) {
  if (variant === "editorial") {
    return (
      <div
        className={cn(
          "mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
          className,
        )}
      >
        <div className="max-w-[700px]">
          {eyebrow ? (
            <span className="mb-3 inline-flex items-center gap-2 font-mono text-[12px] font-medium tracking-[0.03em] text-[var(--ui-ink-3)]">
              {eyebrow}
            </span>
          ) : null}
          <h2 className="m-0 font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.14] tracking-[-0.03em] text-[var(--ui-ink-1)] [text-wrap:balance]">
            {title}
            {subline ? (
              <>
                <br />
                <span className="font-normal text-[var(--ui-ink-3)]">{subline}</span>
              </>
            ) : null}
          </h2>
          {subtitle ? (
            <p className="editorial-prose mt-3.5 max-w-[60ch] text-[15.5px] [text-wrap:pretty]">
              {subtitle}
            </p>
          ) : null}
        </div>
        {trailing ? <div className="flex shrink-0 items-center gap-2">{trailing}</div> : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-[700px] items-center text-center" : "max-w-[640px] items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ui-line-1)] bg-[var(--ui-bg-base)] px-3 py-1 text-[12px] font-medium leading-none text-[var(--ui-ink-2)] shadow-[var(--ui-shadow-xs)]">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="m-0 font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.14] tracking-[-0.03em] text-[var(--ui-ink-1)] [text-wrap:balance]">
        {title}
        {subline ? (
          <>
            <br />
            <span className="font-normal text-[var(--ui-ink-3)]">{subline}</span>
          </>
        ) : null}
      </h2>
      {subtitle ? (
        <p className="editorial-prose m-0 max-w-[62ch] text-[15.5px] [text-wrap:pretty]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * LightboxModal — Full-resolution real screenshot viewer
 * -------------------------------------------------------------------------- */
export interface LightboxImage {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

export interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counter?: string;
}

export function LightboxModal({ image, onClose, onPrev, onNext, counter }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.title || image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[16px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-lightbox)]"
          >
            <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-[var(--ui-line-1)] px-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="truncate text-[13.5px] font-semibold text-[var(--ui-ink-1)]">
                  {image.title || image.alt}
                </span>
                {counter ? (
                  <span className="shrink-0 font-mono text-[11.5px] text-[var(--ui-ink-3)] tabular-nums">
                    {counter}
                  </span>
                ) : null}
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {onPrev ? (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous screenshot"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-line-1)] bg-[var(--ui-bg-canvas)] text-[var(--ui-ink-2)] transition-colors hover:border-[var(--ui-line-2)] hover:text-[var(--ui-ink-1)]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                ) : null}
                {onNext ? (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next screenshot"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-line-1)] bg-[var(--ui-bg-canvas)] text-[var(--ui-ink-2)] transition-colors hover:border-[var(--ui-line-2)] hover:text-[var(--ui-ink-1)]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-line-1)] bg-[var(--ui-bg-canvas)] text-[var(--ui-ink-2)] transition-colors hover:border-[var(--ui-line-2)] hover:text-[var(--ui-ink-1)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--ui-bg-subtle)] p-2 sm:p-4">
              <img
                src={image.src}
                alt={image.alt}
                className="max-h-[76vh] w-auto rounded-[10px] object-contain shadow-[var(--ui-shadow-card)]"
              />
            </div>
            {image.caption ? (
              <div className="shrink-0 border-t border-[var(--ui-line-1)] bg-[var(--ui-bg-base)] px-4 py-2.5 text-[13px] text-[var(--ui-ink-2)]">
                {image.caption}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* --------------------------------------------------------------------------
 * MacWindowFrame — Unified 44px single-row macOS window chrome
 * -------------------------------------------------------------------------- */
export interface MacWindowFrameProps {
  title: React.ReactNode;
  icon?: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function MacWindowFrame({
  title,
  icon,
  trailing,
  children,
  className,
  bodyClassName,
}: MacWindowFrameProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[12px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)]",
        className,
      )}
    >
      <div className="flex h-[44px] shrink-0 items-center justify-between gap-3 border-b border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] px-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-[7px]" aria-hidden="true">
            <span className="h-[10px] w-[10px] rounded-full bg-[var(--ui-dot-close)]" />
            <span className="h-[10px] w-[10px] rounded-full bg-[var(--ui-dot-min)]" />
            <span className="h-[10px] w-[10px] rounded-full bg-[var(--ui-dot-max)]" />
          </div>
          <div className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-[var(--ui-ink-2)]">
            {icon ? <img src={icon} alt="" className="h-4 w-4 shrink-0 rounded-[4px]" /> : null}
            <span className="truncate">{title}</span>
          </div>
        </div>
        {trailing ? <div className="flex shrink-0 items-center gap-2">{trailing}</div> : null}
      </div>
      <div className={cn("min-w-0 flex-1", bodyClassName)}>{children}</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * SegmentedControl — Animated layoutId pill indicator (zero bounce)
 * Concentric: 3px padding + 7px inner = 10px outer
 * -------------------------------------------------------------------------- */
export interface SegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  size = "md",
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[10px] border border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] p-[3px]",
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[7px] font-medium transition-colors duration-150",
              size === "sm" ? "min-h-[28px] px-2.5 text-[12px]" : "min-h-[32px] px-3 text-[13px]",
              active ? "text-[var(--ui-ink-1)]" : "text-[var(--ui-ink-2)] hover:text-[var(--ui-ink-1)]",
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="absolute inset-0 rounded-[7px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)]"
              />
            ) : null}
            {opt.icon ? <span className="relative z-10 flex shrink-0 items-center">{opt.icon}</span> : null}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * CopyButton — Animated Check/Copy feedback with fallback
 * -------------------------------------------------------------------------- */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  onCopy?: (text: string, label?: string) => void;
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  onCopy,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleClick = useCallback(async () => {
    if (onCopy) {
      onCopy(text, label);
    } else {
      await copyToClipboard(text);
    }
    setCopied(true);
  }, [onCopy, text, label]);

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex h-[28px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors duration-150 max-sm:min-h-[36px]",
        copied
          ? "border-[var(--ui-success-line)] bg-[var(--ui-success-soft)] text-[var(--ui-success)]"
          : "border-[var(--ui-line-2)] bg-[var(--ui-bg-base)] text-[var(--ui-ink-2)] hover:border-[var(--ui-line-3)] hover:text-[var(--ui-ink-1)]",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center gap-1.5"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2} />
            {copiedLabel}
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center gap-1.5"
          >
            <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/* --------------------------------------------------------------------------
 * CodeBlock — Monospace container with integrated CopyButton
 * -------------------------------------------------------------------------- */
export interface CodeBlockProps {
  code: string;
  label?: string;
  copiedLabel?: string;
  onCopy?: (text: string, label?: string) => void;
  multiline?: boolean;
  header?: React.ReactNode;
  className?: string;
}

export function CodeBlock({
  code,
  label,
  copiedLabel,
  onCopy,
  multiline = false,
  header,
  className,
}: CodeBlockProps) {
  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-[10px] border border-[var(--ui-line-1)] bg-[var(--ui-bg-code)]",
        className,
      )}
    >
      {header ? (
        <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-line-1)] px-3.5 py-2 text-[11.5px] font-medium text-[var(--ui-ink-3)]">
          <div className="min-w-0 truncate">{header}</div>
          <CopyButton text={code} label={label} copiedLabel={copiedLabel} onCopy={onCopy} />
        </div>
      ) : null}
      <div
        className={cn(
          "flex gap-3 px-3.5 py-3",
          multiline ? "items-start" : "items-center justify-between",
        )}
      >
        <pre className="m-0 min-w-0 flex-1 overflow-x-auto font-mono text-[12px] leading-[1.6] text-[var(--ui-ink-1)]">
          <code>{code}</code>
        </pre>
        {!header ? (
          <CopyButton text={code} label={label} copiedLabel={copiedLabel} onCopy={onCopy} />
        ) : null}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Kbd & Pill
 * -------------------------------------------------------------------------- */
export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-[20px] items-center justify-center rounded-[5px] border border-[var(--ui-line-2)] bg-[var(--ui-bg-base)] px-1.5 font-mono text-[11px] leading-none text-[var(--ui-ink-2)] shadow-[0_1px_0_var(--ui-line-1)]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export type PillTone = "neutral" | "accent" | "success" | "warn";

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: PillTone;
  className?: string;
}) {
  const toneClass =
    tone === "accent"
      ? "border-[var(--ui-accent-line)] bg-[var(--ui-accent-soft)] text-[var(--ui-accent-text)]"
      : tone === "success"
        ? "border-[var(--ui-success-line)] bg-[var(--ui-success-soft)] text-[var(--ui-success)]"
        : tone === "warn"
          ? "border-[var(--ui-warn-line)] bg-[var(--ui-warn-soft)] text-[var(--ui-warn)]"
          : "border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] text-[var(--ui-ink-2)]";

  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[11.5px] font-medium leading-none tabular-nums",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

/* --------------------------------------------------------------------------
 * ChapterBadge — Tiny pulsing dot + calm eyebrow
 * -------------------------------------------------------------------------- */
export interface ChapterBadgeProps {
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

export function ChapterBadge({ children, className, pulse = true }: ChapterBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--ui-line-1)] bg-[var(--ui-bg-base)] px-3 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-[var(--ui-ink-2)] shadow-[var(--ui-shadow-xs)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ui-accent)]",
          pulse && "chapter-pulse-dot",
        )}
      />
      <span>{children}</span>
    </span>
  );
}

/* --------------------------------------------------------------------------
 * ShotSwitcher — Compact pill tabs with layoutId for switching views/captures
 * Concentric wrapped geometry on mobile (10px + 4px = 14px), pill on sm+
 * -------------------------------------------------------------------------- */
export interface ShotSwitcherOption<T extends string> {
  id: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export interface ShotSwitcherProps<T extends string> {
  options: Array<ShotSwitcherOption<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel?: string;
  className?: string;
}

export function ShotSwitcher<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  className,
}: ShotSwitcherProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1 rounded-[14px] border border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] p-1 sm:rounded-full",
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              "relative inline-flex h-[30px] items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3 text-[12px] font-medium transition-colors duration-150 sm:rounded-full max-sm:min-h-[36px]",
              active ? "text-[var(--ui-ink-1)]" : "text-[var(--ui-ink-2)] hover:text-[var(--ui-ink-1)]",
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="absolute inset-0 rounded-[10px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)] sm:rounded-full"
              />
            ) : null}
            {opt.icon ? <span className="relative z-10 flex shrink-0 items-center">{opt.icon}</span> : null}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Toast — Bottom floating notification
 * -------------------------------------------------------------------------- */
export function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--ui-line-2)] bg-[var(--ui-bg-base)] px-4 py-2 text-[13px] font-medium text-[var(--ui-ink-1)] shadow-[var(--ui-shadow-popover)]"
        >
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
