import type { CSSProperties } from 'react';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import { SCULPTURAL_SLOGANS } from '../data/introContent';
import { SITE_META } from '../data/siteData';
import type { FlagshipAppId, Lang } from '../data/types';
import { cn, type LightboxImage } from './ui/Primitives';

interface HeroProps {
  lang: Lang;
  motionPaused: boolean;
  onToggleMotion: () => void;
  onNavigateApp: (id: FlagshipAppId) => void;
  onOpenLightbox: (img: LightboxImage) => void;
}

interface OrbitTile {
  id: FlagshipAppId;
  label: { zh: string; en: string };
  icon: string;
  palette: 'tile-ice' | 'tile-mint' | 'tile-lavender' | 'tile-peach' | 'tile-cyan' | 'tile-sand';
  posClass: string;
  burstX: string;
  burstY: string;
  delay: string;
  bobDelay: string;
}

const ORBIT_TILES: OrbitTile[] = [
  {
    id: 'knowledge-studio',
    label: { zh: '随记', en: 'Vault' },
    icon: './icons/knowledge-studio.svg',
    palette: 'tile-sand',
    posClass: 'left-[2%] top-[7%] sm:left-[4%] sm:top-[6%]',
    burstX: '80px',
    burstY: '70px',
    delay: '2050ms',
    bobDelay: '0s',
  },
  {
    id: 'paper-reader',
    label: { zh: '论文阅读', en: 'Papers' },
    icon: './icons/paper-reader.svg',
    palette: 'tile-ice',
    posClass: 'right-[2%] top-[3%] sm:right-[6%] sm:top-[4%]',
    burstX: '-70px',
    burstY: '76px',
    delay: '2200ms',
    bobDelay: '-1.1s',
  },
  {
    id: 'audio-notes',
    label: { zh: '听记', en: 'Audio' },
    icon: './icons/audio-notes.svg',
    palette: 'tile-mint',
    posClass: 'right-[-1%] top-[44%] sm:right-[0%] sm:top-[42%]',
    burstX: '-88px',
    burstY: '12px',
    delay: '2350ms',
    bobDelay: '-2.3s',
  },
  {
    id: 'flow-pilot',
    label: { zh: '智流', en: 'Flow' },
    icon: './icons/flow-pilot.svg',
    palette: 'tile-lavender',
    posClass: 'left-[-1%] bottom-[21%] sm:left-[0%] sm:bottom-[20%]',
    burstX: '96px',
    burstY: '-24px',
    delay: '2480ms',
    bobDelay: '-3.4s',
  },
  {
    id: 'snap-pilot',
    label: { zh: '智能截图', en: 'Snap' },
    icon: './icons/snap-pilot.svg',
    palette: 'tile-cyan',
    posClass: 'right-[7%] bottom-[7%] sm:right-[10%] sm:bottom-[8%]',
    burstX: '-56px',
    burstY: '-64px',
    delay: '2620ms',
    bobDelay: '-4.2s',
  },
  {
    id: 'live-island',
    label: { zh: '执行悬浮窗', en: 'Island' },
    icon: './icons/live-island.svg',
    palette: 'tile-peach',
    posClass: 'left-[18%] bottom-[4%] sm:left-[20%] sm:bottom-[5%]',
    burstX: '44px',
    burstY: '-72px',
    delay: '2760ms',
    bobDelay: '-5.1s',
  },
];

export function Hero({ lang, motionPaused, onToggleMotion, onNavigateApp, onOpenLightbox }: HeroProps) {
  const [introKey, setIntroKey] = useState(0);

  const heroLightbox: LightboxImage = {
    src: './media/crops/01-app-center-home.webp',
    alt:
      lang === 'zh'
        ? 'APP 中心主界面：统一中枢输入框、已安装应用与发现页'
        : 'APP Center home screen: unified hub input, installed apps, and discovery',
    title: lang === 'zh' ? 'APP 中心 · v0.11.0' : 'APP Center · v0.11.0',
    caption: SCULPTURAL_SLOGANS.heroDesc[lang],
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[700px] items-center overflow-x-clip pb-16 pt-24 sm:min-h-[100svh] sm:pb-20 sm:pt-20"
    >
      <div className="hero-dot-field pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        key={introKey}
        className="site-container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10"
      >
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start">
          <span
            className="hero-copy-reveal mb-7 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.06em] text-[var(--ui-ink-4)]"
            style={{ '--copy-delay': '1720ms' } as CSSProperties}
          >
            <span className="chapter-pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--ui-accent)]" aria-hidden="true" />
            {SCULPTURAL_SLOGANS.heroEyebrow[lang]}
          </span>

          <div
            className="hero-copy-reveal mb-6 flex items-center gap-4"
            style={{ '--copy-delay': '1840ms' } as CSSProperties}
          >
            <img
              src="./icons/app-center.svg"
              alt="APP Center"
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 rounded-[18px] shadow-[var(--ui-shadow-card)]"
            />
            <h1 className="m-0 font-display text-[clamp(36px,4.4vw,52px)] font-semibold leading-[1.04] tracking-[-0.04em]">
              <span className="text-[var(--ui-ink-1)]">APP </span>
              <span className="text-[var(--ui-accent-wordmark)]">{lang === 'zh' ? '中心' : 'Center'}</span>
            </h1>
          </div>

          <h2
            className="hero-copy-reveal m-0 font-display text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.28] tracking-[-0.03em] text-[var(--ui-ink-1)]"
            style={{ '--copy-delay': '1960ms' } as CSSProperties}
          >
            {SCULPTURAL_SLOGANS.heroLine1[lang]}
            <span className="block font-normal text-[var(--ui-ink-3)]">{SCULPTURAL_SLOGANS.heroLine2[lang]}</span>
          </h2>

          <p
            className="hero-copy-reveal editorial-prose m-0 mt-5 max-w-[46ch] text-[15px]"
            style={{ '--copy-delay': '2080ms' } as CSSProperties}
          >
            {SCULPTURAL_SLOGANS.heroDesc[lang]}
          </p>

          <div
            className="hero-copy-reveal mt-5 flex flex-wrap items-center gap-1.5"
            style={{ '--copy-delay': '2140ms' } as CSSProperties}
          >
            {SCULPTURAL_SLOGANS.heroCapabilityPills[lang].map((cap) => (
              <span
                key={cap}
                className="rounded-md bg-[var(--ui-bg-subtle)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--ui-ink-2)]"
              >
                {cap}
              </span>
            ))}
          </div>

          <div
            className="hero-copy-reveal mt-7 flex flex-wrap items-center gap-3"
            style={{ '--copy-delay': '2220ms' } as CSSProperties}
          >
            <a href="#install" className="cta-solid">
              <span>{lang === 'zh' ? '快速安装' : 'Quick start'}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
            </a>

            <a href={SITE_META.repoUrl} target="_blank" rel="noopener noreferrer" className="repo-pill">
              <span className="text-[var(--ui-ink-4)]">$</span>
              <span>github / omdsh-dev / dsh-app-center</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ui-ink-4)]" strokeWidth={1.8} />
            </a>
          </div>

          <p
            className="hero-copy-reveal m-0 mt-5 font-mono text-[11.5px] text-[var(--ui-ink-4)] tabular-nums"
            style={{ '--copy-delay': '2320ms' } as CSSProperties}
          >
            macOS · DSH {SITE_META.dshEngine} · Node {SITE_META.nodeEngine} · v{SITE_META.version}
          </p>
        </div>

        {/* Right Sculptural 3D macOS Window + SVG Sketch + Clickable Orbiting 3D Tiles */}
        <div className="mx-auto flex w-full max-w-[620px] flex-col items-center">
          <div className="hero-stage-3d relative flex w-full flex-col items-center py-12 sm:py-16">
            {/* Phase 1: Wireframe SVG Sketch that draws then dissolves */}
            <svg
              viewBox="0 0 560 390"
              fill="none"
              className="hero-sketch-overlay absolute inset-0 z-20 m-auto h-[84%] w-[88%]"
              aria-hidden="true"
            >
              <rect x="48" y="42" width="464" height="306" rx="20" strokeWidth="1.25" pathLength={1} className="hero-sketch-path" />
              <line x1="48" y1="84" x2="512" y2="84" strokeWidth="1" pathLength={1} className="hero-sketch-path" />
              <circle cx="74" cy="63" r="4.5" strokeWidth="1" pathLength={1} className="hero-sketch-path" />
              <circle cx="90" cy="63" r="4.5" strokeWidth="1" pathLength={1} className="hero-sketch-path" />
              <circle cx="106" cy="63" r="4.5" strokeWidth="1" pathLength={1} className="hero-sketch-path" />
              <rect x="166" y="128" width="228" height="52" rx="12" strokeWidth="1.25" pathLength={1} className="hero-sketch-path-2" />
              <rect x="92" y="206" width="116" height="104" rx="12" strokeWidth="1" pathLength={1} className="hero-sketch-path-2" />
              <rect x="222" y="206" width="116" height="104" rx="12" strokeWidth="1" pathLength={1} className="hero-sketch-path-2" />
              <rect x="352" y="206" width="116" height="104" rx="12" strokeWidth="1" pathLength={1} className="hero-sketch-path-2" />
            </svg>

            {/* Faint Elliptical Orbits + Gliding Orbital Runner Dot */}
            <svg viewBox="0 0 620 460" className="hero-orbit-layer absolute inset-0 h-full w-full" aria-hidden="true">
              <ellipse cx="310" cy="230" rx="284" ry="188" className="hero-orbit-ring" />
              <ellipse cx="310" cy="230" rx="232" ry="146" className="hero-orbit-ring" strokeDasharray="3 6" />
              <g className="hero-orbit-runner-track">
                <circle cx="594" cy="230" r="3" className="hero-orbit-runner-dot" />
              </g>
            </svg>

            {/* Soft Blurred Floor Shadow */}
            <div className="hero-floor-shadow" aria-hidden="true" />

            {/* Phase 2: Brushed-Aluminum 3D macOS Window */}
            <div className="hero-window-3d relative z-10 w-[82%] sm:w-[78%]">
              <button
                type="button"
                onClick={() => onOpenLightbox(heroLightbox)}
                aria-label={heroLightbox.title}
                className="hero-window-shell block w-full cursor-zoom-in p-[6px] text-left"
              >
                <div className="hero-window-bezel">
                  <div className="hero-window-screen">
                    <div className="flex h-6 items-center gap-1.5 border-b border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] px-2.5">
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-close)]" aria-hidden="true" />
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-min)]" aria-hidden="true" />
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-max)]" aria-hidden="true" />
                      <span className="ml-1.5 font-mono text-[9.5px] text-[var(--ui-ink-4)]">DSH · APP Center</span>
                    </div>
                    <img
                      src="./media/crops/01-app-center-home.webp"
                      alt={heroLightbox.alt}
                      width={1500}
                      height={1088}
                      className="block aspect-[1500/1040] w-full object-cover object-top"
                    />
                    <div className="hero-window-shine" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </div>

            {/* Phase 3: 6 Clickable Extruded 3D Tactile App Tiles -> #/apps/<id> */}
            <div className="pointer-events-none absolute inset-0 z-20 hidden sm:block">
              {ORBIT_TILES.map((tile) => (
                <div
                  key={tile.id}
                  className={cn('tile-3d-anchor pointer-events-auto', tile.posClass)}
                  style={
                    {
                      '--burst-x': tile.burstX,
                      '--burst-y': tile.burstY,
                      '--tile-delay': tile.delay,
                    } as CSSProperties
                  }
                >
                  <div className="tile-3d-bob" style={{ '--bob-delay': tile.bobDelay } as CSSProperties}>
                    <a
                      href={`#/apps/${tile.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateApp(tile.id);
                      }}
                      className={cn('tile-3d tile-3d-interactive', tile.palette)}
                    >
                      <img src={tile.icon} alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-[6px]" />
                      <span className="text-[12px] font-medium text-[var(--ui-ink-1)]">{tile.label[lang]}</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--ui-ink-4)]" strokeWidth={1.8} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            className="hero-copy-reveal relative z-10 m-0 mt-5 text-center font-mono text-[10.5px] tracking-[0.18em] text-[var(--ui-ink-4)]"
            style={{ '--copy-delay': '2500ms' } as CSSProperties}
          >
            — CREATE · QUICK EDIT · FULL DSH CAPABILITIES —
          </p>
        </div>
      </div>

      {/* Quiet Bottom-Right Hero Motion Controls */}
      <div className="site-container pointer-events-none absolute inset-x-0 bottom-4 flex justify-end">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[var(--ui-bg-subtle)]/90 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setIntroKey((k) => k + 1)}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium text-[var(--ui-ink-3)] transition-colors hover:bg-[var(--ui-bg-base)] hover:text-[var(--ui-ink-1)]"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.8} />
            <span>{lang === 'zh' ? '重播开场' : 'Replay'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium text-[var(--ui-ink-3)] transition-colors hover:bg-[var(--ui-bg-base)] hover:text-[var(--ui-ink-1)]"
          >
            {motionPaused ? <Play className="h-3 w-3" strokeWidth={1.8} /> : <Pause className="h-3 w-3" strokeWidth={1.8} />}
            <span>{motionPaused ? (lang === 'zh' ? '继续动效' : 'Resume') : lang === 'zh' ? '暂停动效' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
