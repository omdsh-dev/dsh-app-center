import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, ZoomIn } from 'lucide-react';
import { APP_DETAILS_MAP, APP_DETAIL_ORDER, APP_DETAIL_UI, type AppDetail } from '../data/appDetails';
import { INTRO_UI } from '../data/introContent';
import type { FlagshipAppId, Lang } from '../data/types';
import { CopyButton, EASE_OUT, Kbd, Pill, Reveal, SegmentedControl, cn, type LightboxImage } from './ui/Primitives';

interface AppDetailPageProps {
  appId: FlagshipAppId;
  lang: Lang;
  onBack: () => void;
  onSelectApp: (id: FlagshipAppId) => void;
  onCopy: (text: string, label?: string) => void;
  onOpenLightbox: (img: LightboxImage) => void;
}

function displayModeLabel(mode: AppDetail['displayMode'], lang: Lang): string {
  if (mode === 'sidebar') return APP_DETAIL_UI.modeSidebar[lang];
  if (mode === 'floating') return APP_DETAIL_UI.modeFloating[lang];
  if (mode === 'app') return APP_DETAIL_UI.modeApp[lang];
  return APP_DETAIL_UI.modeBoth[lang];
}

export function AppDetailPage({
  appId,
  lang,
  onBack,
  onSelectApp,
  onCopy,
  onOpenLightbox,
}: AppDetailPageProps) {
  const app = APP_DETAILS_MAP[appId] ?? APP_DETAILS_MAP['knowledge-studio'];
  const [mediaIdx, setMediaIdx] = useState(0);

  useEffect(() => {
    setMediaIdx(0);
  }, [appId]);

  const activeMedia = app.media[mediaIdx] ?? app.media[0];
  const orderIdx = APP_DETAIL_ORDER.indexOf(app.id);
  const prevId = APP_DETAIL_ORDER[(orderIdx - 1 + APP_DETAIL_ORDER.length) % APP_DETAIL_ORDER.length];
  const nextId = APP_DETAIL_ORDER[(orderIdx + 1) % APP_DETAIL_ORDER.length];
  const prevApp = APP_DETAILS_MAP[prevId];
  const nextApp = APP_DETAILS_MAP[nextId];

  const handleZoom = () => {
    if (!activeMedia) return;
    onOpenLightbox({
      src: activeMedia.type === 'video' ? activeMedia.poster || activeMedia.src : activeMedia.src,
      alt: `${app.name[lang]} — ${activeMedia.label[lang]}`,
      title: `${app.name[lang]} v${app.version} · ${activeMedia.label[lang]}`,
      caption: activeMedia.caption[lang],
    });
  };

  return (
    <div className="min-h-screen pb-28 pt-24 sm:pt-28">
      <div className="site-container">
        {/* Top Back + 7-App Quick Switcher */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-9 w-fit items-center gap-2 rounded-full bg-[var(--ui-bg-subtle)] px-4 text-[13px] font-medium text-[var(--ui-ink-1)] transition-colors hover:bg-[var(--ui-bg-soft-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>{APP_DETAIL_UI.backHome[lang]}</span>
          </button>

          <div
            role="navigation"
            aria-label={lang === 'zh' ? '切换旗舰应用' : 'Switch flagship app'}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {APP_DETAIL_ORDER.map((id) => {
              const item = APP_DETAILS_MAP[id];
              const active = id === app.id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectApp(id)}
                  className={cn(
                    'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors duration-150',
                    active
                      ? 'bg-[var(--ui-ink-1)] text-[var(--ui-bg-base)]'
                      : 'bg-[var(--ui-bg-subtle)] text-[var(--ui-ink-2)] hover:bg-[var(--ui-bg-soft-hover)] hover:text-[var(--ui-ink-1)]',
                  )}
                >
                  <img src={item.icon} alt="" width={16} height={16} className="h-4 w-4 rounded-[4px]" />
                  <span>{item.name[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sculptural App Hero */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-12">
          <div className="flex flex-col items-start">
            <div className="mb-6 flex items-center gap-5">
              <div className={cn('app-detail-tile-3d shrink-0', app.tileTone)}>
                <img src={app.icon} alt={app.name[lang]} width={44} height={44} className="h-11 w-11 rounded-[11px]" />
              </div>
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Pill>v{app.version}</Pill>
                  <Pill tone={app.displayMode === 'floating' ? 'accent' : 'neutral'}>
                    {displayModeLabel(app.displayMode, lang)}
                  </Pill>
                </div>
                <h1 className="m-0 font-display text-[clamp(30px,4vw,46px)] font-semibold leading-[1.08] tracking-[-0.038em] text-[var(--ui-ink-1)]">
                  {app.name[lang]}
                </h1>
              </div>
            </div>

            <p className="m-0 font-display text-[clamp(18px,2.2vw,23px)] font-medium leading-[1.38] tracking-[-0.02em] text-[var(--ui-ink-1)]">
              {app.tagline[lang]}
            </p>
            <p className="editorial-prose m-0 mt-3.5 max-w-[60ch] text-[15px]">{app.heroDescription[lang]}</p>
          </div>

          {/* Right Quick Install & Hotkey Card */}
          <div className="soft-card flex flex-col gap-4">
            <div>
              <div className="mb-2 font-mono text-[11px] text-[var(--ui-ink-4)]">{APP_DETAIL_UI.installLabel[lang]}</div>
              <div className="flex items-center justify-between gap-2 rounded-[10px] bg-[var(--ui-bg-base)] px-3.5 py-2.5">
                <code className="truncate font-mono text-[12px] text-[var(--ui-ink-1)]">{app.packageName}</code>
                <CopyButton
                  text={app.installCmd}
                  label={INTRO_UI.copy[lang]}
                  copiedLabel={INTRO_UI.copied[lang]}
                  onCopy={() => onCopy(app.installCmd, app.name[lang])}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ui-line-1)] pt-3.5 text-[12.5px]">
              <span className="text-[var(--ui-ink-3)]">{APP_DETAIL_UI.hotkeyLabel[lang]}</span>
              <div className="flex items-center gap-1.5">
                {app.hotkey ? (
                  <>
                    <Kbd>{app.hotkey}</Kbd>
                    {app.secondaryHotkey ? <Kbd>{app.secondaryHotkey}</Kbd> : null}
                  </>
                ) : (
                  <span className="text-[var(--ui-ink-2)]">{APP_DETAIL_UI.noHotkey[lang]}</span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--ui-line-1)] pt-3.5">
              <span className="font-mono text-[11.5px] text-[var(--ui-ink-3)] tabular-nums">
                {app.exposedActions.length} {lang === 'zh' ? '项可联动能力' : 'exposed actions'}
              </span>
              <a
                href={app.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--ui-accent-text)] hover:underline"
              >
                <span>{APP_DETAIL_UI.npmLink[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </section>

        {/* Centerpiece Media Gallery */}
        {activeMedia ? (
          <Reveal className="mt-12">
            {app.media.length > 1 ? (
              <div className="mb-4 flex justify-start">
                <SegmentedControl
                  layoutId={`detail-media-${app.id}`}
                  ariaLabel={app.name[lang]}
                  size="sm"
                  value={String(mediaIdx)}
                  onChange={(v) => setMediaIdx(Number(v))}
                  options={app.media.map((m, idx) => ({
                    value: String(idx),
                    label: m.label[lang],
                  }))}
                />
              </div>
            ) : null}

            <div className="centerpiece-frame">
              <div className="centerpiece-inner relative">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${app.id}-${mediaIdx}`}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    {activeMedia.type === 'video' ? (
                      <video
                        src={activeMedia.src}
                        poster={activeMedia.poster}
                        aria-label={activeMedia.label[lang]}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="block aspect-[1280/860] w-full bg-[var(--ui-bg-base)] object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={handleZoom}
                        aria-label={`${activeMedia.label[lang]} — ${INTRO_UI.zoomHint[lang]}`}
                        className="group relative block w-full cursor-zoom-in p-0 text-left"
                      >
                        <img
                          src={activeMedia.src}
                          alt={`${app.name[lang]} — ${activeMedia.label[lang]}`}
                          width={1500}
                          height={1088}
                          className="block aspect-[1500/1020] w-full object-cover object-top"
                        />
                        <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--ui-media-pill-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--ui-media-pill-ink)] opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.9} />
                          {INTRO_UI.zoomHint[lang]}
                        </span>
                      </button>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="m-0 mt-4 px-1 text-[13.5px] leading-[1.6] text-[var(--ui-ink-2)]">{activeMedia.caption[lang]}</p>
          </Reveal>
        ) : null}

        {/* 4 Soft DSH Capability Cards */}
        <section className="mt-20 border-t border-[var(--ui-line-1)] pt-16">
          <Reveal className="mb-8">
            <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--ui-ink-4)]">
              {APP_DETAIL_UI.dshCapsEyebrow[lang]}
            </span>
            <h2 className="m-0 mt-2 font-display text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.032em] text-[var(--ui-ink-1)]">
              {APP_DETAIL_UI.dshCapsTitle[lang]}
            </h2>
          </Reveal>

          <Reveal delay={0.04} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {app.dshCapabilities.map((cap) => (
              <div key={cap.apiTag} className="soft-card flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 text-[16px] font-semibold tracking-[-0.018em] text-[var(--ui-ink-1)]">
                    {cap.title[lang]}
                  </h3>
                  <code className="rounded-md bg-[var(--ui-accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ui-accent-text)]">
                    {cap.apiTag}
                  </code>
                </div>
                <p className="editorial-prose m-0 text-[13.5px]">{cap.desc[lang]}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Borderless Editorial Exposed Actions + Cross-App Synergy */}
        <section className="mt-16 grid grid-cols-1 gap-12 border-t border-[var(--ui-line-1)] pt-16 lg:grid-cols-2">
          <Reveal>
            <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--ui-ink-4)]">
              {APP_DETAIL_UI.actionsEyebrow[lang]}
            </span>
            <h2 className="m-0 mt-2 font-display text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.028em] text-[var(--ui-ink-1)]">
              {APP_DETAIL_UI.actionsTitle[lang]}
            </h2>

            <div className="mt-6 flex flex-col divide-y divide-[var(--ui-line-1)]">
              {app.exposedActions.map((act) => (
                <div key={act.name} className="py-4 first:pt-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <code className="font-mono text-[13px] font-semibold text-[var(--ui-ink-1)]">{act.name}</code>
                      <span className="text-[13px] text-[var(--ui-ink-2)]">· {act.title[lang]}</span>
                    </div>
                    <Pill tone={act.mode === 'headless' ? 'success' : 'accent'}>
                      {act.mode === 'headless' ? APP_DETAIL_UI.modeHeadless[lang] : APP_DETAIL_UI.modeUiRpc[lang]}
                    </Pill>
                  </div>
                  <p className="editorial-prose m-0 mt-1.5 text-[13.5px]">{act.desc[lang]}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--ui-ink-4)]">
              {APP_DETAIL_UI.synergyEyebrow[lang]}
            </span>
            <h2 className="m-0 mt-2 font-display text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.028em] text-[var(--ui-ink-1)]">
              {APP_DETAIL_UI.synergyTitle[lang]}
            </h2>

            <div className="mt-6 flex flex-col gap-4">
              {app.synergyStories.map((story) => (
                <div key={story.flowTag} className="soft-card flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ui-accent-text)]">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                      {story.partner[lang]}
                    </span>
                    <code className="font-mono text-[11px] text-[var(--ui-ink-4)]">{story.flowTag}</code>
                  </div>
                  <h3 className="m-0 text-[15.5px] font-semibold text-[var(--ui-ink-1)]">{story.title[lang]}</h3>
                  <p className="editorial-prose m-0 text-[13.5px]">{story.desc[lang]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Prev / Next Flagship App Navigation */}
        <nav
          aria-label="Adjacent apps"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--ui-line-1)] pt-12 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => onSelectApp(prevApp.id)}
            className="soft-card flex items-center gap-4 text-left"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--ui-ink-3)]" strokeWidth={1.8} />
            <img src={prevApp.icon} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-[9px]" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-[var(--ui-ink-4)]">{APP_DETAIL_UI.prevApp[lang]}</div>
              <div className="truncate text-[15px] font-semibold text-[var(--ui-ink-1)]">{prevApp.name[lang]}</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectApp(nextApp.id)}
            className="soft-card flex items-center justify-end gap-4 text-right"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-[var(--ui-ink-4)]">{APP_DETAIL_UI.nextApp[lang]}</div>
              <div className="truncate text-[15px] font-semibold text-[var(--ui-ink-1)]">{nextApp.name[lang]}</div>
            </div>
            <img src={nextApp.icon} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-[9px]" />
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ui-ink-3)]" strokeWidth={1.8} />
          </button>
        </nav>
      </div>
    </div>
  );
}
