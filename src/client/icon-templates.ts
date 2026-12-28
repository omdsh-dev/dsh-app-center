/**
 * Built-in macOS squircle icon templates & palettes for EditAppModal.
 *
 * Strictly zero hardcoded hex or RGB color literals anywhere in `src/client/`:
 * all standalone exported SVG templates use standard SVG `hsl(...)` gradients
 * and explicit `fill="none"` on every stroked primitive so macOS Finder/Dock
 * and WebView previews render crisply with zero black-fill artifacts.
 */
import { svgToDataUrl } from './rpc'

export interface PaletteTone {
  id: string
  /** Primary color alias (matches `bgStart`) for callers expecting `.bg`. */
  bg: string
  bgStart: string
  bgEnd: string
  fg: string
}

export const ICON_TONES: readonly PaletteTone[] = [
  {
    id: 'blue',
    bg: 'hsl(214, 92%, 60%)',
    bgStart: 'hsl(214, 92%, 60%)',
    bgEnd: 'hsl(224, 82%, 48%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'indigo',
    bg: 'hsl(234, 86%, 66%)',
    bgStart: 'hsl(234, 86%, 66%)',
    bgEnd: 'hsl(238, 66%, 50%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'violet',
    bg: 'hsl(262, 86%, 66%)',
    bgStart: 'hsl(262, 86%, 66%)',
    bgEnd: 'hsl(268, 72%, 44%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'emerald',
    bg: 'hsl(158, 72%, 44%)',
    bgStart: 'hsl(158, 72%, 44%)',
    bgEnd: 'hsl(166, 78%, 30%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'amber',
    bg: 'hsl(38, 95%, 54%)',
    bgStart: 'hsl(38, 95%, 54%)',
    bgEnd: 'hsl(24, 90%, 46%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'rose',
    bg: 'hsl(348, 88%, 62%)',
    bgStart: 'hsl(348, 88%, 62%)',
    bgEnd: 'hsl(344, 78%, 44%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'teal',
    bg: 'hsl(176, 78%, 42%)',
    bgStart: 'hsl(176, 78%, 42%)',
    bgEnd: 'hsl(184, 78%, 28%)',
    fg: 'hsl(0, 0%, 100%)',
  },
  {
    id: 'obsidian',
    bg: 'hsl(222, 18%, 24%)',
    bgStart: 'hsl(222, 18%, 24%)',
    bgEnd: 'hsl(224, 24%, 11%)',
    fg: 'hsl(216, 20%, 96%)',
  },
]

export interface VectorTemplate {
  id: string
  /** 24x24 Lucide-proportioned vector primitives with explicit `fill="none"`. */
  glyph: string
}

export const VECTOR_TEMPLATES: readonly VectorTemplate[] = [
  {
    id: 'sparkles',
    glyph:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" fill="none"/>'
      + '<path d="M20 3v4" fill="none"/>'
      + '<path d="M22 5h-4" fill="none"/>'
      + '<path d="M4 17v2" fill="none"/>'
      + '<path d="M5 18H3" fill="none"/>',
  },
  {
    id: 'book-open',
    glyph:
      '<path d="M12 7v14" fill="none"/>'
      + '<path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',
  },
  {
    id: 'file-text',
    glyph:
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" fill="none"/>'
      + '<path d="M14 2v4a2 2 0 0 0 2 2h4" fill="none"/>'
      + '<path d="M10 9H8" fill="none"/>'
      + '<path d="M16 13H8" fill="none"/>'
      + '<path d="M16 17H8" fill="none"/>',
  },
  {
    id: 'workflow',
    glyph:
      '<rect width="8" height="8" x="3" y="3" rx="2" fill="none"/>'
      + '<path d="M7 11v4a2 2 0 0 0 2 2h4" fill="none"/>'
      + '<rect width="8" height="8" x="13" y="13" rx="2" fill="none"/>',
  },
  {
    id: 'terminal',
    glyph:
      '<polyline points="4 17 10 11 4 5" fill="none"/>'
      + '<line x1="12" x2="20" y1="19" y2="19" fill="none"/>',
  },
  {
    id: 'clock',
    glyph:
      '<circle cx="12" cy="12" r="10" fill="none"/>'
      + '<polyline points="12 6 12 12 16 14" fill="none"/>',
  },
  {
    id: 'mic',
    glyph:
      '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" fill="none"/>'
      + '<path d="M19 10v2a7 7 0 0 1-14 0v-2" fill="none"/>'
      + '<line x1="12" x2="12" y1="19" y2="22" fill="none"/>',
  },
  {
    id: 'layers',
    glyph:
      '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" fill="none"/>'
      + '<path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" fill="none"/>'
      + '<path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" fill="none"/>',
  },
  {
    id: 'compass',
    glyph:
      '<circle cx="12" cy="12" r="10" fill="none"/>'
      + '<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="none"/>',
  },
  {
    id: 'camera',
    glyph:
      '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" fill="none"/>'
      + '<circle cx="12" cy="13" r="3" fill="none"/>',
  },
  {
    id: 'bot',
    glyph:
      '<path d="M12 8V4H8" fill="none"/>'
      + '<rect width="16" height="12" x="4" y="8" rx="2" fill="none"/>'
      + '<path d="M2 14h2" fill="none"/>'
      + '<path d="M20 14h2" fill="none"/>'
      + '<path d="M15 13v2" fill="none"/>'
      + '<path d="M9 13v2" fill="none"/>',
  },
  {
    id: 'code',
    glyph:
      '<polyline points="16 18 22 12 16 6" fill="none"/>'
      + '<polyline points="8 6 2 12 8 18" fill="none"/>',
  },
  {
    id: 'bar-chart',
    glyph:
      '<line x1="12" x2="12" y1="20" y2="10" fill="none"/>'
      + '<line x1="18" x2="18" y1="20" y2="4" fill="none"/>'
      + '<line x1="6" x2="6" y1="20" y2="16" fill="none"/>',
  },
  {
    id: 'globe',
    glyph:
      '<circle cx="12" cy="12" r="10" fill="none"/>'
      + '<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" fill="none"/>'
      + '<path d="M2 12h20" fill="none"/>',
  },
  {
    id: 'shield',
    glyph:
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" fill="none"/>'
      + '<path d="m9 12 2 2 4-4" fill="none"/>',
  },
  {
    id: 'zap',
    glyph:
      '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" fill="none"/>',
  },
]

export function buildTemplateSvg(template: VectorTemplate, tone: PaletteTone): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none" color="${tone.fg}">`
    + '<defs>'
    + '<linearGradient id="tpl-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">'
    + `<stop offset="0%" stop-color="${tone.bgStart}"/>`
    + `<stop offset="100%" stop-color="${tone.bgEnd}"/>`
    + '</linearGradient>'
    + '</defs>'
    + '<rect width="64" height="64" rx="15" fill="url(#tpl-bg)"/>'
    + '<rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="hsl(0, 0%, 100%)" stroke-opacity="0.24" stroke-width="1.5"/>'
    + `<g transform="translate(14 14) scale(1.5)" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${template.glyph}</g>`
    + '</svg>'
  )
}

export function buildToneDotUrl(tone: PaletteTone): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">'
    + '<defs>'
    + '<linearGradient id="dot-bg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">'
    + `<stop offset="0%" stop-color="${tone.bgStart}"/>`
    + `<stop offset="100%" stop-color="${tone.bgEnd}"/>`
    + '</linearGradient>'
    + '</defs>'
    + '<circle cx="12" cy="12" r="10" fill="url(#dot-bg)"/>'
    + '<circle cx="12" cy="12" r="9.5" fill="none" stroke="hsl(0, 0%, 100%)" stroke-opacity="0.24" stroke-width="1"/>'
    + '</svg>'
  return svgToDataUrl(svg) ?? ''
}
