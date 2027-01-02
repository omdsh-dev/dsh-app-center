/**
 * Unified Built-in App Design System Primitives (`AppPrimitives.tsx`)
 *
 * Shared across App Center and all built-in DSH APPs (`audio-notes`, `paper-reader`,
 * `knowledge-studio`, `flow-pilot`, `rehearsal-coach`, `snap-pilot`, `live-island`)
 * so every app shares the same cohesive Apple-grade look, density, rhythm, and UX:
 *   - `AppTopbar`: 44px unified topbar, `--dsh-safe-top-left` / `--dsh-host-right-inset` aware
 *   - `AppSidebar` & `SidebarListItem`: unified left-rail surface, search, pill filters, crisp active states
 *   - `UiButton`, `UiBadge`, `UiSegmented`, `UiTabs`, `UiEmptyState`, `UiSectionHeader`
 *   - `UiRecommendationGrid` & `UiRecommendationCard`: scannable AI recommendation cards + shimmer skeleton
 *
 * Strictly aligned with `/uiux-design`:
 *   - 100% `--dui-*` / DSH `--dsw-alias-*` theme tokens (ZERO hardcoded hex/rgb)
 *   - ZERO left vertical colored stripes, ZERO bounce overshoot, ZERO backdrop blur
 *   - `white-space: nowrap; flex-shrink: 0` on buttons & badges (never wraps vertically)
 */
import React, { createContext, useContext, useId } from 'react'
import { CloseIcon, QuietSpinner, SearchIcon } from './icons'

/* ---------------- UiButton ---------------- */

export type UiButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type UiButtonSize = 'xs' | 'sm' | 'md'

export interface UiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: UiButtonVariant
  size?: UiButtonSize
  icon?: React.ReactNode
  iconRight?: React.ReactNode
  loading?: boolean
  active?: boolean
  iconOnly?: boolean
  fullWidth?: boolean
}

export function UiButton({
  variant = 'secondary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  active = false,
  iconOnly = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className,
  children,
  ...rest
}: UiButtonProps) {
  const isDisabled = Boolean(disabled || loading)
  const cls = [
    'dui-btn',
    variant === 'primary'
      ? 'dui-btn-primary'
      : variant === 'ghost'
        ? 'dui-btn-ghost'
        : variant === 'danger'
          ? 'dui-btn-danger'
          : 'dui-btn-secondary',
    size === 'sm' ? 'dui-btn-sm' : size === 'xs' ? 'dui-btn-xs' : '',
    iconOnly ? 'dui-btn-icon-only' : '',
    fullWidth ? 'dui-btn-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      className={cls}
      data-variant={variant}
      data-size={size}
      data-active={active ? 'true' : undefined}
      data-loading={loading ? 'true' : undefined}
    >
      {loading ? (
        <QuietSpinner size={size === 'xs' ? 11 : 13} />
      ) : icon ? (
        <span className="dui-btn-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children !== undefined && children !== null && children !== false ? (
        <span className="dui-btn-label">{children}</span>
      ) : null}
      {!loading && iconRight ? (
        <span className="dui-btn-icon" aria-hidden="true">
          {iconRight}
        </span>
      ) : null}
    </button>
  )
}

/* ---------------- UiBadge ---------------- */

export type UiBadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

export interface UiBadgeProps {
  tone?: UiBadgeTone
  size?: 'sm' | 'md'
  dot?: boolean
  icon?: React.ReactNode
  title?: string
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function UiBadge({
  tone = 'neutral',
  size = 'sm',
  dot = false,
  icon,
  title,
  className,
  style,
  children,
}: UiBadgeProps) {
  const cls = [
    'dui-badge',
    size === 'md' ? 'dui-badge-md' : 'dui-badge-sm',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={cls} data-tone={tone} title={title} style={style}>
      {dot ? <span className="dui-badge-dot" aria-hidden="true" /> : null}
      {icon ? (
        <span className="dui-badge-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="dui-badge-text">{children}</span>
    </span>
  )
}

/* ---------------- UiSegmented & UiTabs ---------------- */

export interface UiSegmentedItem {
  id: string
  label: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  disabled?: boolean
  title?: string
}

export interface UiSegmentedProps {
  items: readonly UiSegmentedItem[]
  value: string
  onChange: (id: string) => void
  size?: 'sm' | 'md'
  fullWidth?: boolean
  ariaLabel?: string
  className?: string
  style?: React.CSSProperties
}

export function UiSegmented({
  items,
  value,
  onChange,
  size = 'sm',
  fullWidth = false,
  ariaLabel,
  className,
  style,
}: UiSegmentedProps) {
  const cls = [
    'dui-segmented',
    size === 'md' ? 'dui-segmented-md' : 'dui-segmented-sm',
    fullWidth ? 'dui-segmented-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} role="tablist" aria-label={ariaLabel} style={style}>
      {items.map((item) => {
        const isActive = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={item.disabled}
            title={item.title}
            className="dui-segmented-item"
            data-active={isActive ? 'true' : undefined}
            onClick={() => {
              if (!item.disabled && item.id !== value) onChange(item.id)
            }}
          >
            {item.icon ? (
              <span className="dui-segmented-icon" aria-hidden="true">
                {item.icon}
              </span>
            ) : null}
            <span className="dui-segmented-label">{item.label}</span>
            {item.badge !== undefined && item.badge !== null ? (
              <span className="dui-segmented-badge dui-num">{item.badge}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export type UiTabItem = UiSegmentedItem

export interface UiTabsProps {
  items: readonly UiTabItem[]
  value: string
  onChange: (id: string) => void
  variant?: 'underline' | 'pill'
  size?: 'sm' | 'md'
  right?: React.ReactNode
  ariaLabel?: string
  className?: string
  style?: React.CSSProperties
}

export function UiTabs({
  items,
  value,
  onChange,
  variant = 'underline',
  size = 'md',
  right,
  ariaLabel,
  className,
  style,
}: UiTabsProps) {
  const cls = [
    'dui-tabs',
    variant === 'pill' ? 'dui-tabs-pill' : 'dui-tabs-underline',
    size === 'sm' ? 'dui-tabs-sm' : 'dui-tabs-md',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} style={style}>
      <div className="dui-tabs-list" role="tablist" aria-label={ariaLabel}>
        {items.map((item) => {
          const isActive = item.id === value
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              title={item.title}
              className="dui-tab-item"
              data-active={isActive ? 'true' : undefined}
              onClick={() => {
                if (!item.disabled && item.id !== value) onChange(item.id)
              }}
            >
              {item.icon ? (
                <span className="dui-tab-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span className="dui-tab-label">{item.label}</span>
              {item.badge !== undefined && item.badge !== null ? (
                <span className="dui-tab-badge dui-num">{item.badge}</span>
              ) : null}
            </button>
          )
        })}
      </div>
      {right ? <div className="dui-tabs-right">{right}</div> : null}
    </div>
  )
}

/* ---------------- AppTopbar ---------------- */

export interface AppTopbarProps {
  left?: React.ReactNode
  center?: React.ReactNode
  right?: React.ReactNode
  icon?: React.ReactNode
  title?: React.ReactNode
  subtitle?: React.ReactNode
  badge?: React.ReactNode
  /** Set true on sub-bars that should not apply macOS traffic-light or host right-cluster safe insets. */
  ignoreSafeInsets?: boolean
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function AppTopbar({
  left,
  center,
  right,
  icon,
  title,
  subtitle,
  badge,
  ignoreSafeInsets = false,
  className,
  style,
  children,
}: AppTopbarProps) {
  const cls = [
    'dui-root',
    'dui-app-topbar',
    ignoreSafeInsets ? 'dui-app-topbar-plain' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={cls} style={style}>
      <div className="dui-app-topbar-left">
        {left}
        {icon ? (
          <span className="dui-app-topbar-icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {title !== undefined && title !== null ? (
          <span
            className="dui-app-topbar-title"
            title={typeof title === 'string' ? title : undefined}
          >
            {title}
          </span>
        ) : null}
        {badge ? <span className="dui-app-topbar-badge">{badge}</span> : null}
        {subtitle ? (
          <span
            className="dui-app-topbar-subtitle"
            title={typeof subtitle === 'string' ? subtitle : undefined}
          >
            {subtitle}
          </span>
        ) : null}
      </div>

      {center || children ? (
        <div className="dui-app-topbar-center">{center ?? children}</div>
      ) : null}

      {right ? <div className="dui-app-topbar-right">{right}</div> : null}
    </header>
  )
}

/* ---------------- AppSidebar & SidebarListItem ---------------- */

export interface AppSidebarFilter {
  id: string
  label: React.ReactNode
  count?: number
}

export interface AppSidebarProps {
  title?: React.ReactNode
  count?: number | string
  headerActions?: React.ReactNode
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  searchAriaLabel?: string
  filters?: readonly AppSidebarFilter[]
  activeFilter?: string
  onFilterChange?: (id: string) => void
  headerExtra?: React.ReactNode
  footer?: React.ReactNode
  empty?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function AppSidebar({
  title,
  count,
  headerActions,
  searchValue,
  onSearchChange,
  searchPlaceholder = '搜索...',
  searchAriaLabel,
  filters,
  activeFilter,
  onFilterChange,
  headerExtra,
  footer,
  empty,
  className,
  style,
  children,
}: AppSidebarProps) {
  const searchInputId = useId()
  const hasHeader = title !== undefined || count !== undefined || Boolean(headerActions)
  const hasSearch = typeof onSearchChange === 'function'
  const hasFilters = Array.isArray(filters) && filters.length > 0

  return (
    <div
      className={['dui-root', 'dui-app-sidebar', className ?? ''].filter(Boolean).join(' ')}
      style={style}
    >
      {hasHeader ? (
        <div className="dui-sidebar-head">
          <div className="dui-sidebar-head-left">
            {title !== undefined ? <span className="dui-sidebar-title">{title}</span> : null}
            {count !== undefined ? (
              <span className="dui-sidebar-count dui-num">{count}</span>
            ) : null}
          </div>
          {headerActions ? <div className="dui-sidebar-head-actions">{headerActions}</div> : null}
        </div>
      ) : null}

      {hasSearch || hasFilters || headerExtra ? (
        <div className="dui-sidebar-controls">
          {hasSearch ? (
            <div className="dui-sidebar-search">
              <SearchIcon size={13} className="dui-sidebar-search-icon" />
              <input
                id={searchInputId}
                type="search"
                value={searchValue ?? ''}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchAriaLabel || searchPlaceholder}
                className="dui-sidebar-search-input"
              />
              {searchValue ? (
                <button
                  type="button"
                  className="dui-sidebar-search-clear"
                  aria-label="清除搜索"
                  onClick={() => onSearchChange('')}
                >
                  <CloseIcon size={11} />
                </button>
              ) : null}
            </div>
          ) : null}

          {hasFilters ? (
            <div className="dui-sidebar-filters" role="tablist">
              {filters.map((filter) => {
                const isActive = filter.id === activeFilter
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="dui-sidebar-filter-pill"
                    data-active={isActive ? 'true' : undefined}
                    onClick={() => onFilterChange?.(filter.id)}
                  >
                    <span>{filter.label}</span>
                    {typeof filter.count === 'number' ? (
                      <span className="dui-sidebar-filter-count dui-num">{filter.count}</span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          ) : null}

          {headerExtra}
        </div>
      ) : null}

      <div className="dui-sidebar-list">{empty ?? children}</div>

      {footer ? <div className="dui-sidebar-footer">{footer}</div> : null}
    </div>
  )
}

export interface SidebarListItemProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  meta?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  trailing?: React.ReactNode
  active?: boolean
  disabled?: boolean
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
  titleAttr?: string
  className?: string
  style?: React.CSSProperties
}

export function SidebarListItem({
  title,
  subtitle,
  meta,
  icon,
  badge,
  trailing,
  active = false,
  disabled = false,
  onClick,
  titleAttr,
  className,
  style,
}: SidebarListItemProps) {
  const cls = ['dui-sidebar-item', className ?? ''].filter(Boolean).join(' ')
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || !onClick) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick(e as unknown as React.MouseEvent<HTMLElement>)
    }
  }

  return (
    <div
      className={cls}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      aria-current={active ? 'true' : undefined}
      aria-disabled={disabled ? 'true' : undefined}
      data-active={active ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      title={titleAttr ?? (typeof title === 'string' ? title : undefined)}
      style={style}
      onClick={(e) => {
        if (disabled) return
        onClick?.(e)
      }}
      onKeyDown={handleKeyDown}
    >
      {icon ? (
        <span className="dui-sidebar-item-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}

      <div className="dui-sidebar-item-body">
        <div className="dui-sidebar-item-row">
          <span className="dui-sidebar-item-title">{title}</span>
          {badge ? <span className="dui-sidebar-item-badge">{badge}</span> : null}
        </div>
        {subtitle ? <div className="dui-sidebar-item-sub">{subtitle}</div> : null}
        {meta ? <div className="dui-sidebar-item-meta dui-num">{meta}</div> : null}
      </div>

      {trailing ? (
        <div
          className="dui-sidebar-item-trailing"
          onClick={(e) => e.stopPropagation()}
        >
          {trailing}
        </div>
      ) : null}
    </div>
  )
}

/* ---------------- UiEmptyState ---------------- */

export interface UiEmptyStateProps {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  compact?: boolean
  className?: string
  style?: React.CSSProperties
}

export function UiEmptyState({
  icon,
  title,
  description,
  action,
  compact = false,
  className,
  style,
}: UiEmptyStateProps) {
  const cls = [
    'dui-root',
    'dui-empty-state',
    compact ? 'dui-empty-state-compact' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} style={style}>
      {icon ? (
        <div className="dui-empty-state-icon" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <div className="dui-empty-state-title">{title}</div>
      {description ? <p className="dui-empty-state-desc">{description}</p> : null}
      {action ? <div className="dui-empty-state-action">{action}</div> : null}
    </div>
  )
}

/* ---------------- UiSectionHeader ---------------- */

export interface UiSectionHeaderProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  actions?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function UiSectionHeader({
  title,
  subtitle,
  icon,
  badge,
  actions,
  className,
  style,
}: UiSectionHeaderProps) {
  return (
    <div
      className={['dui-root', 'dui-section-header', className ?? ''].filter(Boolean).join(' ')}
      style={style}
    >
      <div className="dui-section-header-main">
        <div className="dui-section-header-row">
          {icon ? (
            <span className="dui-section-header-icon" aria-hidden="true">
              {icon}
            </span>
          ) : null}
          <h3 className="dui-section-header-title">{title}</h3>
          {badge ? <span className="dui-section-header-badge">{badge}</span> : null}
        </div>
        {subtitle ? <p className="dui-section-header-sub">{subtitle}</p> : null}
      </div>
      {actions ? <div className="dui-section-header-actions">{actions}</div> : null}
    </div>
  )
}

/* ---------------- UiRecommendationGrid & UiRecommendationCard ---------------- */

export type UiRecommendationTone = UiBadgeTone
export type UiRecommendationVariant = 'card' | 'list'

const RecommendationVariantContext = createContext<UiRecommendationVariant>('card')

export interface UiRecommendationCardProps {
  title: React.ReactNode
  description?: React.ReactNode
  category?: React.ReactNode
  tone?: UiRecommendationTone
  variant?: UiRecommendationVariant
  icon?: React.ReactNode
  meta?: React.ReactNode
  actionLabel?: React.ReactNode
  badges?: readonly React.ReactNode[]
  disabled?: boolean
  onClick?: () => void
  onMouseDown?: (event: React.MouseEvent<HTMLButtonElement>) => void
  tabIndex?: number
  className?: string
  style?: React.CSSProperties
}

function ArrowRightGlyph() {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 8h9" />
      <path d="M8.75 4.25L12.5 8l-3.75 3.75" />
    </svg>
  )
}

function RefreshGlyph() {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13.2 8a5.2 5.2 0 1 1-1.35-3.5" />
      <path d="M13.2 3.2v2.9h-2.9" />
    </svg>
  )
}

export function UiRecommendationCard({
  title,
  description,
  category,
  tone = 'accent',
  variant,
  icon,
  meta,
  actionLabel,
  badges,
  disabled = false,
  onClick,
  onMouseDown,
  tabIndex,
  className,
  style,
}: UiRecommendationCardProps) {
  const ctxVariant = useContext(RecommendationVariantContext)
  const resolvedVariant = variant ?? ctxVariant
  const isList = resolvedVariant === 'list'

  if (isList) {
    const cls = ['dui-rec-card', 'dui-rec-item-list', className ?? ''].filter(Boolean).join(' ')
    return (
      <button
        type="button"
        disabled={disabled}
        tabIndex={tabIndex}
        className={cls}
        data-variant="list"
        data-tone={tone}
        style={style}
        onMouseDown={onMouseDown}
        onClick={onClick}
      >
        <span className="dui-rec-list-lead" data-tone={tone} aria-hidden="true">
          {icon ?? <span className="dui-rec-list-dot" />}
        </span>

        <span className="dui-rec-list-body">
          <span className="dui-rec-list-head">
            <span className="dui-rec-list-title">{title}</span>
            {category ? (
              <span className="dui-rec-list-cat" data-tone={tone}>
                {category}
              </span>
            ) : null}
          </span>
          {description ? <span className="dui-rec-list-desc">{description}</span> : null}
          {meta ? <span className="dui-rec-list-meta dui-num">{meta}</span> : null}
        </span>

        <span className="dui-rec-list-arrow" aria-hidden="true">
          <ArrowRightGlyph />
        </span>
      </button>
    )
  }

  const cls = ['dui-rec-card', className ?? ''].filter(Boolean).join(' ')
  const primaryExtraBadge = Array.isArray(badges) && badges.length > 0 ? badges[0] : undefined
  const showHeaderArrow = !actionLabel

  return (
    <button
      type="button"
      disabled={disabled}
      tabIndex={tabIndex}
      className={cls}
      data-variant="card"
      data-tone={tone}
      style={style}
      onMouseDown={onMouseDown}
      onClick={onClick}
    >
      <div className="dui-rec-card-head">
        {icon ? (
          <span className="dui-rec-card-icon" data-tone={tone} aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {category ? (
          <span className="dui-rec-card-category-label" data-tone={tone}>
            {category}
          </span>
        ) : null}
        {primaryExtraBadge ? (
          <span className="dui-rec-card-chip dui-num">{primaryExtraBadge}</span>
        ) : null}
        {showHeaderArrow ? (
          <span className="dui-rec-card-arrow" aria-hidden="true">
            <ArrowRightGlyph />
          </span>
        ) : null}
      </div>

      <div className="dui-rec-card-body">
        <div className="dui-rec-card-title">{title}</div>
        {description ? <p className="dui-rec-card-desc">{description}</p> : null}
      </div>

      {meta || actionLabel ? (
        <div className="dui-rec-card-foot">
          <span className="dui-rec-card-meta dui-num">{meta}</span>
          {actionLabel ? (
            <span className="dui-rec-card-cta">
              <span>{actionLabel}</span>
              <span className="dui-rec-card-cta-arrow" aria-hidden="true">
                <ArrowRightGlyph />
              </span>
            </span>
          ) : null}
        </div>
      ) : null}
    </button>
  )
}

export interface UiRecommendationGridProps {
  title?: React.ReactNode
  subtitle?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  headerRight?: React.ReactNode
  tabs?: readonly UiSegmentedItem[]
  activeTab?: string
  onTabChange?: (id: string) => void
  loading?: boolean
  skeletonCount?: number
  refreshLabel?: React.ReactNode
  refreshing?: boolean
  onRefresh?: () => void
  onClose?: () => void
  closeLabel?: string
  variant?: UiRecommendationVariant
  columns?: 1 | 2 | 3 | 'auto'
  compact?: boolean
  empty?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function UiRecommendationGrid({
  title,
  subtitle,
  icon,
  badge,
  headerRight,
  tabs,
  activeTab,
  onTabChange,
  loading = false,
  skeletonCount = 4,
  refreshLabel = 'AI 换一批',
  refreshing = false,
  onRefresh,
  onClose,
  closeLabel = '关闭',
  variant = 'card',
  columns = 2,
  compact = false,
  empty,
  className,
  style,
  children,
}: UiRecommendationGridProps) {
  const hasHeader =
    title !== undefined ||
    subtitle !== undefined ||
    Boolean(tabs?.length) ||
    Boolean(onRefresh) ||
    Boolean(onClose) ||
    Boolean(headerRight)

  const cls = [
    'dui-root',
    'dui-rec-section',
    variant === 'list' ? 'dui-rec-section-list' : 'dui-rec-section-card',
    compact ? 'dui-rec-section-compact' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const resolvedColumns = variant === 'list' ? 1 : columns

  return (
    <RecommendationVariantContext.Provider value={variant}>
      <section
        className={cls}
        data-variant={variant}
        style={style}
        aria-label={typeof title === 'string' ? title : 'AI 推荐'}
      >
        {hasHeader ? (
          <div className="dui-rec-head">
            <div className="dui-rec-head-left">
              {title !== undefined ? (
                <div className="dui-rec-title-group">
                  {icon ? (
                    <span className="dui-rec-title-icon" aria-hidden="true">
                      {icon}
                    </span>
                  ) : null}
                  <span className="dui-rec-title">{title}</span>
                  {badge ? <span className="dui-rec-title-badge">{badge}</span> : null}
                  {subtitle ? <span className="dui-rec-subtitle">{subtitle}</span> : null}
                </div>
              ) : null}

              {tabs && tabs.length > 0 && onTabChange ? (
                <div className="dui-rec-tabs" role="tablist">
                  {tabs.map((tab) => {
                    const isActive = tab.id === activeTab
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        disabled={tab.disabled}
                        className="dui-rec-tab"
                        data-active={isActive ? 'true' : undefined}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => onTabChange(tab.id)}
                      >
                        {tab.icon ? (
                          <span className="dui-rec-tab-icon" aria-hidden="true">
                            {tab.icon}
                          </span>
                        ) : null}
                        <span>{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>

            <div className="dui-rec-head-right">
              {headerRight}
              {onRefresh ? (
                <button
                  type="button"
                  className="dui-rec-refresh-btn"
                  disabled={refreshing || loading}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onRefresh}
                >
                  {refreshing || loading ? <QuietSpinner size={12} /> : <RefreshGlyph />}
                  <span>{refreshLabel}</span>
                </button>
              ) : null}
              {onClose ? (
                <button
                  type="button"
                  className="dui-rec-close-btn"
                  aria-label={closeLabel}
                  title={closeLabel}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation()
                    onClose()
                  }}
                >
                  <CloseIcon size={12} />
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {loading ? (
          <div
            className="dui-rec-grid"
            data-variant={variant}
            data-columns={String(resolvedColumns)}
            aria-busy="true"
            aria-live="polite"
          >
            {Array.from({ length: Math.max(1, skeletonCount) }).map((_, idx) =>
              variant === 'list' ? (
                <div
                  key={idx}
                  className="dui-rec-skeleton dui-rec-skeleton-list"
                  aria-hidden="true"
                >
                  <span className="dui-rec-skeleton-dot" />
                  <div className="dui-rec-skeleton-list-body">
                    <div className="dui-rec-skeleton-title" />
                    <div className="dui-rec-skeleton-line" />
                  </div>
                </div>
              ) : (
                <div key={idx} className="dui-rec-skeleton" aria-hidden="true">
                  <div className="dui-rec-skeleton-row">
                    <span className="dui-rec-skeleton-icon" />
                    <span className="dui-rec-skeleton-pill" />
                  </div>
                  <div className="dui-rec-skeleton-title" />
                  <div className="dui-rec-skeleton-line" />
                  <div className="dui-rec-skeleton-foot" />
                </div>
              ),
            )}
          </div>
        ) : empty ? (
          <div className="dui-rec-empty">{empty}</div>
        ) : (
          <div
            className="dui-rec-grid"
            data-variant={variant}
            data-columns={String(resolvedColumns)}
          >
            {children}
          </div>
        )}
      </section>
    </RecommendationVariantContext.Provider>
  )
}
