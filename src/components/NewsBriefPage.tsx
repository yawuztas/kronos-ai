import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Newspaper,
  Radio,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useDailyBrief, type BriefSentiment, type TakeawayImpact } from '../hooks/useDailyBrief';
import { TRANSLATIONS, type Lang } from '../i18n';
import { type PageId } from './HomePage';

interface NewsBriefPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenCopyModal: () => void;
}

function formatUtcStamp(iso: string, lang: Lang): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  const hh = String(dt.getUTCHours()).padStart(2, '0');
  const mm = String(dt.getUTCMinutes()).padStart(2, '0');
  const m = dt.getUTCMonth();
  const d = dt.getUTCDate();
  if (lang === 'zh') return `${m + 1}月${d}日 ${hh}:${mm} UTC`;
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsTr = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const list = lang === 'en' ? monthsEn : monthsTr;
  return `${list[m]} ${d} · ${hh}:${mm} UTC`;
}

function sentimentBadgeStyle(s: BriefSentiment): string {
  if (s === 'BULLISH') return 'text-emerald-300 border-emerald-500/35 bg-emerald-500/15';
  if (s === 'CAUTIOUS') return 'text-amber-300 border-amber-500/35 bg-amber-500/15';
  if (s === 'STRESS') return 'text-rose-300 border-rose-500/35 bg-rose-500/15';
  return 'text-cyan-300 border-cyan-500/35 bg-cyan-500/15';
}

function sentimentBarColor(s: BriefSentiment): string {
  if (s === 'BULLISH') return 'bg-emerald-400';
  if (s === 'CAUTIOUS') return 'bg-amber-400';
  if (s === 'STRESS') return 'bg-rose-400';
  return 'bg-cyan-400';
}

function impactBadgeStyle(imp: TakeawayImpact): string {
  if (imp === 'BULLISH') return 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10';
  if (imp === 'BEARISH') return 'text-rose-300 border-rose-500/30 bg-rose-500/10';
  return 'text-slate-300 border-white/15 bg-white/[0.05]';
}

export function NewsBriefPage({ lang, onNavigate, onOpenCopyModal }: NewsBriefPageProps) {
  const t = TRANSLATIONS[lang].newsPage;
  const tNav = TRANSLATIONS[lang].nav;
  const tPage = TRANSLATIONS[lang].pageHeaders;
  const { brief, isRemoteSynced, loading } = useDailyBrief();

  const localized = brief ? brief.briefs[lang] ?? brief.briefs.en : null;

  return (
    <div className="py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
            <Newspaper className="w-4 h-4" />
            {t.eyebrow}
          </div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">{t.title}</h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 border border-amber-400/35 px-3 py-1 text-[11px] font-mono text-amber-200 font-semibold">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {t.freeBadge}
          </span>
          {brief && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono ${
                brief.meta.aiGenerated
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
              }`}
            >
              <Radio className={`w-3 h-3 ${isRemoteSynced ? 'animate-pulse' : ''}`} />
              {brief.meta.aiGenerated ? t.aiBadge : t.rssBadge}
            </span>
          )}
        </div>
      </div>

      {loading && !brief ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-10 text-center font-mono text-sm text-slate-400">
          {t.loadingText}
        </div>
      ) : brief && localized ? (
        <>
          {/* 3-Column Live BTC & Sentiment Pulse Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{t.btc24hLabel}</span>
                <Activity className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
                  ${brief.btc24h.price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-sm font-mono font-semibold tabular-nums ${
                    brief.btc24h.change24hPct >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {brief.btc24h.change24hPct >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  {brief.btc24h.change24hPct >= 0 ? '+' : ''}
                  {brief.btc24h.change24hPct.toFixed(2)}%
                </span>
              </div>
              <div className="mt-2 text-xs font-mono text-slate-500 tabular-nums">
                24h: ${brief.btc24h.low24h.toLocaleString('en-US', { maximumFractionDigits: 0 })} – $
                {brief.btc24h.high24h.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{t.sentimentLabel}</span>
                <span className={`px-2 py-0.5 rounded-md border text-[10.5px] font-semibold ${sentimentBadgeStyle(brief.sentiment)}`}>
                  {t.sentimentLabels[brief.sentiment] ?? brief.sentiment}
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
                  {brief.sentimentScore}
                </span>
                <span className="text-xs font-mono text-slate-500">/ 100</span>
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${sentimentBarColor(brief.sentiment)}`}
                  style={{ width: `${Math.min(100, Math.max(5, brief.sentimentScore))}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{t.cadenceLabel}</span>
                <Clock className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="mt-2 text-sm font-mono font-semibold text-white">
                {brief.meta.cadence}
              </div>
              <div className="mt-1 text-xs font-mono text-slate-400">
                {t.cadenceValue}
              </div>
              <div className="mt-2 text-[11px] font-mono text-cyan-300/80">
                {t.updatedLabel}: {formatUtcStamp(brief.meta.updatedAt, lang)}
              </div>
            </div>
          </div>

          {/* Executive Daily Commentary Card */}
          <div className="rounded-2xl border border-emerald-500/25 bg-[#0b0f1a]/95 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] space-y-5">
            <div>
              <div className="text-[11px] font-mono font-semibold text-emerald-400 uppercase tracking-wider">
                {t.executiveTitle}
              </div>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-white tracking-tight">
                {localized.headline}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {localized.executiveSummary}
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-[#06080f]/90 px-4 py-3 flex items-start gap-3">
              <Radio className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <span className="font-mono font-semibold text-amber-300 mr-2">{t.macroWatchLabel}:</span>
                <span>{localized.macroWatch}</span>
              </div>
            </div>
          </div>

          {/* Key Curated Takeaways (2x2 Grid) */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.takeawaysTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localized.keyTakeaways.map((tk, idx) => (
                <div
                  key={`${tk.sourceUrl}-${idx}`}
                  className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5 flex flex-col justify-between hover:border-emerald-400/35 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-slate-400">{tk.sourceName}</span>
                      <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${impactBadgeStyle(tk.impact)}`}>
                        {t.impactLabels[tk.impact] ?? tk.impact}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-semibold text-white leading-snug">{tk.title}</h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">{tk.detail}</p>
                  </div>
                  <a
                    href={tk.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <span>{t.readSource}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Raw Bitcoin & Macro Dispatches */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5 sm:p-7 space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.headlinesTitle}</h3>
            <div className="divide-y divide-white/8">
              {brief.headlines.map((item, idx) => (
                <a
                  key={`${item.url}-${idx}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-slate-300">
                      {item.source}
                    </span>
                    <span className="text-slate-500">{formatUtcStamp(item.publishedAt, lang)}</span>
                  </div>
                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    <div className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 mt-1 transition-colors" />
                  </div>
                  {item.snippet && (
                    <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.snippet}</p>
                  )}
                </a>
              ))}
            </div>
          </div>
        </>
      ) : null}

      {/* Soft Brand & Performance Invitation */}
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/[0.08] via-[#0b0f1a]/95 to-cyan-500/[0.07] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <h3 className="text-lg sm:text-xl font-bold text-white">{t.promoTitle}</h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">{t.promoDesc}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('performance')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white font-medium px-4 py-2.5 text-sm transition-colors cursor-pointer"
          >
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>{t.promoPerfBtn}</span>
          </button>
          <button
            type="button"
            onClick={onOpenCopyModal}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
          >
            <span>{t.promoCopyBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">{t.disclaimer}</p>

      {/* Bottom Sequential Page Navigation */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
        <button
          type="button"
          onClick={() => onNavigate('technology')}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tNav.technology}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('invest')}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <span>{tPage.nextToInvest}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
