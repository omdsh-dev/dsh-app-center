import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SCULPTURAL_SLOGANS } from '../data/introContent';
import type { FlagshipAppId, Lang } from '../data/types';
import { Reveal, cn, type LightboxImage } from './ui/Primitives';

interface RibbonItem {
  id: string;
  appId?: FlagshipAppId;
  pastel: 'pastel-ice' | 'pastel-mint' | 'pastel-lavender' | 'pastel-sand' | 'pastel-cyan' | 'pastel-blush' | 'pastel-peach';
  video?: string;
  image: string;
  title: { zh: string; en: string };
  feature: { zh: string; en: string };
  detail: { zh: string; en: string };
}

const RIBBON_ITEMS: RibbonItem[] = [
  {
    id: 'quick-edit',
    appId: 'knowledge-studio',
    pastel: 'pastel-ice',
    video: './media/videos/quick-edit-live.mp4',
    image: './media/crops/03d-quick-edit-live.webp',
    title: { zh: 'Quick Edit 原位修改', en: 'Quick Edit in place' },
    feature: { zh: '拉框圈选即刻改界面 · 30fps 实录', en: 'Drag to select & tweak live · 30fps' },
    detail: {
      zh: '不顺手的位置直接框选，写下一句话立刻调整布局、按钮或导出能力。',
      en: 'Draw right over any region, describe the tweak, and apply without leaving the app.',
    },
  },
  {
    id: 'capabilities',
    pastel: 'pastel-mint',
    image: './media/crops/03-app-detail-capabilities.webp',
    title: { zh: 'Agent 跨应用权限联动', en: 'Cross-app Agent permissions' },
    feature: { zh: '轻量 Skill · 三向开关按需授权', en: 'Lightweight skills · 3-way switches' },
    detail: {
      zh: '每项对外动作独立管理应用互调与 DSH 主会话访问权限，告别工具膨胀。',
      en: 'Gate every exposed action independently across apps, DSH sessions, and plugins.',
    },
  },
  {
    id: 'create',
    pastel: 'pastel-lavender',
    image: './media/crops/10-creation-studio.webp',
    title: { zh: '一句话创建新 APP', en: 'Create with one prompt' },
    feature: { zh: '@ 组合已有能力 · 自带 DSH 底座', en: '@mention live skills · full DSH power' },
    detail: {
      zh: '在中枢输入 @ 点名已装应用，或写下想法自动长出界面、快捷键与 SQLite。',
      en: 'Mention installed capabilities or describe a new idea to ship UI, hotkeys, and SQLite.',
    },
  },
  {
    id: 'knowledge-studio',
    appId: 'knowledge-studio',
    pastel: 'pastel-sand',
    image: './media/crops/04-knowledge-studio.webp',
    title: { zh: '随记 · Obsidian 工作台', en: 'Knowledge Studio' },
    feature: { zh: '保原文 Markdown · 关系图谱 · ⌥Space', en: 'Native Vault · Graph view · ⌥Space' },
    detail: {
      zh: '直接读写你的本地 Obsidian 文件夹，完整保留原文与 attachments/ 附件。',
      en: 'Works directly on your Obsidian folder while preserving original Markdown and files.',
    },
  },
  {
    id: 'paper-reader',
    appId: 'paper-reader',
    pastel: 'pastel-cyan',
    video: './media/videos/apps-live-tour.mp4',
    image: './media/crops/05b-paper-reader-open.webp',
    title: { zh: '论文阅读 · 双栏双语精读', en: 'Paper Reader · Bilingual' },
    feature: { zh: '公式表格齐整 · 实时翻页与图谱实录', en: 'Aligned math & tables · 30fps live tour' },
    detail: {
      zh: '英文原文与中文译文并排对照，复杂公式与图表清晰保留，重度复现直通 DSH。',
      en: 'Side-by-side bilingual reading with preserved math and one-click delegation to DSH.',
    },
  },
  {
    id: 'audio-notes',
    appId: 'audio-notes',
    pastel: 'pastel-blush',
    image: './media/crops/06-audio-notes.webp',
    title: { zh: '听记 · 双轨语音与纪要', en: 'Audio Notes' },
    feature: { zh: '麦克风 + 单应用内录 · 说话人转写', en: 'Mic + per-app audio · speaker labels' },
    detail: {
      zh: '把会议和播客实时转成带时间轴的字幕与要点，自动区分「我」与「对方」。',
      en: 'Turns meetings and podcasts into timestamped speaker transcripts and clean summaries.',
    },
  },
  {
    id: 'flow-pilot',
    appId: 'flow-pilot',
    pastel: 'pastel-peach',
    image: './media/crops/07c-flow-pilot-inspector.webp',
    title: { zh: '智流 · 并行跨应用编排', en: 'Flow Pilot' },
    feature: { zh: '可视化 DAG · 定时巡检与批处理', en: 'Parallel DAG · schedules & batches' },
    detail: {
      zh: '把论文抓取、工作区巡检与随记归档连成并行流程图，点开节点随时查看参数。',
      en: 'Chain paper discovery, workspace checks, and Vault archiving into one parallel canvas.',
    },
  },
];

interface WorkflowRibbonProps {
  lang: Lang;
  onNavigateApp: (id: FlagshipAppId) => void;
  onOpenLightbox: (img: LightboxImage) => void;
}

export function WorkflowRibbon({ lang, onNavigateApp, onOpenLightbox }: WorkflowRibbonProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 460, behavior: 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !trackRef.current) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    trackRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <section id="ribbon" className="overflow-x-clip border-t border-[var(--ui-line-1)] py-20 sm:py-28">
      <div className="site-container">
        <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="m-0 font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.18] tracking-[-0.035em] text-[var(--ui-ink-1)]">
            {SCULPTURAL_SLOGANS.ribbonLine1[lang]}
            <span className="block font-normal text-[var(--ui-ink-3)]">{SCULPTURAL_SLOGANS.ribbonLine2[lang]}</span>
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={lang === 'zh' ? '向左浏览' : 'Scroll left'}
              className="ribbon-arrow-btn"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={lang === 'zh' ? '向右浏览' : 'Scroll right'}
              className="ribbon-arrow-btn"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Edge-to-Edge Draggable Pastel Ribbon */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        className={cn('ribbon-track no-scrollbar', isDragging && 'is-dragging')}
      >
        {RIBBON_ITEMS.map((item) => {
          const lb: LightboxImage = {
            src: item.image,
            alt: `${item.title[lang]} — ${item.feature[lang]}`,
            title: item.title[lang],
            caption: item.detail[lang],
          };
          return (
            <article key={item.id} className="ribbon-card">
              <button
                type="button"
                onClick={() => {
                  if (dragRef.current.moved) return;
                  onOpenLightbox(lb);
                }}
                aria-label={`${item.title[lang]} — ${lang === 'zh' ? '点击查看大图' : 'Inspect'}`}
                className={cn('ribbon-frame block w-full cursor-zoom-in text-left', item.pastel)}
              >
                <div className="ribbon-media">
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.image}
                      aria-label={lb.alt}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img src={item.image} alt={lb.alt} width={1500} height={1088} loading="lazy" draggable={false} />
                  )}
                </div>
              </button>

              {/* DSH Go 3-Tier Editorial Caption + Direct Sub-Page Action */}
              <div className={cn('mt-4 flex flex-col gap-1 px-1', item.pastel)}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ui-ink-1)]">
                    {item.title[lang]}
                  </h3>
                  {item.appId ? (
                    <a
                      href={`#/apps/${item.appId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateApp(item.appId!);
                      }}
                      className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-[var(--ui-accent-text)] transition-opacity hover:opacity-80"
                    >
                      <span>{lang === 'zh' ? '查看应用页' : 'App page'}</span>
                      <ArrowRight className="h-3 w-3" strokeWidth={2} />
                    </a>
                  ) : null}
                </div>
                <div className="ribbon-feature-ink text-[12.5px] font-medium leading-[1.45]">{item.feature[lang]}</div>
                <p className="m-0 mt-0.5 text-[12px] leading-[1.6] text-[var(--ui-ink-2)]">{item.detail[lang]}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
