import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, Radio, TrendingUp } from 'lucide-react';
import { type ClosedTradePoint } from '../data/closedTrades';
import { TRANSLATIONS, type Lang } from '../i18n';

interface DailyBtcCandle {
  date: string;
  open: number;
  close: number;
}

const LAUNCH_UTC_MS = Date.UTC(2026, 1, 14, 0, 0, 0);

// Compact offline reference points matching actual Binance BTCUSDT futures 1D candles (Feb 14 - Dec 6, 2026)
const FALLBACK_BTC_CANDLES: DailyBtcCandle[] = [
  { date: '2026-02-14', open: 68821.5, close: 69795.4 },
  { date: '2026-03-06', open: 70854.8, close: 68083.0 },
  { date: '2026-03-26', open: 71297.5, close: 68788.0 },
  { date: '2026-04-15', open: 74106.9, close: 74776.2 },
  { date: '2026-05-05', open: 79826.1, close: 80861.9 },
  { date: '2026-05-25', open: 77030.3, close: 77281.5 },
  { date: '2026-06-14', open: 64418.3, close: 65702.1 },
  { date: '2026-07-04', open: 62565.5, close: 63114.8 },
  { date: '2026-07-24', open: 65069.6, close: 64116.5 },
  { date: '2026-08-13', open: 63454.6, close: 63456.7 },
  { date: '2026-09-02', open: 77400.2, close: 77300.0 },
  { date: '2026-09-22', open: 86578.8, close: 86158.6 },
  { date: '2026-10-12', open: 83723.1, close: 81813.4 },
  { date: '2026-11-01', open: 77522.6, close: 78313.0 },
  { date: '2026-11-21', open: 58915.0, close: 60191.0 },
  { date: '2026-12-06', open: 43061.5, close: 46052.5 },
];

function formatShortDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'zh') return `${y}年${m}月${d}日`;
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsTr = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const list = lang === 'en' ? monthsEn : monthsTr;
  return `${list[(m || 1) - 1]} ${d}, ${y}`;
}

function formatAxisDate(iso: string, lang: Lang): string {
  const [, m, d] = iso.split('-').map(Number);
  if (lang === 'zh') return `${m}/${d}`;
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsTr = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const list = lang === 'en' ? monthsEn : monthsTr;
  return `${list[(m || 1) - 1]} ${d}`;
}

async function fetchBinanceDailyKlines(baseUrl: string): Promise<DailyBtcCandle[]> {
  const collected: DailyBtcCandle[] = [];
  let cursor = LAUNCH_UTC_MS;

  for (let page = 0; page < 5; page++) {
    const res = await fetch(
      `${baseUrl}?symbol=BTCUSDT&interval=1d&startTime=${cursor}&limit=1000`,
      { cache: 'no-store' }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const batch = (await res.json()) as Array<[number, string, string, string, string, ...unknown[]]>;
    if (!Array.isArray(batch) || batch.length === 0) break;

    for (const row of batch) {
      const openTime = Number(row[0]);
      const open = Number(row[1]);
      const close = Number(row[4]);
      if (!Number.isFinite(openTime) || !Number.isFinite(open) || !Number.isFinite(close)) continue;
      const date = new Date(openTime).toISOString().slice(0, 10);
      collected.push({ date, open, close });
    }

    if (batch.length < 1000) break;
    const lastOpen = Number(batch[batch.length - 1][0]);
    if (!Number.isFinite(lastOpen) || lastOpen < cursor) break;
    cursor = lastOpen + 86400000;
  }

  return collected;
}

interface BenchmarkPoint {
  date: string;
  btcPrice: number;
  btcRoi: number;
  btcBal: number;
  kronosRoi: number;
  kronosBal: number;
  alphaSpread: number;
}

interface BtcBenchmarkChartProps {
  lang: Lang;
  trades: ClosedTradePoint[];
  liveStartDate: string;
}

export function BtcBenchmarkChart({ lang, trades, liveStartDate }: BtcBenchmarkChartProps) {
  const t = TRANSLATIONS[lang].benchmark;
  const tCurve = TRANSLATIONS[lang].curve;

  const [btcCandles, setBtcCandles] = useState<DailyBtcCandle[]>(FALLBACK_BTC_CANDLES);
  const [isLiveBtc, setIsLiveBtc] = useState<boolean>(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadLiveBtc() {
      const endpoints = [
        'https://fapi.binance.com/fapi/v1/klines',
        'https://api.binance.com/api/v3/klines',
      ];
      for (const ep of endpoints) {
        try {
          const candles = await fetchBinanceDailyKlines(ep);
          if (!cancelled && candles.length > 0) {
            setBtcCandles(candles);
            setIsLiveBtc(true);
            return;
          }
        } catch {
          // Try fallback endpoint or retain snapshot
        }
      }
    }

    loadLiveBtc();
    const timer = setInterval(loadLiveBtc, 60000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const series: BenchmarkPoint[] = useMemo(() => {
    if (!btcCandles.length) return [];
    const sortedTrades = [...trades].sort((a, b) =>
      a.date === b.date ? a.n - b.n : a.date.localeCompare(b.date)
    );
    const baseBtcPrice = btcCandles[0].open || btcCandles[0].close || 1;
    let tradePtr = 0;
    let curKronosRoi = 0;
    let curKronosBal = 1000.0;

    return btcCandles.map((c) => {
      while (tradePtr < sortedTrades.length && sortedTrades[tradePtr].date <= c.date) {
        curKronosRoi = sortedTrades[tradePtr].roi;
        curKronosBal = sortedTrades[tradePtr].bal;
        tradePtr++;
      }
      const btcRoi = Number((((c.close - baseBtcPrice) / baseBtcPrice) * 100).toFixed(2));
      const btcBal = Number((1000 * (1 + btcRoi / 100)).toFixed(2));
      const alphaSpread = Number((curKronosRoi - btcRoi).toFixed(2));
      return {
        date: c.date,
        btcPrice: c.close,
        btcRoi,
        btcBal,
        kronosRoi: curKronosRoi,
        kronosBal: curKronosBal,
        alphaSpread,
      };
    });
  }, [btcCandles, trades]);

  const latestPoint = series[series.length - 1] ?? {
    date: '2026-12-06',
    btcPrice: 46052.5,
    btcRoi: -33.08,
    btcBal: 669.2,
    kronosRoi: 295.74,
    kronosBal: 3957.42,
    alphaSpread: 328.82,
  };
  const activeIdx = hoverIdx !== null && hoverIdx < series.length ? hoverIdx : Math.max(0, series.length - 1);
  const activePoint = series[activeIdx] ?? latestPoint;
  const startPrice = btcCandles[0]?.open ?? 68821.5;

  const width = 920;
  const height = 340;
  const padLeft = 62;
  const padRight = 24;
  const padTop = 32;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allRoiValues = series.flatMap((p) => [p.kronosRoi, p.btcRoi]);
  const rawMin = Math.min(0, ...allRoiValues);
  const rawMax = Math.max(10, ...allRoiValues);
  const padY = (rawMax - rawMin) * 0.12;
  const minY = rawMin - padY;
  const maxY = rawMax + padY;

  const getX = (i: number) => padLeft + (i / Math.max(1, series.length - 1)) * plotW;
  const getY = (roi: number) => padTop + plotH - ((roi - minY) / (maxY - minY)) * plotH;
  const yZero = getY(0);

  const kronosLinePath = series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.kronosRoi).toFixed(1)}`)
    .join(' ');
  const kronosAreaPath = series.length
    ? `${kronosLinePath} L ${getX(series.length - 1).toFixed(1)} ${yZero.toFixed(1)} L ${getX(0).toFixed(1)} ${yZero.toFixed(1)} Z`
    : '';

  const btcLinePath = series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.btcRoi).toFixed(1)}`)
    .join(' ');
  const btcAreaPath = series.length
    ? `${btcLinePath} L ${getX(series.length - 1).toFixed(1)} ${yZero.toFixed(1)} L ${getX(0).toFixed(1)} ${yZero.toFixed(1)} Z`
    : '';

  const boundaryX = useMemo(() => {
    if (series.length < 2) return null;
    const exactIdx = series.findIndex((p) => p.date >= liveStartDate);
    if (exactIdx <= 0) return null;
    return getX(exactIdx);
  }, [series, liveStartDate]);

  const yTicks = Array.from({ length: 5 }, (_, i) => minY + ((maxY - minY) * i) / 4);
  const xLabelIndices = Array.from({ length: 6 }, (_, i) =>
    Math.round((i / 5) * Math.max(0, series.length - 1))
  );

  function handlePlotMouseMove(e: MouseEvent<SVGRectElement>) {
    if (series.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const idx = Math.round(relX * (series.length - 1));
    setHoverIdx(idx);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0f1a]/90 p-5 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              {t.eyebrow}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-mono border ${
                isLiveBtc
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-white/[0.04] border-white/10 text-slate-400'
              }`}
            >
              {isLiveBtc ? (
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
              ) : (
                <Activity className="w-3 h-3 text-slate-400" />
              )}
              {isLiveBtc ? t.liveConnected : t.liveReference}
            </span>
          </div>
          <h2 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-white">{t.title}</h2>
          <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">{t.subtitle}</p>
        </div>

        {/* Legend Pills */}
        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs font-mono text-emerald-300">
            <span className="w-2.5 h-0.5 rounded-full bg-emerald-400" />
            <span>{t.legendKronos}</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 text-xs font-mono text-rose-300">
            <span className="w-2.5 h-0.5 rounded-full bg-rose-400" />
            <span>{t.legendBtc}</span>
          </div>
        </div>
      </div>

      {/* 3 Alpha Summary KPI Cards */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#06080f] border border-white/8 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>{t.btcCardLabel}</span>
            <span>{t.baseCapitalNote}</span>
          </div>
          <div
            className={`mt-2 text-2xl sm:text-3xl font-mono font-bold tabular-nums ${
              latestPoint.btcRoi >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {latestPoint.btcRoi >= 0 ? '+' : ''}
            {latestPoint.btcRoi.toFixed(2)}%
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 tabular-nums">
            <span>
              ${startPrice.toLocaleString('en-US', { maximumFractionDigits: 0 })} → $
              {latestPoint.btcPrice.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-slate-300">
              $1,000 → ${latestPoint.btcBal.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#06080f] border border-emerald-500/25 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-emerald-300/80">
            <span>{t.kronosCardLabel}</span>
            <span>{t.baseCapitalNote}</span>
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-bold text-emerald-400 tabular-nums">
            {latestPoint.kronosRoi >= 0 ? '+' : ''}
            {latestPoint.kronosRoi.toFixed(2)}%
          </div>
          <div className="mt-1.5 flex items-center justify-between text-xs font-mono text-slate-300 tabular-nums">
            <span>{formatShortDate(btcCandles[0]?.date ?? '2026-02-14', lang)} → {formatShortDate(latestPoint.date, lang)}</span>
            <span className="text-emerald-300 font-semibold">
              $1,000 → ${latestPoint.kronosBal.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 via-[#06080f] to-emerald-500/10 border border-cyan-500/30 p-4">
          <div className="text-xs font-mono text-cyan-300">{t.alphaCardLabel}</div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-bold text-cyan-300 tabular-nums">
            {latestPoint.alphaSpread >= 0 ? '+' : ''}
            {latestPoint.alphaSpread.toFixed(2)}%
          </div>
          <div className="mt-1.5 text-xs text-slate-400">{t.alphaCardSub}</div>
        </div>
      </div>

      {/* 5-Column Daily Benchmark Inspector Bar */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-xl bg-[#06080f] border border-white/8 p-4">
        <div>
          <div className="text-[11px] font-mono uppercase text-slate-500">{t.selectedDate}</div>
          <div className="mt-1 text-sm sm:text-base font-mono font-semibold text-white">
            {formatShortDate(activePoint.date, lang)}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-slate-500">{t.btcPrice}</div>
          <div className="mt-1 text-base sm:text-lg font-mono font-semibold text-white tabular-nums">
            ${activePoint.btcPrice.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-slate-500">{t.btcReturn}</div>
          <div
            className={`mt-1 text-base sm:text-lg font-mono font-bold tabular-nums inline-flex items-center gap-0.5 ${
              activePoint.btcRoi >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {activePoint.btcRoi >= 0 ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            {activePoint.btcRoi >= 0 ? '+' : ''}
            {activePoint.btcRoi.toFixed(2)}%
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-slate-500">{t.kronosReturn}</div>
          <div className="mt-1 text-base sm:text-lg font-mono font-bold text-emerald-400 tabular-nums">
            {activePoint.kronosRoi >= 0 ? '+' : ''}
            {activePoint.kronosRoi.toFixed(2)}%
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-slate-500">{t.alphaSpread}</div>
          <div className="mt-1 text-base sm:text-lg font-mono font-bold text-cyan-300 tabular-nums">
            {activePoint.alphaSpread >= 0 ? '+' : ''}
            {activePoint.alphaSpread.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Dual-Line Equity Comparison SVG */}
      <div className="mt-5 w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[640px] h-auto select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="benchKronosGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="benchBtcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#fb7185" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {yTicks.map((tick, i) => {
            const y = getY(tick);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="4 4"
                />
                <text x={padLeft - 10} y={y + 4} textAnchor="end" className="fill-slate-500 text-[10.5px] font-mono">
                  {tick >= 0 ? `+${Math.round(tick)}%` : `${Math.round(tick)}%`}
                </text>
              </g>
            );
          })}

          {/* 0% Common Baseline */}
          <line
            x1={padLeft}
            y1={yZero}
            x2={width - padRight}
            y2={yZero}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />

          {/* Area fills + Curves */}
          <path d={btcAreaPath} fill="url(#benchBtcGrad)" />
          <path d={kronosAreaPath} fill="url(#benchKronosGrad)" />
          <path d={btcLinePath} fill="none" stroke="#fb7185" strokeWidth="2.1" strokeLinejoin="round" />
          <path d={kronosLinePath} fill="none" stroke="#10b981" strokeWidth="2.6" strokeLinejoin="round" />

          {/* Live Launch Boundary Marker (Dec 4, 2026) */}
          {boundaryX !== null && (
            <g pointerEvents="none">
              <line
                x1={boundaryX}
                y1={padTop}
                x2={boundaryX}
                y2={padTop + plotH}
                stroke="rgba(34,211,238,0.5)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <rect
                x={Math.min(width - padRight - 142, Math.max(padLeft, boundaryX - 71))}
                y={6}
                width={142}
                height={18}
                rx={5}
                fill="rgba(8,51,68,0.9)"
                stroke="rgba(34,211,238,0.45)"
                strokeWidth="1"
              />
              <text
                x={Math.min(width - padRight - 71, Math.max(padLeft + 71, boundaryX))}
                y={18}
                textAnchor="middle"
                className="fill-cyan-300 text-[9.5px] font-mono font-semibold tracking-wider"
              >
                {tCurve.liveTransition}
              </text>
            </g>
          )}

          {/* Crosshair & Active Dual Points */}
          {series.length > 0 && (
            <g pointerEvents="none">
              <line
                x1={getX(activeIdx)}
                y1={padTop}
                x2={getX(activeIdx)}
                y2={padTop + plotH}
                stroke="rgba(56,189,248,0.45)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <circle
                cx={getX(activeIdx)}
                cy={getY(activePoint.btcRoi)}
                r="5"
                className="fill-rose-400 stroke-[#06080f] stroke-2"
              />
              <circle
                cx={getX(activeIdx)}
                cy={getY(activePoint.kronosRoi)}
                r="5.5"
                className="fill-emerald-400 stroke-[#06080f] stroke-2"
              />
            </g>
          )}

          {/* Smooth 60fps full-plot scrub hit area */}
          <rect
            x={padLeft}
            y={padTop}
            width={plotW}
            height={plotH + 20}
            fill="transparent"
            className="cursor-crosshair"
            onMouseMove={handlePlotMouseMove}
            onClick={handlePlotMouseMove}
          />

          {xLabelIndices.map((idx, k) => {
            const pt = series[idx];
            if (!pt) return null;
            return (
              <text
                key={`${idx}-${k}`}
                x={getX(idx)}
                y={height - 10}
                textAnchor="middle"
                className="fill-slate-500 text-[10.5px] font-mono"
              >
                {formatAxisDate(pt.date, lang)}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>{t.hoverHint}</span>
        <span>BINANCE BTC/USDT 1D · {series.length}D LIVE SERIES</span>
      </div>
    </div>
  );
}
