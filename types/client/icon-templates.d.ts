export interface PaletteTone {
    id: string;
    /** Primary color alias (matches `bgStart`) for callers expecting `.bg`. */
    bg: string;
    bgStart: string;
    bgEnd: string;
    fg: string;
}
export declare const ICON_TONES: readonly PaletteTone[];
export interface VectorTemplate {
    id: string;
    /** 24x24 Lucide-proportioned vector primitives with explicit `fill="none"`. */
    glyph: string;
}
export declare const VECTOR_TEMPLATES: readonly VectorTemplate[];
export declare function buildTemplateSvg(template: VectorTemplate, tone: PaletteTone): string;
export declare function buildToneDotUrl(tone: PaletteTone): string;
