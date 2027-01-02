import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { APP_DETAILS_MAP, APP_DETAIL_ORDER } from '../data/appDetails';
import { INTRO_UI, QUICK_INSTALL_TABS, SCULPTURAL_SLOGANS } from '../data/introContent';
import { SITE_META } from '../data/siteData';
import type { FlagshipAppId, Lang } from '../data/types';
import { AgentMeshDiagram } from './diagrams/AgentMeshDiagram';
import { CreationBlueprintDiagram } from './diagrams/CreationBlueprintDiagram';
import { CopyButton, EASE_OUT, Kbd, Reveal, SegmentedControl } from './ui/Primitives';

interface EcosystemCenterpieceProps {
  lang: Lang;
  onNavigateApp: (id: FlagshipAppId) => void;
  onCopy: (text: string, label?: string) => void;
}

type StageMode = 'mesh' | 'create';

const FORM_FACTOR_CARDS = [
  {
    id: 'sidebar',
    title: { zh: '侧栏融合视图', en: 'Sidebar integrated' },
    badge: '44px · sidebar',
    desc: {
      zh: '自然嵌入 DeepSeek Harness 左侧栏，统一单行顶栏，装好或建好立即可用。',
      en: 'Lives directly inside the DSH sidebar with a unified 44px topbar, ready right away.',
    },
  },
  {
    id: 'floating',
    title: { zh: '无框桌面悬浮窗', en: 'Frameless floating' },
    badge: { zh: '无框 · floating', en: 'panel · floating' },
    desc: {
      zh: '不占侧栏位置，任意全屏空间按热键秒呼，用完或闲置自动收起。',
      en: 'Summon over any fullscreen Space by hotkey; tucks itself away cleanly when idle.',
    },
  },
  {
    id: 'app',
    title: { zh: '独立 macOS .app', en: 'Standalone .app' },
    badge: '0 TCC · .app',
    desc: {
      zh: '签名打包到 ~/Applications，常驻 Dock；权限统一走常驻 Helper，永不重复弹窗。',
      en: 'Signed bundle in ~/Applications with zero repeated microphone or capture prompts.',
    },
  },
  {
    id: 'both',
    title: { zh: '侧栏 + 独立双形态', en: 'Dual-mode synced' },
    badge: { zh: '双形态 · both', en: 'dual · both' },
    desc: {
      zh: '侧栏随手打开与独立窗全屏沉浸兼得，底层始终读写同一份本地数据。',
      en: 'Switch freely between sidebar convenience and standalone focus over one local store.',
    },
  },
] as const;

const UNBOXED_COLUMNS = [
  {
    title: { zh: 'Quick Edit 与平滑升级', en: 'Quick Edit & safe upgrades' },
    body: {
      zh: '随时在界面上圈选微调或对话深改。双层 Git upstream 与 3-Way AI 合并保住每一次个人定制，升级官方新版本不冲突。',
      en: 'Tweak layouts visually or via chat. Two-layer Git upstream branches and 3-way AI merge preserve your customizations on every update.',
    },
  },
  {
    title: { zh: '动态 Skill 与三向权限', en: 'Dynamic skills & 3-way gates' },
    body: {
      zh: '每个应用按需暴露轻量 dsh-app-* Skill，经单一 app_center_call 工具调度；允许其他应用、允许 DSH 与委派主会话各自独立开关。',
      en: 'Apps publish lightweight dsh-app-* skills invoked through one universal tool, governed by three independent permission toggles.',
    },
  },
  {
    title: { zh: '天生接入 DSH 全套能力', en: 'Built on full DSH capabilities' },
    body: {
      zh: '你造出的每个应用直接拥有 AI 对话、DeepSeek OCR、联网搜索、自适应免手动语音 VAD、桌面操控 CUA 与定时任务。',
      en: 'Every app you build natively accesses AI chat, DeepSeek OCR, web search, adaptive Auto-VAD voice, macOS CUA, and schedules.',
    },
  },
  {
    title: { zh: '零 TCC Helper 与本地数据', en: 'Zero-TCC Helper & local data' },
    body: {
      zh: '麦克风、自适应 VAD、截屏与全局热键收敛于单一常驻 Helper；笔记、录音与 SQLite FTS5 索引全部留在你的 Mac 本地硬盘。',
      en: 'Mic, adaptive VAD, capture, and shortcuts route through one resident Helper while notes and SQLite FTS5 indexes stay on your Mac.',
    },
  },
] as const;

export function EcosystemCenterpiece({ lang, onNavigateApp, onCopy }: EcosystemCenterpieceProps) {
  const [stageMode, setStageMode] = useState<StageMode>('mesh');
  const [installTab, setInstallTab] = useState(QUICK_INSTALL_TABS[0].id);

  const activeInstall = QUICK_INSTALL_TABS.find((t) => t.id === installTab) ?? QUICK_INSTALL_TABS[0];

  return (
    <>
      {/* Band 3 — Wide 2:1 Centerpiece Stage + Rhythmic Density Drop */}
      <section id="centerpiece" className="border-t border-[var(--ui-line-1)] py-20 sm:py-28">
        <div className="site-container">
          <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="m-0 font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.18] tracking-[-0.035em] text-[var(--ui-ink-1)]">
              {SCULPTURAL_SLOGANS.centerpieceLine1[lang]}
              <span className="block font-normal text-[var(--ui-ink-3)]">
                {SCULPTURAL_SLOGANS.centerpieceLine2[lang]}
              </span>
            </h2>

            <span className="font-mono text-[12px] text-[var(--ui-ink-4)]">
              {SCULPTURAL_SLOGANS.centerpieceMono[lang]}
            </span>
          </Reveal>

          {/* Calm Mode Toggle + Full-Width Asymmetric Centerpiece Frame */}
          <Reveal delay={0.04}>
            <div className="mb-5 flex justify-start">
              <SegmentedControl<StageMode>
                layoutId="centerpiece-stage-toggle"
                ariaLabel={lang === 'zh' ? '切换交互架构视图' : 'Switch interactive schematic'}
                value={stageMode}
                onChange={setStageMode}
                options={[
                  { value: 'mesh', label: lang === 'zh' ? 'Agent 跨应用权限网' : 'Cross-app Agent mesh' },
                  { value: 'create', label: lang === 'zh' ? '直接造应用与四形态' : 'Create & 4 form factors' },
                ]}
              />
            </div>

            <div className="centerpiece-frame">
              <div className="centerpiece-inner">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={stageMode}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    {stageMode === 'mesh' ? (
                      <AgentMeshDiagram lang={lang} />
                    ) : (
                      <CreationBlueprintDiagram lang={lang} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 1-Line Split Editorial Caption */}
            <div className="mt-5 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-baseline">
              <strong className="text-[15px] font-semibold text-[var(--ui-ink-1)]">
                {stageMode === 'mesh'
                  ? lang === 'zh'
                    ? '点一点中间的三向权限开关，实时查看调用链路放行或拦截。'
                    : 'Toggle any permission switch in the center hub to inspect live allow vs. block routing.'
                  : lang === 'zh'
                    ? '点选提示词与四种展示形态，查看新应用自动获得的 DSH 能力与桌面窗口形态。'
                    : 'Pick a prompt and form factor to inspect wired DSH capabilities and macOS window geometry.'}
              </strong>
              <span className="text-[13px] text-[var(--ui-ink-3)]">
                {stageMode === 'mesh'
                  ? 'dsh-app-* · app_center_call · delegate_to_dsh'
                  : 'sidebar · floating · standalone .app · both'}
              </span>
            </div>
          </Reveal>

          {/* 4 Soft Borderless Form-Factor Cards */}
          <Reveal delay={0.06} className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FORM_FACTOR_CARDS.map((card) => {
              const badge = typeof card.badge === 'string' ? card.badge : card.badge[lang];
              return (
                <div key={card.id} className="soft-card flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="m-0 text-[16.5px] font-semibold tracking-[-0.02em] text-[var(--ui-ink-1)]">
                      {card.title[lang]}
                    </h3>
                    <span className="rounded-md bg-[var(--ui-accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ui-accent-text)]">
                      {badge}
                    </span>
                  </div>
                  <p className="editorial-prose m-0 text-[13.5px]">{card.desc[lang]}</p>
                </div>
              );
            })}
          </Reveal>

          {/* Thin 1px Hairline Divider -> 4 Completely Unboxed Editorial Columns */}
          <div className="my-16 border-t border-[var(--ui-line-1)]" />

          <Reveal delay={0.08} className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {UNBOXED_COLUMNS.map((col) => (
              <div key={col.title.en} className="flex flex-col gap-2">
                <h3 className="m-0 text-[15.5px] font-semibold tracking-[-0.018em] text-[var(--ui-ink-1)]">
                  {col.title[lang]}
                </h3>
                <p className="editorial-prose m-0 text-[13.5px]">{col.body[lang]}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Dedicated 7 Flagship Apps Directory -> Clickable Sub-Pages */}
      <section id="apps" className="scroll-mt-16 border-t border-[var(--ui-line-1)] py-20 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11.5px] tracking-[0.06em] text-[var(--ui-ink-4)]">
                {SCULPTURAL_SLOGANS.directoryEyebrow[lang]}
              </span>
              <h2 className="m-0 mt-2 font-display text-[clamp(26px,3.2vw,38px)] font-semibold tracking-[-0.034em] text-[var(--ui-ink-1)]">
                {SCULPTURAL_SLOGANS.directoryTitle[lang]}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.04} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APP_DETAIL_ORDER.map((id) => {
              const app = APP_DETAILS_MAP[id];
              return (
                <a
                  key={id}
                  href={`#/apps/${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateApp(id);
                  }}
                  className="soft-card group flex flex-col justify-between gap-4 text-left"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={app.icon}
                          alt=""
                          width={38}
                          height={38}
                          className="h-[38px] w-[38px] shrink-0 rounded-[10px] shadow-[var(--ui-shadow-xs)]"
                        />
                        <div className="min-w-0">
                          <h3 className="m-0 truncate text-[16px] font-semibold tracking-[-0.018em] text-[var(--ui-ink-1)]">
                            {app.name[lang]}
                          </h3>
                          <span className="font-mono text-[11px] text-[var(--ui-ink-4)] tabular-nums">
                            v{app.version} · {app.displayMode}
                          </span>
                        </div>
                      </div>
                      {app.hotkey ? <Kbd>{app.hotkey}</Kbd> : null}
                    </div>

                    <p className="editorial-prose m-0 line-clamp-2 text-[13.5px]">{app.tagline[lang]}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--ui-line-1)] pt-3 text-[12.5px]">
                    <span className="font-mono text-[11px] text-[var(--ui-ink-4)] tabular-nums">
                      {app.exposedActions.length} {lang === 'zh' ? '项对外能力' : 'actions'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--ui-accent-text)] transition-transform duration-150 group-hover:translate-x-0.5">
                      <span>{SCULPTURAL_SLOGANS.directoryAction[lang]}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                    </span>
                  </div>
                </a>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Band 4 — Quiet Quick Start & Calm Centered Footer */}
      <section id="install" className="scroll-mt-16 border-t border-[var(--ui-line-1)] py-20 sm:py-24">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          <Reveal className="mb-8 text-center">
            <h2 className="m-0 font-display text-[clamp(26px,3.2vw,38px)] font-semibold tracking-[-0.035em] text-[var(--ui-ink-1)]">
              {INTRO_UI.installTitle[lang]}
            </h2>
            <p className="editorial-prose m-0 mt-2.5 text-[15px]">{INTRO_UI.installSubtitle[lang]}</p>
          </Reveal>

          <Reveal delay={0.04}>
            <div className="mb-5 flex justify-center">
              <SegmentedControl
                layoutId="install-bar-pill"
                ariaLabel="Install methods"
                value={installTab}
                onChange={setInstallTab}
                options={QUICK_INSTALL_TABS.map((t) => ({
                  value: t.id,
                  label: t.label[lang],
                }))}
              />
            </div>

            <div className="rounded-[22px] bg-[var(--ui-bg-muted)] p-6 sm:p-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeInstall.id}-${lang}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                >
                  <p className="m-0 mb-4 text-[14.5px] text-[var(--ui-ink-1)]">{activeInstall.desc[lang]}</p>
                  <div className="flex items-start justify-between gap-3 rounded-[12px] bg-[var(--ui-bg-base)] px-4 py-3.5">
                    <pre className="m-0 min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] leading-[1.65] text-[var(--ui-ink-1)]">
                      <code>{activeInstall.command}</code>
                    </pre>
                    <CopyButton
                      text={activeInstall.copyValue}
                      label={INTRO_UI.copy[lang]}
                      copiedLabel={INTRO_UI.copied[lang]}
                      onCopy={() => onCopy(activeInstall.copyValue, activeInstall.label[lang])}
                    />
                  </div>
                  <p className="m-0 mt-3 font-mono text-[11.5px] text-[var(--ui-ink-4)]">{activeInstall.hint[lang]}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Calm Centered Footer + Soft Project Spotlight + 7 App Page Chips */}
      <footer className="border-t border-[var(--ui-line-1)] pb-28 pt-16">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-6 px-5 text-center sm:px-8">
          <div className="flex flex-col items-center gap-3">
            <img
              src="./icons/app-center.svg"
              alt="APP Center"
              width={44}
              height={44}
              className="h-11 w-11 rounded-[12px] shadow-[var(--ui-shadow-xs)]"
            />
            <p className="m-0 text-[13.5px] text-[var(--ui-ink-2)]">{INTRO_UI.footerNote[lang]}</p>
          </div>

          <div className="soft-card flex w-full flex-col items-center gap-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { label: 'GitHub', href: SITE_META.repoUrl },
                { label: 'npm', href: SITE_META.npmUrl },
                { label: 'dsh-app-center-ui', href: SITE_META.uiKitNpmUrl },
                { label: lang === 'zh' ? '文档' : 'Docs', href: SITE_META.docsUrl },
                { label: lang === 'zh' ? '版本记录' : 'Releases', href: SITE_META.releasesUrl },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-full bg-[var(--ui-bg-base)] px-3.5 text-[12.5px] font-medium text-[var(--ui-ink-2)] transition-colors hover:text-[var(--ui-ink-1)]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="w-full border-t border-[var(--ui-line-1)] pt-4">
              <div className="mb-2.5 font-mono text-[11px] text-[var(--ui-ink-4)]">
                {lang === 'zh' ? '进入 7 款旗舰应用专属介绍页' : 'Open any of the 7 flagship app pages'}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {APP_DETAIL_ORDER.map((id) => {
                  const app = APP_DETAILS_MAP[id];
                  return (
                    <a
                      key={id}
                      href={`#/apps/${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateApp(id);
                      }}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--ui-bg-base)] pl-2 pr-3 text-[12px] text-[var(--ui-ink-2)] transition-colors hover:text-[var(--ui-ink-1)]"
                    >
                      <img src={app.icon} alt="" width={16} height={16} className="h-4 w-4 rounded-[4px]" />
                      <span className="font-medium text-[var(--ui-ink-1)]">{app.name[lang]}</span>
                      <span className="font-mono text-[10.5px] text-[var(--ui-ink-4)] tabular-nums">v{app.version}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
