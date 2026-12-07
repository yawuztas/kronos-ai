import { useEffect, useState } from 'react';
import { Activity, ArrowRight, Brain, Clock, Newspaper, Radio, TrendingUp } from 'lucide-react';
import { TELEMETRY_PULSE } from '../data/closedTrades';
import { TRANSLATIONS, type Lang } from '../i18n';

export type PageId = 'home' | 'performance' | 'technology' | 'news' | 'invest';

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenCopyModal: () => void;
}

const ORBIT_AGENTS = [
  { id: 'MACRO', x: 200, y: 42, color: '#22d3ee', labelEn: 'MACRO', labelTr: 'MAKRO', labelZh: '宏观' },
  { id: 'GRID', x: 344, y: 128, color: '#34d399', labelEn: 'GRID', labelTr: 'GRİD', labelZh: '网格' },
  { id: 'AEGIS', x: 312, y: 274, color: '#fb7185', labelEn: 'AEGIS', labelTr: 'KALKAN', labelZh: '护盾' },
  { id: 'TREASURY', x: 88, y: 274, color: '#fbbf24', labelEn: 'WALLET', labelTr: 'CÜZDAN', labelZh: '资金' },
  { id: 'NEWS', x: 56, y: 128, color: '#a78bfa', labelEn: 'NEWS AI', labelTr: 'HABER AI', labelZh: '资讯 AI' },
];

export function HomePage({ lang, onNavigate, onOpenCopyModal }: HomePageProps) {
  const t = TRANSLATIONS[lang];
  const h = t.home;
  const [activeAgentIdx, setActiveAgentIdx] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAgentIdx((prev) => (prev + 1) % 5);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const activePulse = TELEMETRY_PULSE[activeAgentIdx % TELEMETRY_PULSE.length];
  const pulseRegime =
    lang === 'en' ? activePulse.regimeEn : lang === 'tr' ? activePulse.regimeTr : activePulse.regimeZh;

  return (
    <div className="min-h-[calc(100vh-11rem)] flex flex-col justify-between py-8 lg:py-12 gap-8">
      {/* CINEMATIC HERO */}
      <section className="my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Engineering Slogan & Fast-Win Hook */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{h.pill}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-white leading-[1.06]">
              {h.headlineTop}
              <span className="mt-3 flex items-center gap-2 font-mono text-xl sm:text-2xl lg:text-[1.85rem] font-semibold tracking-normal text-emerald-400">
                <span className="text-emerald-500/70 select-none" aria-hidden="true">
                  &gt;
                </span>
                <span>{h.headlineAccent}</span>
                <span
                  className="inline-block w-2.5 h-6 sm:h-7 bg-emerald-400 animate-cursor-blink shrink-0"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs sm:text-sm text-cyan-300/80 tracking-tight">
              {h.codeLine}
            </p>

            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">{h.subline}</p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenCopyModal}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-6 py-3.5 text-sm transition-all shadow-[0_10px_30px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <span>{h.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('performance')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white font-medium px-5 py-3.5 text-sm transition-colors cursor-pointer"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>{h.ctaSecondary}</span>
              </button>
            </div>

            <div className="mt-6 flex items-start gap-2.5 max-w-xl rounded-xl border border-amber-500/20 bg-amber-500/[0.04] px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{h.patienceNote}</span>
            </div>
          </div>

          {/* Right: Clean Animated 5-Agent Neural Core Schematic */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#0a0f1c]/95 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.65)] relative overflow-hidden">
              <div className="flex items-center justify-between text-[11px] font-mono pb-3 border-b border-white/10">
                <span className="text-slate-300 font-semibold flex items-center gap-2">
                  <Brain className="w-4 h-4 text-emerald-400" />
                  {h.networkTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <Radio className="w-3 h-3 animate-pulse" />
                  {h.networkSub}
                </span>
              </div>

              {/* Radial 5-Agent SVG Schematic */}
              <div className="my-2">
                <svg viewBox="0 0 400 320" className="w-full h-auto select-none">
                  <defs>
                    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle
                    cx="200"
                    cy="168"
                    r="122"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle cx="200" cy="168" r="88" fill="url(#coreGlow)" />

                  {ORBIT_AGENTS.map((node, idx) => {
                    const isActive = idx === activeAgentIdx;
                    return (
                      <line
                        key={node.id}
                        x1={node.x}
                        y1={node.y}
                        x2="200"
                        y2="168"
                        stroke={isActive ? node.color : 'rgba(148,163,184,0.22)'}
                        strokeWidth={isActive ? 2.2 : 1.2}
                        strokeDasharray="6 8"
                        className={isActive ? 'animate-dash-flow' : ''}
                      />
                    );
                  })}

                  {/* Clean KRONOS LIVE CORE Center (No percentage clutter) */}
                  <g>
                    <circle cx="200" cy="168" r="44" fill="#06080f" stroke="#10b981" strokeWidth="2" />
                    <circle
                      cx="200"
                      cy="168"
                      r="52"
                      fill="none"
                      stroke="rgba(16,185,129,0.28)"
                      strokeWidth="1"
                    />
                    <text
                      x="200"
                      y="164"
                      textAnchor="middle"
                      className="fill-white text-[12px] font-mono font-bold tracking-wider"
                    >
                      KRONOS
                    </text>
                    <text
                      x="200"
                      y="179"
                      textAnchor="middle"
                      className="fill-emerald-400 text-[9px] font-mono font-semibold tracking-widest"
                    >
                      {h.coreSubLabel}
                    </text>
                  </g>

                  {ORBIT_AGENTS.map((node, idx) => {
                    const isActive = idx === activeAgentIdx;
                    const label = lang === 'en' ? node.labelEn : lang === 'tr' ? node.labelTr : node.labelZh;
                    return (
                      <g key={node.id} className="cursor-pointer" onClick={() => setActiveAgentIdx(idx)}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isActive ? 30 : 25}
                          fill="#06080f"
                          stroke={node.color}
                          strokeWidth={isActive ? 2.4 : 1.3}
                          opacity={isActive ? 1 : 0.78}
                        />
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          className="fill-slate-400 text-[8.5px] font-mono"
                        >
                          0{idx + 1}
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 10}
                          textAnchor="middle"
                          fill={isActive ? '#ffffff' : '#cbd5e1'}
                          className="text-[9.5px] font-mono font-bold"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Live Active Agent Telemetry Pill */}
              <div className="rounded-xl bg-[#06080f] border border-white/10 px-4 py-3 flex items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-white font-semibold truncate">{activePulse.pair}</span>
                  <span className="text-slate-500 hidden sm:inline">·</span>
                  <span className="text-cyan-300 truncate hidden sm:inline">{pulseRegime}</span>
                </div>
                <span className="text-emerald-400 font-semibold shrink-0">{activePulse.score}/100 AI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIRST-SCREEN FREE DAILY BITCOIN BRIEF INVITE */}
      <section>
        <div className="rounded-2xl border border-emerald-500/25 bg-[#0b0f1a]/95 px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_16px_45px_rgba(0,0,0,0.4)]">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/12 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold text-amber-300 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {h.newsInvite.badge}
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-semibold text-white tracking-tight">
                {h.newsInvite.title}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {h.newsInvite.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="self-start md:self-center shrink-0 inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-semibold px-4 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <span>{h.newsInvite.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ULTRA-CLEAN SINGLE-LINE PRESTIGE & RISING-TRAJECTORY STRIP */}
      <section className="border-t border-white/10 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-mono text-slate-300">
          {/* Rising Micro-Trajectory Visual + Static Live Badge */}
          <div className="inline-flex items-center gap-3">
            <svg
              viewBox="0 0 64 26"
              className="w-14 h-6 shrink-0 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 22 C 12 21, 18 15, 28 16 C 36 17, 42 9, 60 4 L 60 25 L 2 25 Z"
                fill="url(#sparkFill)"
              />
              <path
                d="M2 22 C 12 21, 18 15, 28 16 C 36 17, 42 9, 60 4"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="60" cy="4" r="3" className="fill-emerald-300" />
            </svg>
            <span className="text-emerald-300 font-semibold">
              {h.trustStrip.liveLabel}
            </span>
          </div>

          <span className="hidden md:block h-4 w-px bg-white/12" />
          <span className="text-slate-300">{h.trustStrip.agentsLabel}</span>

          <span className="hidden md:block h-4 w-px bg-white/12" />
          <span className="text-slate-300">{h.trustStrip.rdLabel}</span>

          <span className="hidden md:block h-4 w-px bg-white/12" />
          <span className="text-cyan-300">{h.trustStrip.custodyLabel}</span>
        </div>
      </section>
    </div>
  );
}
