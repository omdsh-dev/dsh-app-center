import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PanelLeft,
  Layers,
  Monitor,
  Columns2,
  Database,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Sparkles,
  ScanText,
  Mic,
  MousePointerClick,
  Share2,
} from 'lucide-react';
import type { DisplayMode, Lang } from '../../data/types';
import { EASE_OUT, cn } from '../ui/Primitives';

export interface CreationBlueprintDiagramProps {
  lang: Lang;
  className?: string;
}

type CapId = 'llm' | 'ocr' | 'vad' | 'sqlite' | 'cua' | 'skills';

interface PromptStarter {
  id: string;
  title: { zh: string; en: string };
  prompt: { zh: string; en: string };
  recommendedMode: DisplayMode;
  appSlug: string;
  capabilities: CapId[];
}

const DSH_CAPABILITIES: Array<{
  id: CapId;
  label: { zh: string; en: string };
  api: string;
  icon: typeof Sparkles;
}> = [
  { id: 'llm', label: { zh: 'AI 对话', en: 'AI & LLM' }, api: 'DSHApp.llm', icon: Sparkles },
  { id: 'ocr', label: { zh: 'OCR 识别', en: 'OCR' }, api: 'DSHApp.ocr', icon: ScanText },
  { id: 'vad', label: { zh: '自动语音 VAD', en: 'Auto-VAD' }, api: 'DSHApp.stt', icon: Mic },
  { id: 'sqlite', label: { zh: '本地 SQLite', en: 'Local SQLite' }, api: 'node:sqlite', icon: Database },
  { id: 'cua', label: { zh: '桌面操控 CUA', en: 'Desktop CUA' }, api: 'cua', icon: MousePointerClick },
  { id: 'skills', label: { zh: '跨应用调用', en: 'App Skills' }, api: 'app_center_call', icon: Share2 },
];

const PROMPT_STARTERS: PromptStarter[] = [
  {
    id: 'daily-brief',
    title: { zh: '每日研发简报', en: 'Daily eng brief' },
    prompt: {
      zh: '汇总剪贴板链接、论文摘录和随记待办，每天 9 点生成三段式晨报并本地按日归档。',
      en: 'Collect clipboard links, paper notes, and Vault tasks—draft a 3-part brief at 9 AM archived locally.',
    },
    recommendedMode: 'sidebar',
    appSlug: 'daily-brief',
    capabilities: ['llm', 'sqlite', 'skills'],
  },
  {
    id: 'quick-translator',
    title: { zh: '截屏与语音快译', en: 'OCR & voice translate' },
    prompt: {
      zh: '按 ⌥⇧D 弹出悬浮框，直接识别屏幕公式或语音提问，保留自定义术语表并一键复制。',
      en: 'Summon a floating bar on ⌥⇧D to OCR formulas or speak hands-free, preserving custom glossary terms.',
    },
    recommendedMode: 'floating',
    appSlug: 'quick-translator',
    capabilities: ['llm', 'ocr', 'vad'],
  },
  {
    id: 'release-radar',
    title: { zh: '发版巡检独立版', en: 'Standalone release watch' },
    prompt: {
      zh: '打包成独立 macOS .app 放进 Dock，定时巡检看板与 CI 状态，异常时自动提醒并存档。',
      en: 'Package as a standalone .app in my Dock that checks dashboards & CI on a schedule and logs anomalies.',
    },
    recommendedMode: 'app',
    appSlug: 'release-radar',
    capabilities: ['llm', 'sqlite', 'cua', 'skills'],
  },
];

interface FormFactorOption {
  id: DisplayMode;
  label: { zh: string; en: string };
  desc: { zh: string; en: string };
  icon: typeof PanelLeft;
}

const FORM_FACTORS: FormFactorOption[] = [
  {
    id: 'sidebar',
    label: { zh: '侧栏融合 44px', en: 'Sidebar 44px' },
    desc: {
      zh: '融入 DSH 单行 44px 顶栏，构建完成即刻在侧栏打开。',
      en: 'Merges into DSH’s single 44px topbar—ready immediately after build.',
    },
    icon: PanelLeft,
  },
  {
    id: 'floating',
    label: { zh: '桌面悬浮窗', en: 'Floating' },
    desc: {
      zh: '不占左侧栏，任意全屏空间按全局热键瞬间呼出。',
      en: 'No sidebar slot required—summons over any fullscreen Space via hotkey.',
    },
    icon: Layers,
  },
  {
    id: 'app',
    label: { zh: '独立 .app', en: 'Standalone .app' },
    desc: {
      zh: '签名打包到 ~/Applications，常驻 Dock 且永不重复弹麦克风权限。',
      en: 'Signed in ~/Applications with Dock presence and zero TCC mic prompts.',
    },
    icon: Monitor,
  },
  {
    id: 'both',
    label: { zh: '双形态同步', en: 'Dual sync' },
    desc: {
      zh: 'DSH 侧栏随手看，独立 .app 全屏沉浸，共享同一份本地数据目录。',
      en: 'Quick access inside DSH or standalone focus—backed by one shared local DB.',
    },
    icon: Columns2,
  },
];

export function CreationBlueprintDiagram({ lang, className }: CreationBlueprintDiagramProps) {
  const [starterId, setStarterId] = useState<string>(PROMPT_STARTERS[0].id);
  const [mode, setMode] = useState<DisplayMode>('sidebar');

  const starter = PROMPT_STARTERS.find((s) => s.id === starterId) ?? PROMPT_STARTERS[0];
  const activeMode = FORM_FACTORS.find((f) => f.id === mode) ?? FORM_FACTORS[0];

  const handleSelectStarter = (item: PromptStarter) => {
    setStarterId(item.id);
    setMode(item.recommendedMode);
  };

  return (
    <div
      className={cn(
        'grid w-full min-w-0 max-w-full grid-cols-1 gap-6 overflow-hidden bg-[var(--ui-bg-base)] p-4 sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center',
        className
      )}
    >
      {/* Left Column: Prompt Starters + Dynamic DSH Capability Chips */}
      <div className="flex min-w-0 flex-col gap-5">
        <div className="space-y-3">
          <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ui-ink-3)]">
            {lang === 'zh' ? '01 · 一句话描述想法' : '01 · Describe what you need'}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {PROMPT_STARTERS.map((item) => {
              const active = item.id === starterId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectStarter(item)}
                  className={cn(
                    'inline-flex min-h-[32px] items-center rounded-[8px] px-3 py-1 text-[12.5px] font-medium transition-colors',
                    active
                      ? 'bg-[var(--ui-accent-soft)] text-[var(--ui-accent-text)]'
                      : 'bg-[var(--ui-bg-subtle)] text-[var(--ui-ink-2)] hover:text-[var(--ui-ink-1)]'
                  )}
                >
                  {item.title[lang]}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={starter.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="rounded-[12px] bg-[var(--ui-bg-subtle)] px-4 py-3 text-[13px] leading-[1.6] text-[var(--ui-ink-1)]"
            >
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--ui-ink-3)]">
                <Terminal className="h-3 w-3 text-[var(--ui-accent)]" />
                ~/.dsh/app-center/apps/{starter.appSlug}
              </div>
              {starter.prompt[lang]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamically Highlighted DSH Capabilities */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ui-ink-3)]">
            <span>{lang === 'zh' ? '02 · 自动赋予 DSH 全套能力' : '02 · Powered by DSH capabilities'}</span>
            <span className="font-mono normal-case tabular-nums text-[var(--ui-accent-text)]">
              {starter.capabilities.length}/{DSH_CAPABILITIES.length}{' '}
              {lang === 'zh' ? '已装配' : 'wired'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DSH_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              const active = starter.capabilities.includes(cap.id);
              return (
                <motion.div
                  key={cap.id}
                  animate={{ opacity: active ? 1 : 0.48 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className={cn(
                    'flex min-w-0 items-center gap-2 rounded-[10px] border px-2.5 py-2 transition-colors',
                    active
                      ? 'border-[var(--ui-accent-line)] bg-[var(--ui-accent-soft)]/70 text-[var(--ui-accent-text)]'
                      : 'border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)]/65 text-[var(--ui-ink-3)]'
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="truncate text-[11.5px] font-medium leading-tight">
                      {cap.label[lang]}
                    </div>
                    <div className="truncate font-mono text-[9.5px] opacity-80">{cap.api}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Interactive 4-Form-Factor macOS Desktop Stage */}
      <div className="flex min-w-0 flex-col gap-3.5">
        <div
          role="tablist"
          aria-label={lang === 'zh' ? '桌面展示形态' : 'macOS display modes'}
          className="inline-flex max-w-full flex-wrap items-center gap-1 self-start rounded-[10px] bg-[var(--ui-bg-subtle)] p-1"
        >
          {FORM_FACTORS.map((item) => {
            const Icon = item.icon;
            const active = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={cn(
                  'relative inline-flex min-h-[32px] items-center gap-1.5 rounded-[8px] px-2.5 py-1 text-[12px] font-medium transition-colors',
                  active
                    ? 'text-[var(--ui-ink-1)]'
                    : 'text-[var(--ui-ink-2)] hover:text-[var(--ui-ink-1)]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blueprint-mode-pill"
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-[8px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-xs)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{item.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Sleek macOS Desktop Mini-Stage (Fixed height = 0 CLS) */}
        <div className="macos-wallpaper-stage">
          {/* macOS Menu Bar */}
          <div className="flex h-[26px] items-center justify-between border-b border-[var(--ui-line-1)] bg-[var(--ui-bg-base)]/80 px-3.5 text-[10.5px] text-[var(--ui-ink-3)] backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-[var(--ui-ink-1)]">macOS</span>
              <span>DeepSeek Harness</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono tabular-nums">
              <span className="inline-flex items-center gap-1 text-[var(--ui-success)]">
                <ShieldCheck className="h-3 w-3" />
                0 TCC
              </span>
              <span>09:41</span>
            </div>
          </div>

          {/* Morphing Window Area */}
          <div className="relative flex h-[228px] items-center justify-center p-3.5 sm:h-[244px] sm:p-4">
            {/* DSH Host Window */}
            <motion.div
              layout
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className={cn(
                'flex overflow-hidden rounded-[11px] border bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)]',
                mode === 'sidebar' && 'h-full w-full max-w-[520px] border-[var(--ui-line-1)]',
                mode === 'floating' &&
                  'h-[90%] w-[88%] max-w-[490px] border-[var(--ui-line-1)] opacity-45',
                mode === 'app' && 'hidden',
                mode === 'both' && 'mr-3 h-[88%] w-[54%] max-w-[300px] border-[var(--ui-line-1)]'
              )}
            >
              <div className="flex w-[76px] shrink-0 flex-col gap-1.5 border-r border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] p-2 sm:w-[98px]">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[var(--ui-line-3)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--ui-line-3)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--ui-line-3)]" />
                </div>
                <div className="mt-1 h-2 w-12 rounded-[3px] bg-[var(--ui-line-2)]" />
                <div className="h-2 w-9 rounded-[3px] bg-[var(--ui-line-1)]" />
                {(mode === 'sidebar' || mode === 'both') && (
                  <motion.div
                    layoutId="sidebar-app-slot"
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="mt-1 flex items-center gap-1 rounded-[6px] bg-[var(--ui-accent-soft)] px-1.5 py-1 text-[9.5px] font-medium text-[var(--ui-accent-text)]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ui-accent)]" />
                    <span className="truncate">{starter.title[lang]}</span>
                  </motion.div>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex h-[32px] items-center justify-between border-b border-[var(--ui-line-1)] px-3">
                  <span className="truncate text-[11px] font-medium text-[var(--ui-ink-1)]">
                    {mode === 'floating' ? 'DSH Workspace' : `${starter.title[lang]} · 44px`}
                  </span>
                  <span className="rounded-[4px] bg-[var(--ui-bg-subtle)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--ui-ink-3)]">
                    {mode === 'floating' ? 'idle' : 'merged'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-3/4 rounded-[4px] bg-[var(--ui-bg-muted)]" />
                    <div className="h-2 w-1/2 rounded-[4px] bg-[var(--ui-bg-subtle)]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-12 rounded-[8px] bg-[var(--ui-bg-subtle)]" />
                    <div className="h-12 rounded-[8px] bg-[var(--ui-accent-soft)]/70" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating / Standalone Morph */}
            <AnimatePresence mode="wait">
              {mode === 'floating' && (
                <motion.div
                  key="floating-panel"
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="absolute z-20 w-[264px] max-w-[88%] rounded-[16px] border border-[var(--ui-accent-line)] bg-[var(--ui-bg-base)] p-3.5 shadow-[var(--ui-shadow-popover)]"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-accent)]" />
                      <span className="text-[12px] font-medium text-[var(--ui-ink-1)]">
                        {starter.title[lang]}
                      </span>
                    </div>
                    <kbd className="rounded-[5px] bg-[var(--ui-bg-subtle)] px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--ui-ink-2)]">
                      ⌥⇧D
                    </kbd>
                  </div>
                  <div className="rounded-[9px] bg-[var(--ui-bg-subtle)] px-2.5 py-2 text-[11px] text-[var(--ui-ink-2)]">
                    {lang === 'zh'
                      ? '无框悬浮 · 任意全屏空间秒呼'
                      : 'Frameless panel over any Space'}
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--ui-ink-3)]">
                    <span>hasMainView: false</span>
                    <span className="text-[var(--ui-accent-text)]">Helper.app</span>
                  </div>
                </motion.div>
              )}

              {(mode === 'app' || mode === 'both') && (
                <motion.div
                  key={`standalone-${mode}`}
                  layout
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className={cn(
                    'flex flex-col overflow-hidden rounded-[12px] border border-[var(--ui-accent-line)] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-popover)]',
                    mode === 'app' ? 'h-[92%] w-full max-w-[360px]' : 'h-[88%] w-[42%] max-w-[230px]'
                  )}
                >
                  <div className="flex h-[32px] items-center justify-between border-b border-[var(--ui-line-1)] bg-[var(--ui-bg-subtle)] px-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-close)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-min)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--ui-dot-max)]" />
                      <span className="ml-1 truncate text-[10.5px] font-medium text-[var(--ui-ink-1)]">
                        {starter.title[lang]}.app
                      </span>
                    </div>
                    <span className="hidden rounded-[5px] bg-[var(--ui-success-soft)] px-1.5 py-0.5 text-[9.5px] font-medium text-[var(--ui-success)] sm:inline">
                      0 TCC
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ui-accent-text)]">
                        <CheckCircle2 className="h-3 w-3" />
                        ~/Applications/{starter.appSlug}.app
                      </div>
                      <div className="h-2 w-4/5 rounded-[3px] bg-[var(--ui-bg-muted)]" />
                      <div className="h-2 w-3/5 rounded-[3px] bg-[var(--ui-bg-subtle)]" />
                    </div>
                    <div className="flex items-center justify-between rounded-[8px] bg-[var(--ui-bg-subtle)] px-2.5 py-1.5 text-[10.5px] text-[var(--ui-ink-2)]">
                      <span className="inline-flex items-center gap-1">
                        <Database className="h-3 w-3 text-[var(--ui-accent)]" />
                        data/*.db
                      </span>
                      <span className="font-mono text-[var(--ui-ink-3)]">
                        {mode === 'both' ? 'synced' : 'local'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Schematic Mini Dock */}
          <div className="flex justify-center pb-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ui-bg-base)]/95 px-3 py-1 shadow-[var(--ui-shadow-xs)]">
              <span className="h-4 w-4 rounded-[4px] bg-[var(--ui-bg-muted)]" />
              <span className="h-4 w-4 rounded-[4px] bg-[var(--ui-bg-muted)]" />
              <img src="./icons/app-center.svg" alt="" className="h-4 w-4 rounded-[4px]" />
              {(mode === 'app' || mode === 'both') && (
                <motion.span
                  layoutId="dock-standalone-app"
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[var(--ui-accent-solid)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ui-on-solid)]" />
                </motion.span>
              )}
            </div>
          </div>
        </div>

        {/* Quiet 1-Line Readout */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-[12px] text-[var(--ui-ink-2)]">
          <span>{activeMode.desc[lang]}</span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--ui-ink-3)]">
            displayMode: &quot;{mode}&quot;
          </span>
        </div>
      </div>
    </div>
  );
}
