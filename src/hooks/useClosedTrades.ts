import { useEffect, useState } from 'react';
import { CLOSED_TRADES, LIVE_TRACK_SUMMARY, type ClosedTradePoint } from '../data/closedTrades';

const DEFAULT_LIVE_TRADES_URL =
  'https://raw.githubusercontent.com/yawuztas/kronos-ai/live-data/live-trades.json';

export interface LiveFeedSummary {
  launchDateIso: string;
  liveStartDate: string;
  closedTrades: number;
  backtestTradesCount: number;
  liveTradesCount: number;
  openTradesCount: number;
  wins: number;
  losses: number;
  winRate: number;
  cumulativeRoi: number;
  startingBalance: number;
  endingBalance: number;
  maxDrawdownPct: number;
  profitFactor: number;
  sharpeRatio: number;
  monthlyCompoundRate: number;
  syncedAt: string;
  leadTraderUrl: string;
  isLiveSynced: boolean;
}

interface LiveTradesPayload {
  meta?: {
    syncedAt?: string;
    launchDateIso?: string;
    liveStartDate?: string;
    backtestTradesCount?: number;
    liveTradesCount?: number;
    openTradesCount?: number;
    leadTraderUrl?: string;
    sharpeRatio?: number;
  };
  trades?: ClosedTradePoint[];
}

function computeSummary(
  trades: ClosedTradePoint[],
  meta?: LiveTradesPayload['meta'],
  isLiveSynced = false
): LiveFeedSummary {
  const liveStartDate = meta?.liveStartDate ?? LIVE_TRACK_SUMMARY.liveStartDate ?? '2026-12-04';

  if (!trades.length) {
    return {
      ...LIVE_TRACK_SUMMARY,
      liveStartDate,
      backtestTradesCount: meta?.backtestTradesCount ?? LIVE_TRACK_SUMMARY.closedTrades,
      liveTradesCount: meta?.liveTradesCount ?? 0,
      openTradesCount: meta?.openTradesCount ?? 0,
      syncedAt: meta?.syncedAt ?? new Date().toISOString(),
      leadTraderUrl: meta?.leadTraderUrl ?? 'https://www.binance.com/en/copy-trading',
      isLiveSynced,
    };
  }

  let peak = 1000.0;
  let maxDd = 0;
  let wins = 0;
  let losses = 0;
  let grossWin = 0;
  let grossLoss = 0;
  let inferredLiveCount = 0;
  let inferredBtCount = 0;

  for (const t of trades) {
    if (t.bal > peak) peak = t.bal;
    const dd = peak > 0 ? ((peak - t.bal) / peak) * 100 : 0;
    if (dd > maxDd) maxDd = dd;
    if (t.pnlUsd > 0) {
      wins += 1;
      grossWin += t.pnlUsd;
    } else {
      losses += 1;
      grossLoss += Math.abs(t.pnlUsd);
    }
    if (t.source === 'live') inferredLiveCount += 1;
    else inferredBtCount += 1;
  }

  const last = trades[trades.length - 1];
  const winRate = Number(((wins / trades.length) * 100).toFixed(1));
  const profitFactor =
    grossLoss > 0 ? Number((grossWin / grossLoss).toFixed(2)) : LIVE_TRACK_SUMMARY.profitFactor;
  const maxDrawdownPct = Number(maxDd.toFixed(2));

  const launchDateIso = meta?.launchDateIso ?? LIVE_TRACK_SUMMARY.launchDateIso;
  const startMs = new Date(launchDateIso).getTime();
  const syncedMs = meta?.syncedAt ? new Date(meta.syncedAt).getTime() : 0;
  const lastTradeMs = new Date(last.date).getTime();
  const endMs = Math.max(lastTradeMs, Number.isFinite(syncedMs) ? syncedMs : 0);
  const monthsElapsed = Math.max(1, (endMs - startMs) / (1000 * 60 * 60 * 24 * 30.4375));
  const totalMultiple = Math.max(1.01, last.bal / 1000.0);
  const monthlyCompoundRate = Math.pow(totalMultiple, 1 / monthsElapsed) - 1;

  return {
    launchDateIso,
    liveStartDate,
    closedTrades: trades.length,
    backtestTradesCount: meta?.backtestTradesCount ?? inferredBtCount,
    liveTradesCount: meta?.liveTradesCount ?? inferredLiveCount,
    openTradesCount: meta?.openTradesCount ?? 0,
    wins,
    losses,
    winRate,
    cumulativeRoi: last.roi,
    startingBalance: 1000.0,
    endingBalance: last.bal,
    maxDrawdownPct,
    profitFactor,
    sharpeRatio: meta?.sharpeRatio ?? LIVE_TRACK_SUMMARY.sharpeRatio,
    monthlyCompoundRate,
    syncedAt: meta?.syncedAt ?? new Date().toISOString(),
    leadTraderUrl: meta?.leadTraderUrl ?? 'https://www.binance.com/en/copy-trading',
    isLiveSynced,
  };
}

export function useClosedTrades() {
  const [trades, setTrades] = useState<ClosedTradePoint[]>(CLOSED_TRADES);
  const [summary, setSummary] = useState<LiveFeedSummary>(() =>
    computeSummary(CLOSED_TRADES, undefined, false)
  );

  useEffect(() => {
    let cancelled = false;
    const primaryEndpoint =
      (import.meta.env.VITE_LIVE_TRADES_URL as string | undefined) || DEFAULT_LIVE_TRADES_URL;

    async function tryFetch(url: string): Promise<LiveTradesPayload | null> {
      try {
        const sep = url.includes('?') ? '&' : '?';
        const res = await fetch(`${url}${sep}t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return null;
        const payload = (await res.json()) as LiveTradesPayload;
        if (!Array.isArray(payload.trades) || payload.trades.length === 0) return null;
        return payload;
      } catch {
        return null;
      }
    }

    async function syncFeed() {
      const remotePayload = await tryFetch(primaryEndpoint);
      if (cancelled) return;
      if (remotePayload && remotePayload.trades) {
        setTrades(remotePayload.trades);
        setSummary(computeSummary(remotePayload.trades, remotePayload.meta, true));
        return;
      }

      const localPayload = await tryFetch('/live-trades.json');
      if (cancelled) return;
      if (localPayload && localPayload.trades) {
        setTrades(localPayload.trades);
        setSummary(computeSummary(localPayload.trades, localPayload.meta, false));
      }
    }

    syncFeed();
    const timer = setInterval(syncFeed, 60000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return { trades, summary };
}
