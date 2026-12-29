/**
 * Dual-Pane Semantic Box-Select Controller (`region-capture.ts`, v2.1).
 *
 * Works directly in `框选` (`'box'`, DEFAULT) mode on BOTH:
 *   - Left Original PDF surface (`.pr-pdf-surface`)
 *   - Right Translated Page surface (`.pr-translated-surface`)
 *
 * Dragging a hairline selection box converts coordinates into normalized PDF coordinates
 * (AND checks reflowed DOM block rects when dragging on the translated pane), matches ALL
 * intersecting semantic blocks/tables/formulas/figures (`matchSemanticRegions`), synchronously
 * highlights them on BOTH panes, extracts structured EN+ZH semantic content (ONLY cropping a
 * figure PNG when a pure graphical figure with no text representation is enclosed!), and shows
 * a compact floating action popover (`AI 追问` / `精译区域` / `复制`).
 */
import { matchSemanticRegions } from './layout-engine.ts'
import { saveSnipPng } from './library.ts'
import type {
  InteractionMode,
  PageLayout,
  SelectionPopoverAction,
  SemanticBoxSelection,
} from './types.ts'

export interface RegionCaptureCallbacks {
  getPaperId: () => string | null
  getPageLayout: (page: number) => PageLayout | undefined
  getPageTranslations: (page: number) => Record<string, string>
  onSelectionAction: (action: SelectionPopoverAction, selection: SemanticBoxSelection) => void
  onToast?: (msg: string, tone?: 'info' | 'success' | 'error') => void
}

export class RegionCaptureController {
  private readonly stageEl: HTMLElement
  private readonly callbacks: RegionCaptureCallbacks
  private mode: InteractionMode = 'box'
  private dragging = false
  private activeSurface: HTMLElement | null = null
  private activePane: 'original' | 'translated' = 'original'
  private activePage = 1
  private startX = 0
  private startY = 0
  private marqueeEl: HTMLDivElement | null = null
  private popoverEl: HTMLDivElement | null = null
  private currentSelection: SemanticBoxSelection | null = null
  private popoverScrollTop = 0
  private readonly scrollHostEl: HTMLElement | null

  private readonly handlePointerDown: (ev: PointerEvent) => void
  private readonly handlePointerMove: (ev: PointerEvent) => void
  private readonly handlePointerUp: (ev: PointerEvent) => void
  private readonly handleDocMouseDown: (ev: MouseEvent) => void
  private readonly handleKeyDown: (ev: KeyboardEvent) => void
  private readonly handleScroll: () => void
  private readonly handleResize: () => void

  constructor(stageEl: HTMLElement, callbacks: RegionCaptureCallbacks, initialMode: InteractionMode = 'box') {
    this.stageEl = stageEl
    this.scrollHostEl = stageEl.parentElement
    this.callbacks = callbacks
    this.mode = initialMode
    this.stageEl.classList.toggle('pr-box-mode', initialMode === 'box')

    this.handlePointerDown = (ev) => this.onPointerDown(ev)
    this.handlePointerMove = (ev) => this.onPointerMove(ev)
    this.handlePointerUp = (ev) => {
      void this.onPointerUp(ev)
    }
    this.handleDocMouseDown = (ev) => {
      if (this.popoverEl && !this.popoverEl.contains(ev.target as Node)) {
        this.clearSelectionHighlight()
      }
    }
    this.handleKeyDown = (ev) => {
      if (ev.key === 'Escape') {
        if (this.dragging) {
          this.cleanupDrag()
        } else if (this.currentSelection) {
          this.clearSelectionHighlight()
        }
      }
    }
    this.handleScroll = () => {
      if (!this.currentSelection) return
      const curTop = this.scrollHostEl?.scrollTop ?? 0
      if (Math.abs(curTop - this.popoverScrollTop) >= 8) {
        this.clearSelectionHighlight()
      }
    }
    this.handleResize = () => {
      if (this.currentSelection) {
        this.clearSelectionHighlight()
      }
    }

    this.stageEl.addEventListener('pointerdown', this.handlePointerDown, true)
    window.addEventListener('pointermove', this.handlePointerMove, true)
    window.addEventListener('pointerup', this.handlePointerUp, true)
    document.addEventListener('mousedown', this.handleDocMouseDown)
    window.addEventListener('keydown', this.handleKeyDown)
    this.scrollHostEl?.addEventListener('scroll', this.handleScroll, { passive: true })
    window.addEventListener('resize', this.handleResize)
  }

  public getMode(): InteractionMode {
    return this.mode
  }

  public setMode(next: InteractionMode): void {
    this.mode = next
    this.stageEl.classList.toggle('pr-box-mode', next === 'box')
    if (next !== 'box') {
      this.cleanupDrag()
      this.clearSelectionHighlight()
    }
  }

  public clearSelection(): void {
    this.cleanupDrag()
    this.clearSelectionHighlight()
  }

  public destroy(): void {
    this.cleanupDrag()
    this.clearSelectionHighlight()
    this.popoverEl?.remove()
    this.popoverEl = null
    this.stageEl.removeEventListener('pointerdown', this.handlePointerDown, true)
    window.removeEventListener('pointermove', this.handlePointerMove, true)
    window.removeEventListener('pointerup', this.handlePointerUp, true)
    document.removeEventListener('mousedown', this.handleDocMouseDown)
    window.removeEventListener('keydown', this.handleKeyDown)
    this.scrollHostEl?.removeEventListener('scroll', this.handleScroll)
    window.removeEventListener('resize', this.handleResize)
  }

  private onPointerDown(ev: PointerEvent): void {
    if (this.mode !== 'box' || ev.button !== 0) return
    const target = ev.target as HTMLElement | null
    // Let explicit action buttons (e.g., retry, ask pill) work normally
    if (target?.closest('button')) return

    const origSurface = target?.closest<HTMLElement>('.pr-pdf-surface[data-page]')
    const transSurface = target?.closest<HTMLElement>('.pr-translated-surface[data-page]')
    const surface = origSurface || transSurface
    if (!surface || surface.classList.contains('is-sheet-empty')) return

    ev.preventDefault()
    ev.stopPropagation()

    this.clearSelectionHighlight()

    const rect = surface.getBoundingClientRect()
    this.activeSurface = surface
    this.activePane = origSurface ? 'original' : 'translated'
    this.activePage = Number(surface.dataset.page || '1')
    this.startX = Math.max(0, Math.min(rect.width, ev.clientX - rect.left))
    this.startY = Math.max(0, Math.min(rect.height, ev.clientY - rect.top))
    this.dragging = true

    const marquee = document.createElement('div')
    marquee.className = 'pr-snip-marquee'
    marquee.style.left = `${this.startX}px`
    marquee.style.top = `${this.startY}px`
    marquee.style.width = '0px'
    marquee.style.height = '0px'
    surface.appendChild(marquee)
    this.marqueeEl = marquee
  }

  private onPointerMove(ev: PointerEvent): void {
    if (!this.dragging || !this.activeSurface || !this.marqueeEl) return
    ev.preventDefault()

    const rect = this.activeSurface.getBoundingClientRect()
    const curX = Math.max(0, Math.min(rect.width, ev.clientX - rect.left))
    const curY = Math.max(0, Math.min(rect.height, ev.clientY - rect.top))

    const left = Math.min(this.startX, curX)
    const top = Math.min(this.startY, curY)
    const width = Math.abs(curX - this.startX)
    const height = Math.abs(curY - this.startY)

    this.marqueeEl.style.left = `${left}px`
    this.marqueeEl.style.top = `${top}px`
    this.marqueeEl.style.width = `${width}px`
    this.marqueeEl.style.height = `${height}px`
  }

  private async onPointerUp(ev: PointerEvent): Promise<void> {
    if (!this.dragging || !this.activeSurface || !this.marqueeEl) return
    ev.preventDefault()

    const surface = this.activeSurface
    const pane = this.activePane
    const page = this.activePage
    const surfRect = surface.getBoundingClientRect()
    const curX = Math.max(0, Math.min(surfRect.width, ev.clientX - surfRect.left))
    const curY = Math.max(0, Math.min(surfRect.height, ev.clientY - surfRect.top))

    const left = Math.min(this.startX, curX)
    const top = Math.min(this.startY, curY)
    const width = Math.abs(curX - this.startX)
    const height = Math.abs(curY - this.startY)

    this.cleanupDrag()

    // Ignore tiny accidental clicks (< 12px)
    if (width < 12 || height < 12) return

    const scale = Number(surface.dataset.scale || '1') || 1
    const unscaledRect = {
      x: left / scale,
      y: top / scale,
      width: width / scale,
      height: height / scale,
    }

    // Collect visual DOM-intersecting block/region IDs directly on the dragged surface
    // (critical when dragging on reflowed right translated surfaces!)
    const selClientRect = {
      left: surfRect.left + left,
      top: surfRect.top + top,
      right: surfRect.left + left + width,
      bottom: surfRect.top + top + height,
    }
    const domBlockIds: string[] = []
    const domRegionIds: string[] = []

    surface.querySelectorAll<HTMLElement>('[data-block-id]').forEach((el) => {
      const r = el.getBoundingClientRect()
      const ix = Math.min(selClientRect.right, r.right) - Math.max(selClientRect.left, r.left)
      const iy = Math.min(selClientRect.bottom, r.bottom) - Math.max(selClientRect.top, r.top)
      if (ix >= 4 && iy >= 4 && el.dataset.blockId) {
        domBlockIds.push(el.dataset.blockId)
      }
    })
    surface.querySelectorAll<HTMLElement>('[data-region-id]').forEach((el) => {
      const r = el.getBoundingClientRect()
      const ix = Math.min(selClientRect.right, r.right) - Math.max(selClientRect.left, r.left)
      const iy = Math.min(selClientRect.bottom, r.bottom) - Math.max(selClientRect.top, r.top)
      if (ix >= 4 && iy >= 4 && el.dataset.regionId) {
        domRegionIds.push(el.dataset.regionId)
      }
    })

    const layout = this.callbacks.getPageLayout(page)
    const translations = this.callbacks.getPageTranslations(page)

    let summaryLabel = `p.${page} · 框选区域`
    let structuredText = ''
    let matchedBlocks: SemanticBoxSelection['matchedBlocks'] = []
    let matchedRegionIds: string[] = []
    let needsFigureCrop = true
    let cropRectUnscaled = unscaledRect

    if (layout) {
      const match = matchSemanticRegions(
        layout,
        // If dragging on translated surface and DOM blocks were hit directly, use those exact blocks;
        // also check normalized coords on original surface
        pane === 'original' ? unscaledRect : domBlockIds.length > 0 || domRegionIds.length > 0 ? { x: -9999, y: -9999, width: 0, height: 0 } : unscaledRect,
        translations,
        domBlockIds,
        domRegionIds,
      )
      summaryLabel = match.summaryLabel
      structuredText = match.structuredText
      matchedBlocks = match.matchedBlocks.map((b) => ({
        id: b.id,
        kind: b.kind,
        text: b.text,
        translatedText: translations[b.id],
      }))
      matchedRegionIds = match.matchedRegions.map((r) => r.id)
      needsFigureCrop = match.needsFigureCrop
      if (match.figureRegion) {
        cropRectUnscaled = {
          x: match.figureRegion.x,
          y: match.figureRegion.y,
          width: match.figureRegion.width,
          height: match.figureRegion.height,
        }
      }
    }

    // Synchronously highlight ALL matched blocks/regions on BOTH left & right panes!
    this.highlightMatched(page, matchedBlocks.map((b) => b.id), matchedRegionIds)

    // ONLY crop a visual PNG when a pure graphical figure with no text representation is covered!
    let figureImageUrl: string | undefined
    let figureSavedPath: string | undefined
    if (needsFigureCrop) {
      const cropped = this.cropOriginalCanvasRegion(page, cropRectUnscaled)
      if (cropped) {
        figureImageUrl = cropped
        const paperId = this.callbacks.getPaperId()
        if (paperId) {
          const snipId = `fig-p${page}-${Date.now().toString(36)}`
          figureSavedPath = await saveSnipPng(paperId, snipId, cropped)
        }
      }
    }

    const selection: SemanticBoxSelection = {
      id: `box-p${page}-${Date.now().toString(36)}`,
      page,
      sourcePane: pane,
      rect: {
        x: Math.round(unscaledRect.x),
        y: Math.round(unscaledRect.y),
        width: Math.round(unscaledRect.width),
        height: Math.round(unscaledRect.height),
      },
      matchedBlocks,
      matchedRegionIds,
      summaryLabel,
      structuredText,
      figureImageUrl,
      figureSavedPath,
    }

    this.currentSelection = selection
    this.popoverScrollTop = this.scrollHostEl?.scrollTop ?? 0
    this.showActionPopover(selClientRect, selection)
  }

  private cropOriginalCanvasRegion(
    page: number,
    unscaledRect: { x: number; y: number; width: number; height: number },
  ): string | null {
    const origSurface = this.stageEl.querySelector<HTMLElement>(
      `.pr-pdf-surface[data-page="${page}"]`,
    )
    if (!origSurface) return null
    const canvas = origSurface.querySelector<HTMLCanvasElement>('canvas.pr-pdf-canvas')
    if (!canvas || canvas.width === 0 || canvas.height === 0) return null

    const scale = Number(origSurface.dataset.scale || '1') || 1
    const surfW = origSurface.clientWidth || 1
    const surfH = origSurface.clientHeight || 1
    const ratioX = canvas.width / surfW
    const ratioY = canvas.height / surfH

    const sx = Math.max(0, Math.floor(unscaledRect.x * scale * ratioX))
    const sy = Math.max(0, Math.floor(unscaledRect.y * scale * ratioY))
    const sw = Math.min(canvas.width - sx, Math.max(1, Math.ceil(unscaledRect.width * scale * ratioX)))
    const sh = Math.min(canvas.height - sy, Math.max(1, Math.ceil(unscaledRect.height * scale * ratioY)))
    if (sw < 10 || sh < 10) return null

    const tmp = document.createElement('canvas')
    tmp.width = sw
    tmp.height = sh
    const ctx = tmp.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, sw, sh)
    ctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh)
    return tmp.toDataURL('image/png')
  }

  private highlightMatched(page: number, blockIds: string[], regionIds: string[]): void {
    const row = this.stageEl.querySelector<HTMLElement>(`.pr-page-row[data-page="${page}"]`)
    if (!row) return
    for (const id of blockIds) {
      row
        .querySelectorAll<HTMLElement>(`[data-block-id="${CSS.escape(id)}"]`)
        .forEach((el) => el.classList.add('is-box-selected'))
    }
    for (const rid of regionIds) {
      row
        .querySelectorAll<HTMLElement>(`[data-region-id="${CSS.escape(rid)}"]`)
        .forEach((el) => el.classList.add('is-box-selected'))
    }
  }

  private clearSelectionHighlight(): void {
    this.stageEl
      .querySelectorAll<HTMLElement>('.is-box-selected')
      .forEach((el) => el.classList.remove('is-box-selected'))
    this.currentSelection = null
    if (this.popoverEl) {
      this.popoverEl.style.display = 'none'
    }
  }

  private showActionPopover(
    anchorRect: { left: number; top: number; right: number; bottom: number },
    selection: SemanticBoxSelection,
  ): void {
    if (!this.popoverEl) {
      const pop = document.createElement('div')
      pop.className = 'pr-selection-popover pr-box-popover'
      pop.addEventListener('mousedown', (ev) => ev.stopPropagation())
      pop.addEventListener('click', (ev) => {
        const btn = (ev.target as HTMLElement | null)?.closest<HTMLButtonElement>('button[data-box-act]')
        if (!btn || !this.currentSelection) return
        const act = btn.dataset.boxAct
        const sel = this.currentSelection
        if (act === 'add' || act === 'explain') {
          this.callbacks.onSelectionAction(act, sel)
          this.clearSelectionHighlight()
        } else if (act === 'copy') {
          const textToCopy = sel.structuredText || sel.summaryLabel
          void navigator.clipboard?.writeText?.(textToCopy)
          void window.DSHApp?.system?.copyText?.(textToCopy)
          this.callbacks.onToast?.('已复制框选内容', 'success')
          this.clearSelectionHighlight()
        } else if (act === 'close') {
          this.clearSelectionHighlight()
        }
      })
      document.body.appendChild(pop)
      this.popoverEl = pop
    }

    const pop = this.popoverEl
    pop.innerHTML = `
      <span class="pr-box-pop-label dsh-num">${selection.summaryLabel}</span>
      <button type="button" class="is-primary" data-box-act="add">添加到对话</button>
      <button type="button" data-box-act="explain">解析</button>
      <button type="button" data-box-act="copy">复制</button>
      <button type="button" data-box-act="close" aria-label="取消">×</button>
    `
    pop.style.display = 'inline-flex'
    const popW = pop.offsetWidth || 320
    const popH = pop.offsetHeight || 34
    const preferTop = anchorRect.top - popH - 8
    const top =
      preferTop >= 52
        ? preferTop
        : Math.min(window.innerHeight - popH - 12, Math.max(52, anchorRect.bottom + 8))
    const centerX = (anchorRect.left + anchorRect.right) / 2
    const maxLeft = Math.max(12, window.innerWidth - popW - 12)
    const left = Math.max(12, Math.min(maxLeft, Math.round(centerX - popW / 2)))
    pop.style.top = `${Math.round(top)}px`
    pop.style.left = `${left}px`
  }

  private cleanupDrag(): void {
    this.dragging = false
    this.activeSurface = null
    if (this.marqueeEl) {
      this.marqueeEl.remove()
      this.marqueeEl = null
    }
  }
}
