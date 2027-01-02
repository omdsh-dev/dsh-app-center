import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Terminal,
  Sparkles,
  CheckCircle2,
  Ban,
  ArrowRight,
} from 'lucide-react';
import type { Lang } from '../../data/types';
import { EASE_OUT, cn } from '../ui/Primitives';

export interface AgentMeshDiagramProps {
  lang: Lang;
  className?: string;
}

type ScenarioId = 'paper-to-vault' | 'hub-multi-call' | 'dsh-skill-call';
type CallerId = 'paper-agent' | 'hub-agent' | 'dsh-main';
type TargetId = 'vault-skill' | 'audio-skill' | 'paper-skill';

interface PermissionsState {
  allowOtherApps: boolean;
  allowDsh: boolean;
  allowDshDelegation: boolean;
}

interface ScenarioConfig {
  id: ScenarioId;
  label: { zh: string; en: string };
  summary: { zh: string; en: string };
  caller: CallerId;
  targets: TargetId[];
  delegatesToDsh?: boolean;
  gateKey: keyof PermissionsState;
  toolCall: string;
  latencyMs: number;
}

const SCENARIOS: ScenarioConfig[] = [
  {
    id: 'paper-to-vault',
    label: { zh: '论文阅读 Agent → 随记', en: 'Paper Reader → Vault' },
    summary: {
      zh: '论文阅读内的 AI 助手提炼公式结论后，通过 app_center_call 静默写入随记 Vault。',
      en: 'Paper Reader’s in-app agent distills formula notes and writes them silently into Vault via app_center_call.',
    },
    caller: 'paper-agent',
    targets: ['vault-skill'],
    gateKey: 'allowOtherApps',
    toolCall: 'app_center_call({ appId: "knowledge-studio", action: "saveNote" })',
    latencyMs: 18,
  },
  {
    id: 'hub-multi-call',
    label: { zh: '中枢 Agent 跨 3 应用汇总', en: 'Hub Agent across 3 apps' },
    summary: {
      zh: '中枢同时检索听记与论文阅读，将结论归档至随记，并按需把深度复现委派给可见 DSH 主会话。',
      en: 'Hub Agent queries Audio Notes and Paper Reader, archives to Vault, and delegates deep work to a visible DSH session.',
    },
    caller: 'hub-agent',
    targets: ['vault-skill', 'audio-skill', 'paper-skill'],
    delegatesToDsh: true,
    gateKey: 'allowOtherApps',
    toolCall: 'app_center_call("searchTranscripts" + "searchPapers" → "saveNote")',
    latencyMs: 42,
  },
  {
    id: 'dsh-skill-call',
    label: { zh: 'DSH 主会话调用随记', en: 'DSH Main → Vault' },
    summary: {
      zh: 'DSH 主会话按需加载轻量 Skill dsh-app-knowledge-studio，仅在用户授权开启时放行。',
      en: 'DSH Main Session loads dsh-app-knowledge-studio on demand—allowed only when DSH access is turned on.',
    },
    caller: 'dsh-main',
    targets: ['vault-skill'],
    gateKey: 'allowDsh',
    toolCall: 'app_center_call({ appId: "knowledge-studio", action: "searchNotes" })',
    latencyMs: 14,
  },
];

interface NodeMeta {
  id: CallerId | TargetId;
  title: { zh: string; en: string };
  sub: { zh: string; en: string };
  iconSrc?: string;
}

const CALLER_NODES: Array<NodeMeta & { id: CallerId }> = [
  {
    id: 'paper-agent',
    title: { zh: '论文阅读 Agent', en: 'Paper Reader' },
    sub: { zh: '应用内语义助手', en: 'In-app agent' },
    iconSrc: './icons/paper-reader.svg',
  },
  {
    id: 'hub-agent',
    title: { zh: 'APP 中心中枢', en: 'APP Center Hub' },
    sub: { zh: '@ 跨应用编排调度', en: 'Hub orchestrator' },
    iconSrc: './icons/app-center.svg',
  },
  {
    id: 'dsh-main',
    title: { zh: 'DSH 主会话', en: 'DSH Main' },
    sub: { zh: '全局工作区主 Agent', en: 'Main workspace' },
  },
];

const TARGET_NODES: Array<NodeMeta & { id: TargetId }> = [
  {
    id: 'vault-skill',
    title: { zh: '随记 · saveNote', en: 'Vault · saveNote' },
    sub: { zh: 'dsh-app-knowledge-studio', en: 'dsh-app-knowledge-studio' },
    iconSrc: './icons/knowledge-studio.svg',
  },
  {
    id: 'audio-skill',
    title: { zh: '听记 · search', en: 'Audio · search' },
    sub: { zh: 'dsh-app-audio-notes', en: 'dsh-app-audio-notes' },
    iconSrc: './icons/audio-notes.svg',
  },
  {
    id: 'paper-skill',
    title: { zh: '论文 · search', en: 'Papers · search' },
    sub: { zh: 'dsh-app-paper-reader', en: 'dsh-app-paper-reader' },
    iconSrc: './icons/paper-reader.svg',
  },
];

interface Point {
  x: number;
  y: number;
}

interface MeasuredPorts {
  width: number;
  height: number;
  callers: Partial<Record<CallerId, Point>>;
  targets: Partial<Record<TargetId, Point>>;
  hubIn?: Point;
  hubOut?: Point;
  hubDelegate?: Point;
}

function cubicS(a: Point, b: Point): string {
  const dx = Math.abs(b.x - a.x) * 0.54;
  const cx1 = a.x < b.x ? a.x + dx : a.x - dx;
  const cx2 = a.x < b.x ? b.x - dx : b.x + dx;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${cx1.toFixed(1)} ${a.y.toFixed(1)}, ${cx2.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

export function AgentMeshDiagram({ lang, className }: AgentMeshDiagramProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('paper-to-vault');
  const [perms, setPerms] = useState<PermissionsState>({
    allowOtherApps: true,
    allowDsh: true,
    allowDshDelegation: true,
  });

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const callerPortRefs = useRef<Partial<Record<CallerId, HTMLSpanElement | null>>>({});
  const targetPortRefs = useRef<Partial<Record<TargetId, HTMLSpanElement | null>>>({});
  const hubInRef = useRef<HTMLSpanElement | null>(null);
  const hubOutRef = useRef<HTMLSpanElement | null>(null);
  const hubDelegateRef = useRef<HTMLSpanElement | null>(null);

  const [measured, setMeasured] = useState<MeasuredPorts>({
    width: 0,
    height: 0,
    callers: {},
    targets: {},
  });

  const measurePorts = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;
    const base = container.getBoundingClientRect();
    if (base.width < 10 || base.height < 10) return;

    const centerOf = (el: HTMLElement | null | undefined): Point | undefined => {
      if (!el) return undefined;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return undefined;
      return {
        x: r.left - base.left + r.width / 2,
        y: r.top - base.top + r.height / 2,
      };
    };

    const callers: Partial<Record<CallerId, Point>> = {};
    for (const c of CALLER_NODES) {
      const pt = centerOf(callerPortRefs.current[c.id]);
      if (pt) callers[c.id] = pt;
    }

    const targets: Partial<Record<TargetId, Point>> = {};
    for (const t of TARGET_NODES) {
      const pt = centerOf(targetPortRefs.current[t.id]);
      if (pt) targets[t.id] = pt;
    }

    setMeasured({
      width: base.width,
      height: base.height,
      callers,
      targets,
      hubIn: centerOf(hubInRef.current),
      hubOut: centerOf(hubOutRef.current),
      hubDelegate: centerOf(hubDelegateRef.current),
    });
  }, []);

  useLayoutEffect(() => {
    measurePorts();
    const container = canvasRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => measurePorts());
    ro.observe(container);
    window.addEventListener('resize', measurePorts);

    let active = true;
    const raf = window.requestAnimationFrame(() => {
      if (active) measurePorts();
    });
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (active) measurePorts();
      });
    }

    return () => {
      active = false;
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measurePorts);
    };
  }, [measurePorts, lang, scenarioId]);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const isPrimaryAllowed = perms[scenario.gateKey];
  const isDelegationActive = Boolean(scenario.delegatesToDsh);
  const isDelegationAllowed = isDelegationActive && perms.allowDshDelegation;

  const togglePerm = (key: keyof PermissionsState) => {
    setPerms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const permissionItems: Array<{
    key: keyof PermissionsState;
    label: { zh: string; en: string };
    tag: string;
    relevant: boolean;
  }> = [
    {
      key: 'allowOtherApps',
      label: { zh: '允许其他应用调用', en: 'Allow other apps' },
      tag: 'allowOtherApps',
      relevant: scenario.gateKey === 'allowOtherApps',
    },
    {
      key: 'allowDsh',
      label: { zh: '允许 DSH 主会话', en: 'Allow DSH main' },
      tag: 'allowDsh',
      relevant: scenario.gateKey === 'allowDsh',
    },
    {
      key: 'allowDshDelegation',
      label: { zh: '允许委派 DSH', en: 'Allow delegate' },
      tag: 'delegate_to_dsh',
      relevant: isDelegationActive,
    },
  ];

  const activeCallerNode = CALLER_NODES.find((c) => c.id === scenario.caller)!;

  return (
    <div
      className={cn(
        'flex w-full min-w-0 max-w-full flex-col gap-5 overflow-hidden bg-[var(--ui-bg-base)] p-4 sm:p-7',
        className
      )}
    >
      {/* Top Scenario Bar */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={lang === 'zh' ? '跨应用联动场景' : 'Cross-app calling scenarios'}
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-[10px] bg-[var(--ui-bg-subtle)] p-1"
          >
            {SCENARIOS.map((item) => {
              const active = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenarioId(item.id)}
                  className={cn(
                    'relative inline-flex min-h-[32px] items-center rounded-[8px] px-3 py-1 text-[12.5px] font-medium transition-colors',
                    active
                      ? 'text-[var(--ui-ink-1)]'
                      : 'text-[var(--ui-ink-2)] hover:text-[var(--ui-ink-1)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="agent-mesh-scenario"
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-[8px] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-xs)]"
                    />
                  )}
                  <span className="relative z-10">{item.label[lang]}</span>
                </button>
              );
            })}
          </div>

          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-[7px] px-2.5 py-1 text-[11.5px] font-medium tabular-nums',
              isPrimaryAllowed
                ? 'bg-[var(--ui-success-soft)] text-[var(--ui-success)]'
                : 'bg-[var(--ui-danger-soft)] text-[var(--ui-danger)]'
            )}
          >
            {isPrimaryAllowed ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                200 OK
              </>
            ) : (
              <>
                <Ban className="h-3.5 w-3.5" />
                403 Blocked
              </>
            )}
          </span>
        </div>

        <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--ui-ink-2)]">
          {scenario.summary[lang]}
        </p>
      </div>

      {/* Precision 3-Column Horizontal Hub (md+) / Stacked Mobile (< md) */}
      <div
        ref={canvasRef}
        className="relative min-w-0 rounded-[18px] border border-[var(--ui-line-1)] bg-[var(--ui-bg-canvas)]/70 p-4 sm:p-6"
      >
        {/* Measured Pixel-Exact SVG Bezier Overlay (Desktop md+) */}
        {measured.width > 0 && measured.height > 0 && (
          <svg
            width={measured.width}
            height={measured.height}
            viewBox={`0 0 ${measured.width} ${measured.height}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden md:block"
          >
            {/* Left Rails: Callers -> Hub Input Port */}
            {measured.hubIn &&
              CALLER_NODES.map((node) => {
                const start = measured.callers[node.id];
                if (!start) return null;
                const isActive = node.id === scenario.caller;
                const d = cubicS(start, measured.hubIn!);

                return (
                  <g key={`in-${node.id}`}>
                    <path
                      d={d}
                      className={isActive && !isPrimaryAllowed ? 'mesh-rail-blocked' : 'mesh-rail'}
                      style={{
                        opacity: isActive ? 1 : 0.45,
                      }}
                    />
                    {isActive && isPrimaryAllowed && (
                      <path d={d} className="mesh-beam" />
                    )}
                  </g>
                );
              })}

            {/* Optional Delegation Rail: Hub Delegate Port -> DSH Main Session */}
            {isDelegationActive && measured.hubDelegate && measured.callers['dsh-main'] && (
              <g>
                {(() => {
                  const d = cubicS(measured.hubDelegate!, measured.callers['dsh-main']!);
                  return (
                    <>
                      <path
                        d={d}
                        className={isDelegationAllowed ? 'mesh-rail' : 'mesh-rail-blocked'}
                      />
                      {isDelegationAllowed && (
                        <path d={d} className="mesh-beam-slow" />
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Right Rails: Hub Output Port -> Target Exposed Skills */}
            {measured.hubOut &&
              TARGET_NODES.map((node) => {
                const end = measured.targets[node.id];
                if (!end) return null;
                const isTargeted = scenario.targets.includes(node.id);
                const d = cubicS(measured.hubOut!, end);

                return (
                  <g key={`out-${node.id}`}>
                    <path
                      d={d}
                      className={isTargeted && !isPrimaryAllowed ? 'mesh-rail-blocked' : 'mesh-rail'}
                      style={{
                        opacity: isTargeted ? 1 : 0.45,
                      }}
                    />
                    {isTargeted && isPrimaryAllowed && (
                      <path d={d} className="mesh-beam" />
                    )}
                  </g>
                );
              })}
          </svg>
        )}

        {/* 3-Column Architectural Grid */}
        <div className="relative z-10 grid min-w-0 grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.24fr)_minmax(0,0.88fr)] md:gap-11 lg:gap-14">
          {/* Column 1: Caller Agents */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="px-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ui-ink-3)]">
              {lang === 'zh' ? '调用方 Agent' : 'Caller Agents'}
            </div>

            {CALLER_NODES.map((node) => {
              const isActive = node.id === scenario.caller;
              const isDelegatedReceiver = isDelegationActive && node.id === 'dsh-main';
              const portActive =
                (isActive && isPrimaryAllowed) || (isDelegatedReceiver && isDelegationAllowed);
              const portBlocked = isActive && !isPrimaryAllowed;

              return (
                <div key={node.id} className="relative min-w-0">
                  <motion.button
                    type="button"
                    onClick={() => {
                      if (node.id === 'paper-agent') setScenarioId('paper-to-vault');
                      if (node.id === 'hub-agent') setScenarioId('hub-multi-call');
                      if (node.id === 'dsh-main') setScenarioId('dsh-skill-call');
                    }}
                    animate={{ opacity: isActive || isDelegatedReceiver ? 1 : 0.58 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className={cn(
                      'flex w-full min-w-0 items-center gap-2.5 rounded-[14px] border px-3 py-2.5 text-left transition-colors',
                      isActive
                        ? isPrimaryAllowed
                          ? 'border-[var(--ui-accent-line)] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)]'
                          : 'border-[var(--ui-danger-line)] bg-[var(--ui-bg-base)]'
                        : isDelegatedReceiver
                          ? isDelegationAllowed
                            ? 'border-[var(--ui-success-line)] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-xs)]'
                            : 'border-[var(--ui-line-2)] bg-[var(--ui-bg-base)]'
                          : 'border-[var(--ui-line-1)] bg-[var(--ui-bg-base)]/80 hover:border-[var(--ui-line-2)]'
                    )}
                  >
                    {node.iconSrc ? (
                      <img
                        src={node.iconSrc}
                        alt=""
                        className="h-7 w-7 shrink-0 rounded-[8px] bg-[var(--ui-bg-subtle)] p-1"
                      />
                    ) : (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[var(--ui-bg-subtle)] text-[var(--ui-ink-2)]">
                        <Terminal className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-medium text-[var(--ui-ink-1)]">
                        {node.title[lang]}
                      </div>
                      <div className="truncate text-[11px] text-[var(--ui-ink-3)]">
                        {isDelegatedReceiver
                          ? isDelegationAllowed
                            ? 'delegate_to_dsh · visible'
                            : 'delegate_to_dsh · paused'
                          : node.sub[lang]}
                      </div>
                    </div>
                  </motion.button>

                  {/* Explicit Right Port Anchor */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-[5px] z-20 hidden -translate-y-1/2 md:flex"
                  >
                    <span
                      ref={(el) => {
                        callerPortRefs.current[node.id] = el;
                      }}
                      className={cn(
                        'mesh-port',
                        portActive
                          ? isDelegatedReceiver
                            ? 'is-success'
                            : 'is-active'
                          : portBlocked
                            ? 'is-blocked'
                            : ''
                      )}
                    />
                  </span>
                </div>
              );
            })}
          </div>

          {/* Column 2: Center Sculptural DSH Permission Core */}
          <div className="relative min-w-0">
            {/* Left Hub Collector Port */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -left-[5px] z-20 hidden -translate-y-1/2 md:flex"
            >
              <span
                ref={hubInRef}
                className={cn('mesh-port', isPrimaryAllowed ? 'is-active' : 'is-blocked')}
              />
            </span>

            {/* Left-Bottom Optional Delegation Port */}
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute bottom-[22%] -left-[5px] z-20 hidden transition-opacity md:flex',
                isDelegationActive ? 'opacity-100' : 'opacity-0'
              )}
            >
              <span
                ref={hubDelegateRef}
                className={cn('mesh-port', isDelegationAllowed ? 'is-success' : 'is-blocked')}
              />
            </span>

            {/* Right Hub Distributor Port */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -right-[5px] z-20 hidden -translate-y-1/2 md:flex"
            >
              <span
                ref={hubOutRef}
                className={cn('mesh-port', isPrimaryAllowed ? 'is-active' : 'is-blocked')}
              />
            </span>

            <div
              className={cn(
                'min-w-0 rounded-[18px] border bg-[var(--ui-bg-base)] p-4 shadow-[var(--ui-shadow-card)] transition-colors',
                isPrimaryAllowed
                  ? 'border-[var(--ui-line-2)]'
                  : 'border-[var(--ui-danger-line)]'
              )}
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px]',
                      isPrimaryAllowed
                        ? 'bg-[var(--ui-accent-soft)] text-[var(--ui-accent-text)]'
                        : 'bg-[var(--ui-danger-soft)] text-[var(--ui-danger)]'
                    )}
                  >
                    {isPrimaryAllowed ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : (
                      <ShieldAlert className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-semibold text-[var(--ui-ink-1)]">
                      {lang === 'zh' ? 'DSH 权限与能力中枢' : 'DSH Permission Core'}
                    </div>
                    <div className="truncate font-mono text-[10px] text-[var(--ui-ink-3)]">
                      app_center_call · dsh-app-*
                    </div>
                  </div>
                </div>
                {!isPrimaryAllowed && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ui-danger-soft)] text-[var(--ui-danger)]">
                    <Lock className="h-3 w-3" />
                  </span>
                )}
              </div>

              {/* 3 macOS-Style Live Permission Switches */}
              <div className="space-y-2">
                {permissionItems.map((item) => {
                  const checked = perms[item.key];
                  return (
                    <div
                      key={item.key}
                      className={cn(
                        'flex min-w-0 items-center justify-between gap-3 rounded-[11px] px-3 py-2.5 transition-colors',
                        item.relevant
                          ? 'bg-[var(--ui-bg-subtle)]'
                          : 'bg-[var(--ui-bg-subtle)]/55 opacity-75'
                      )}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-medium text-[var(--ui-ink-1)]">
                          {item.label[lang]}
                        </div>
                        <div className="truncate font-mono text-[10px] text-[var(--ui-ink-3)]">
                          {item.tag}
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={item.label[lang]}
                        onClick={() => togglePerm(item.key)}
                        className={cn(
                          'relative inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-150',
                          checked ? 'bg-[var(--ui-accent-solid)]' : 'bg-[var(--ui-line-3)]'
                        )}
                      >
                        <motion.span
                          layout
                          transition={{ duration: 0.16, ease: EASE_OUT }}
                          className={cn(
                            'block h-[16px] w-[16px] rounded-full bg-[var(--ui-on-solid)] shadow-[var(--ui-shadow-xs)]',
                            checked ? 'ml-auto' : 'mr-auto'
                          )}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 3: Target Exposed Skills */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="px-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ui-ink-3)]">
              {lang === 'zh' ? '被调用的 APP 技能' : 'Exposed App Skills'}
            </div>

            {TARGET_NODES.map((node) => {
              const isTargeted = scenario.targets.includes(node.id);
              const portActive = isTargeted && isPrimaryAllowed;
              const portBlocked = isTargeted && !isPrimaryAllowed;

              return (
                <div key={node.id} className="relative min-w-0">
                  {/* Explicit Left Port Anchor */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -left-[5px] z-20 hidden -translate-y-1/2 md:flex"
                  >
                    <span
                      ref={(el) => {
                        targetPortRefs.current[node.id] = el;
                      }}
                      className={cn(
                        'mesh-port',
                        portActive ? 'is-active' : portBlocked ? 'is-blocked' : ''
                      )}
                    />
                  </span>

                  <motion.div
                    animate={{ opacity: isTargeted ? 1 : 0.54 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className={cn(
                      'flex min-w-0 items-center gap-2.5 rounded-[14px] border px-3 py-2.5 transition-colors',
                      isTargeted
                        ? isPrimaryAllowed
                          ? 'border-[var(--ui-accent-line)] bg-[var(--ui-bg-base)] shadow-[var(--ui-shadow-card)]'
                          : 'border-[var(--ui-danger-line)] bg-[var(--ui-bg-base)]'
                        : 'border-[var(--ui-line-1)] bg-[var(--ui-bg-base)]/80'
                    )}
                  >
                    {node.iconSrc && (
                      <img
                        src={node.iconSrc}
                        alt=""
                        className="h-7 w-7 shrink-0 rounded-[8px] bg-[var(--ui-bg-subtle)] p-1"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate text-[12.5px] font-medium text-[var(--ui-ink-1)]">
                          {node.title[lang]}
                        </span>
                        <span
                          className={cn(
                            'shrink-0 rounded-[5px] px-1.5 py-0.5 font-mono text-[9.5px] tabular-nums',
                            isTargeted
                              ? isPrimaryAllowed
                                ? 'bg-[var(--ui-success-soft)] text-[var(--ui-success)]'
                                : 'bg-[var(--ui-danger-soft)] text-[var(--ui-danger)]'
                              : 'bg-[var(--ui-bg-subtle)] text-[var(--ui-ink-3)]'
                          )}
                        >
                          {isTargeted ? (isPrimaryAllowed ? '200' : '403') : 'idle'}
                        </span>
                      </div>
                      <div className="truncate font-mono text-[10px] text-[var(--ui-ink-3)]">
                        {node.sub[lang]}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Compact Directional Summary (< md) */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-[10px] bg-[var(--ui-bg-base)] px-3 py-2 text-[11.5px] text-[var(--ui-ink-2)] shadow-[var(--ui-shadow-xs)] md:hidden">
          <span className="truncate font-medium text-[var(--ui-ink-1)]">
            {activeCallerNode.title[lang]}
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ui-accent)]" />
          <span className="shrink-0 font-mono text-[10.5px]">
            {isPrimaryAllowed ? '200 OK' : '403'}
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ui-accent)]" />
          <span className="truncate font-mono text-[10.5px]">
            {scenario.targets.length}{' '}
            {lang === 'zh' ? '项技能' : scenario.targets.length === 1 ? 'skill' : 'skills'}
          </span>
        </div>
      </div>

      {/* Borderless Terminal Call-Trace Strip */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[var(--ui-bg-subtle)] px-4 py-2.5 font-mono text-[11.5px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenario.id}-${isPrimaryAllowed}-${isDelegationAllowed}`}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="flex min-w-0 flex-1 flex-wrap items-center gap-2"
          >
            {isPrimaryAllowed ? (
              <>
                <span className="inline-flex shrink-0 items-center gap-1 text-[var(--ui-success)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  200 OK
                </span>
                <span className="min-w-0 truncate text-[var(--ui-ink-1)]">
                  $ {scenario.toolCall}
                </span>
                {isDelegationActive && (
                  <span
                    className={cn(
                      'shrink-0 rounded-[5px] px-1.5 py-0.5 text-[10px]',
                      isDelegationAllowed
                        ? 'bg-[var(--ui-accent-soft)] text-[var(--ui-accent-text)]'
                        : 'bg-[var(--ui-warn-soft)] text-[var(--ui-warn)]'
                    )}
                  >
                    {isDelegationAllowed ? 'delegate_to_dsh: visible' : 'delegate_to_dsh: paused'}
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="inline-flex shrink-0 items-center gap-1 text-[var(--ui-danger)]">
                  <Lock className="h-3.5 w-3.5" />
                  403 Blocked
                </span>
                <span className="min-w-0 truncate text-[var(--ui-ink-2)]">
                  {scenario.gateKey} = false ·{' '}
                  {lang === 'zh'
                    ? '开启对应权限开关即可放行'
                    : 'Enable matching permission switch to allow'}
                </span>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <span className="shrink-0 text-[10.5px] tabular-nums text-[var(--ui-ink-3)]">
          {isPrimaryAllowed ? `${scenario.latencyMs}ms · isolated node` : '0ms · denied'}
        </span>
      </div>
    </div>
  );
}
