import { useEffect, useState } from 'react';
import {
  Brain,
  Layers,
  Lock,
  Newspaper,
  Radio,
  Shield,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../i18n';

interface AgentVisualMeta {
  icon: typeof Brain;
  hex: string;
  dropX: number;
  iconBox: string;
  badge: string;
  borderIdle: string;
  borderActive: string;
  socketBg: string;
  socketGlow: string;
  textAccent: string;
}

const AGENT_META: AgentVisualMeta[] = [
  {
    icon: TrendingUp,
    hex: '#22d3ee',
    dropX: 114,
    iconBox: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
    badge: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/10',
    borderIdle: 'border-white/10 hover:border-cyan-500/40',
    borderActive: 'border-cyan-400/55 shadow-[0_14px_40px_rgba(34,211,238,0.14)]',
    socketBg: 'bg-cyan-400',
    socketGlow: 'shadow-[0_0_12px_rgba(34,211,238,0.9)]',
    textAccent: 'text-cyan-300',
  },
  {
    icon: Layers,
    hex: '#10b981',
    dropX: 357,
    iconBox: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    badge: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10',
    borderIdle: 'border-white/10 hover:border-emerald-500/40',
    borderActive: 'border-emerald-400/55 shadow-[0_14px_40px_rgba(16,185,129,0.16)]',
    socketBg: 'bg-emerald-400',
    socketGlow: 'shadow-[0_0_12px_rgba(16,185,129,0.9)]',
    textAccent: 'text-emerald-300',
  },
  {
    icon: Shield,
    hex: '#fb7185',
    dropX: 600,
    iconBox: 'bg-rose-500/15 border-rose-500/30 text-rose-300',
    badge: 'text-rose-300 border-rose-500/25 bg-rose-500/10',
    borderIdle: 'border-white/10 hover:border-rose-500/40',
    borderActive: 'border-rose-400/55 shadow-[0_14px_40px_rgba(251,113,133,0.14)]',
    socketBg: 'bg-rose-400',
    socketGlow: 'shadow-[0_0_12px_rgba(251,113,133,0.9)]',
    textAccent: 'text-rose-300',
  },
  {
    icon: Wallet,
    hex: '#f59e0b',
    dropX: 843,
    iconBox: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
    badge: 'text-amber-300 border-amber-500/25 bg-amber-500/10',
    borderIdle: 'border-white/10 hover:border-amber-500/40',
    borderActive: 'border-amber-400/55 shadow-[0_14px_40px_rgba(245,158,11,0.14)]',
    socketBg: 'bg-amber-400',
    socketGlow: 'shadow-[0_0_12px_rgba(245,158,11,0.9)]',
    textAccent: 'text-amber-300',
  },
  {
    icon: Newspaper,
    hex: '#a78bfa',
    dropX: 1086,
    iconBox: 'bg-violet-500/15 border-violet-500/30 text-violet-300',
    badge: 'text-violet-300 border-violet-500/25 bg-violet-500/10',
    borderIdle: 'border-white/10 hover:border-violet-500/40',
    borderActive: 'border-violet-400/55 shadow-[0_14px_40px_rgba(167,139,250,0.14)]',
    socketBg: 'bg-violet-400',
    socketGlow: 'shadow-[0_0_12px_rgba(167,139,250,0.9)]',
    textAccent: 'text-violet-300',
  },
];

export function TechnologyArchitecture({ lang }: { lang: Lang }) {
  const t = TRANSLATIONS[lang].agents;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cycleIdx, setCycleIdx] = useState<number>(0);

  useEffect(() => {
    if (hoveredIdx !== null) return;
    const timer = setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % 5);
    }, 2600);
    return () => clearInterval(timer);
  }, [hoveredIdx]);

  const activeIdx = hoveredIdx !== null ? hoveredIdx : cycleIdx;
  const activeMeta = AGENT_META[activeIdx] ?? AGENT_META[0];
  const activeAgent = t.list[activeIdx] ?? t.list[0];

  return (
    <div className="space-y-0">
      {/* TIER 1: SUPREME META-AGENT COMMAND BLOCK */}
      <div className="relative rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/[0.09] via-[#0b0f1a]/95 to-cyan-500/[0.06] p-6 sm:p-8 shadow-[0_24px_70px_rgba(16,185,129,0.12)] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0 shadow-[0_0_25px_rgba(16,185,129,0.25)]">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-semibold text-emerald-300 uppercase tracking-wider">
                {t.orchestratorLabel}
              </div>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t.orchestratorTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {t.orchestratorDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1.5 rounded-lg bg-[#06080f] border border-white/15 text-slate-300">
              <Lock className="w-3 h-3 text-cyan-300" />
              {t.sealedBadge}
            </span>
            <span className="text-[11px] font-mono px-3 py-1.5 rounded-lg bg-[#06080f] border border-emerald-500/35 text-emerald-300 font-semibold">
              {t.syncedBadge}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 border-t border-white/10">
          {t.governanceSteps.map((gs) => (
            <div
              key={gs.step}
              className="rounded-xl border border-white/10 bg-[#06080f]/80 p-4"
            >
              <div className="text-[10.5px] font-mono font-semibold text-cyan-300 tracking-wider">
                {gs.step}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{gs.label}</div>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{gs.detail}</p>
            </div>
          ))}
        </div>

        {/* Desktop Bottom Command Socket */}
        <div
          className="hidden lg:flex absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#06080f] border-2 border-emerald-400 items-center justify-center shadow-[0_0_16px_rgba(16,185,129,0.75)] z-10"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
        </div>
      </div>

      {/* TIER 2: DESKTOP ANIMATED HIERARCHICAL NEURAL BUS */}
      <div className="hidden lg:block relative w-full -my-px select-none" aria-hidden="true">
        <svg viewBox="0 0 1200 118" className="w-full h-[118px] overflow-visible">
          {/* Supreme Core Vertical Trunk */}
          <line x1="600" y1="0" x2="600" y2="46" stroke="#10b981" strokeWidth="2.4" strokeOpacity="0.7" />
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="46"
            stroke="#6ee7b7"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />

          {/* 5 Hierarchical Branches to Subordinate Nodes */}
          {AGENT_META.map((meta, i) => {
            const isActive = i === activeIdx;
            const pathD =
              i === 2
                ? 'M 600 46 L 600 118'
                : `M 600 46 C 600 88, ${meta.dropX} 64, ${meta.dropX} 118`;

            return (
              <g key={i}>
                {/* Base Wire */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? meta.hex : 'rgba(148,163,184,0.35)'}
                  strokeWidth={isActive ? 2.4 : 1.35}
                  strokeOpacity={isActive ? 0.9 : 0.3}
                />

                {/* Animated Command Pulse Trace */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={meta.hex}
                  strokeWidth={isActive ? 2.2 : 1.1}
                  strokeOpacity={isActive ? 0.85 : 0.22}
                  strokeDasharray="5 11"
                  className="animate-dash-flow"
                />

                {/* Junction Hub Ring at Trunk Split */}
                <circle
                  cx={meta.dropX}
                  cy="115"
                  r={isActive ? 3.5 : 2.2}
                  fill={isActive ? meta.hex : 'rgba(148,163,184,0.4)'}
                />

                {/* Live Bidirectional Data Packets on Active Supervised Branch */}
                {isActive && (
                  <>
                    <circle r="4" fill={meta.hex}>
                      <animateMotion dur="1.45s" repeatCount="indefinite" path={pathD} />
                    </circle>
                    <circle r="3" fill="#6ee7b7" opacity="0.85">
                      <animateMotion
                        dur="1.9s"
                        repeatCount="indefinite"
                        keyPoints="1;0"
                        keyTimes="0;1"
                        calcMode="linear"
                        path={pathD}
                      />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Encrypted Command Bus Telemetry Capsule */}
        <div className="pointer-events-none absolute left-1/2 top-[28px] -translate-x-1/2 z-10 inline-flex items-center gap-2 rounded-full bg-[#06080f]/95 border border-emerald-500/40 px-3.5 py-1 text-[10.5px] font-mono shadow-[0_0_24px_rgba(6,8,15,0.95)] whitespace-nowrap">
          <Radio className="w-3 h-3 text-emerald-400 animate-pulse shrink-0" />
          <span className="text-slate-400">{t.busLabel}</span>
          <span className="text-slate-600">·</span>
          <span className="text-emerald-300">{t.auditLive}:</span>
          <span className={`font-semibold ${activeMeta.textAccent}`}>{activeAgent.code}</span>
        </div>
      </div>

      {/* MOBILE / TABLET CONNECTOR SPINE */}
      <div className="lg:hidden flex flex-col items-center py-1 select-none" aria-hidden="true">
        <div className="w-px h-6 bg-gradient-to-b from-emerald-400/80 to-emerald-400/30" />
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#06080f] border border-emerald-500/35 px-3 py-1 text-[10px] font-mono">
          <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span className="text-slate-400">{t.busLabel}</span>
          <span className="text-slate-600">·</span>
          <span className={`font-semibold ${activeMeta.textAccent}`}>{activeAgent.code}</span>
        </div>
        <div className="w-px h-6 bg-gradient-to-b from-emerald-400/30 to-white/15" />
      </div>

      {/* TIER 3: 5 SUBORDINATE SEALED AI UNITS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {t.list.map((agent, idx) => {
          const meta = AGENT_META[idx];
          const Icon = meta.icon;
          const isActive = idx === activeIdx;

          return (
            <div
              key={agent.code}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx((prev) => (prev === idx ? null : idx))}
              className={`relative rounded-2xl border bg-[#0b0f1a]/95 p-4 xl:p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                isActive ? `${meta.borderActive} lg:-translate-y-0.5` : meta.borderIdle
              }`}
            >
              {/* Top Input Socket Dot (Desktop Bus Alignment) */}
              <div
                className={`hidden lg:block absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-[#06080f] transition-all duration-300 ${
                  isActive ? `${meta.socketBg} ${meta.socketGlow}` : 'bg-slate-600/80'
                }`}
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.iconBox}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-[9.5px] font-mono px-2 py-0.5 rounded-md border truncate ${meta.badge}`}
                    title={agent.code}
                  >
                    {agent.code}
                  </span>
                </div>

                <div className="mt-4 text-[10.5px] font-mono text-slate-500 uppercase tracking-wider">
                  {agent.role}
                </div>
                <h3 className="mt-1 text-base font-semibold text-white leading-snug">{agent.title}</h3>
                <p className="mt-2 text-[13px] text-slate-400 leading-relaxed">{agent.desc}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                <Lock className={`w-3 h-3 shrink-0 ${isActive ? meta.textAccent : 'text-slate-500'}`} />
                <span className="leading-snug">{agent.highlight}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
