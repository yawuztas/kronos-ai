import { useEffect, useState } from 'react';

const DEFAULT_DAILY_BRIEF_URL =
  'https://raw.githubusercontent.com/yawuztas/kronos-ai/live-data/daily-brief.json';

export type BriefSentiment = 'BULLISH' | 'NEUTRAL' | 'CAUTIOUS' | 'STRESS';
export type TakeawayImpact = 'BULLISH' | 'BEARISH' | 'NEUTRAL';

export interface DailyBriefTakeaway {
  title: string;
  detail: string;
  impact: TakeawayImpact;
  sourceName: string;
  sourceUrl: string;
}

export interface LocalizedBrief {
  headline: string;
  executiveSummary: string;
  macroWatch: string;
  keyTakeaways: DailyBriefTakeaway[];
}

export interface DailyHeadlineItem {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  snippet: string;
}

export interface DailyBriefPayload {
  meta: {
    updatedAt: string;
    date: string;
    aiGenerated: boolean;
    model: string;
    sources: string[];
    cadence: string;
  };
  btc24h: {
    price: number;
    change24hPct: number;
    high24h: number;
    low24h: number;
  };
  sentiment: BriefSentiment;
  sentimentScore: number;
  briefs: {
    en: LocalizedBrief;
    tr: LocalizedBrief;
    zh: LocalizedBrief;
  };
  headlines: DailyHeadlineItem[];
}

export function useDailyBrief() {
  const [brief, setBrief] = useState<DailyBriefPayload | null>(null);
  const [isRemoteSynced, setIsRemoteSynced] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;
    const primaryUrl =
      (import.meta.env.VITE_DAILY_BRIEF_URL as string | undefined) || DEFAULT_DAILY_BRIEF_URL;

    async function tryFetch(url: string): Promise<DailyBriefPayload | null> {
      try {
        const sep = url.includes('?') ? '&' : '?';
        const res = await fetch(`${url}${sep}t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = (await res.json()) as DailyBriefPayload;
        if (!data || !data.briefs || !Array.isArray(data.headlines)) return null;
        return data;
      } catch {
        return null;
      }
    }

    async function loadBrief() {
      const remoteData = await tryFetch(primaryUrl);
      if (cancelled) return;
      if (remoteData) {
        setBrief(remoteData);
        setIsRemoteSynced(true);
        setLoading(false);
        return;
      }

      const localData = await tryFetch('/daily-brief.json');
      if (cancelled) return;
      if (localData) {
        setBrief(localData);
        setIsRemoteSynced(false);
      }
      setLoading(false);
    }

    loadBrief();
    const timer = setInterval(loadBrief, 300000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return { brief, isRemoteSynced, loading };
}
