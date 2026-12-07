export type Lang = 'en' | 'tr' | 'zh';

export interface Dictionary {
  nav: {
    badge: string;
    home: string;
    performance: string;
    technology: string;
    news: string;
    invest: string;
    cta: string;
  };
  home: {
    pill: string;
    headlineTop: string;
    headlineAccent: string;
    codeLine: string;
    subline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    patienceNote: string;
    newsInvite: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
    };
    networkTitle: string;
    networkSub: string;
    coreSubLabel: string;
    trustStrip: {
      liveLabel: string;
      agentsLabel: string;
      rdLabel: string;
      custodyLabel: string;
    };
  };
  pageHeaders: {
    perfTitle: string;
    perfSub: string;
    techTitle: string;
    techSub: string;
    investTitle: string;
    investSub: string;
    nextToPerf: string;
    nextToTech: string;
    nextToNews: string;
    nextToInvest: string;
    backToHome: string;
  };
  hero: {
    pill: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    kpiRoiLabel: string;
    kpiRoiSub: string;
    kpiWinLabel: string;
    kpiWinSub: string;
    kpiDdLabel: string;
    kpiDdSub: string;
    kpiPfLabel: string;
    kpiPfSub: string;
    leadCardTitle: string;
    leadCardRole: string;
    leadCardLive: string;
    leadCardSince: string;
    leadCardArch: string;
    leadCardArchVal: string;
    leadCardScoreLabel: string;
    leadCardShield: string;
    leadCardSync: string;
  };
  engineering: {
    eyebrow: string;
    title: string;
    subtitle: string;
    milestones: Array<{
      metric: string;
      label: string;
      desc: string;
    }>;
  };
  curve: {
    title: string;
    badge: string;
    syncLive: string;
    subtitle: string;
    allLabel: string;
    selectedTrade: string;
    cumulativeRoi: string;
    portfolioVal: string;
    tradeResult: string;
    totalClosed: string;
    winRate: string;
    hoverHint: string;
    startPoint: string;
    liveTransition: string;
    sourceBacktest: string;
    sourceLive: string;
    liveStandby: string;
    liveActiveTag: string;
    syncedLabel: string;
    patienceTitle: string;
    patienceBody: string;
  };
  benchmark: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveConnected: string;
    liveReference: string;
    btcCardLabel: string;
    kronosCardLabel: string;
    alphaCardLabel: string;
    alphaCardSub: string;
    selectedDate: string;
    btcPrice: string;
    btcReturn: string;
    kronosReturn: string;
    alphaSpread: string;
    hoverHint: string;
    legendKronos: string;
    legendBtc: string;
    baseCapitalNote: string;
  };
  agents: {
    eyebrow: string;
    title: string;
    subtitle: string;
    orchestratorLabel: string;
    orchestratorTitle: string;
    orchestratorDesc: string;
    syncedBadge: string;
    sealedBadge: string;
    busLabel: string;
    auditLive: string;
    governanceSteps: Array<{
      step: string;
      label: string;
      detail: string;
    }>;
    list: Array<{
      code: string;
      role: string;
      title: string;
      desc: string;
      highlight: string;
    }>;
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    depositLabel: string;
    horizonLabel: string;
    horizons: Array<{ months: number; label: string }>;
    modeLabel: string;
    modes: Array<{ id: 'base' | 'conservative'; name: string; desc: string; factor: number }>;
    estBalance: string;
    estProfit: string;
    avgMonthly: string;
    histMaxDd: string;
    deskBadge: string;
    deskTitle: string;
    deskDesc: string;
    deskStats: Array<{ label: string; value: string }>;
    deskCtaPrimary: string;
    deskCtaSecondary: string;
    deskFootnote: string;
  };
  copyModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    settings: Array<{ label: string; value: string; note: string }>;
    stepsHeading: string;
    steps: string[];
    primaryBtn: string;
    secondaryBtn: string;
    custodyNote: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ q: string; a: string }>;
    formTitle: string;
    formDesc: string;
    namePlaceholder: string;
    contactPlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
    sentTitle: string;
    sentDesc: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    disclaimer: string;
  };
  newsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    freeBadge: string;
    aiBadge: string;
    rssBadge: string;
    updatedLabel: string;
    btc24hLabel: string;
    sentimentLabel: string;
    cadenceLabel: string;
    cadenceValue: string;
    executiveTitle: string;
    macroWatchLabel: string;
    takeawaysTitle: string;
    headlinesTitle: string;
    readSource: string;
    sentimentLabels: {
      BULLISH: string;
      NEUTRAL: string;
      CAUTIOUS: string;
      STRESS: string;
    };
    impactLabels: {
      BULLISH: string;
      BEARISH: string;
      NEUTRAL: string;
    };
    promoTitle: string;
    promoDesc: string;
    promoPerfBtn: string;
    promoCopyBtn: string;
    disclaimer: string;
    loadingText: string;
  };
}

export const TRANSLATIONS: Record<Lang, Dictionary> = {
  en: {
    nav: {
      badge: 'MULTI-AGENT QUANT AI',
      home: 'Home',
      performance: 'Performance',
      technology: 'Technology',
      news: 'Daily Brief',
      invest: 'Invest & Q&A',
      cta: 'Start Copy Trading',
    },
    home: {
      pill: 'LIVE ON BINANCE FUTURES · 5 AUTONOMOUS AI AGENTS',
      headlineTop: 'Maximum Efficiency. Minimum Risk.',
      headlineAccent: 'Engineered Autonomous Alpha.',
      codeLine: '// agents[5].sync() · emotion = 0.00 · risk_shield = ARMED',
      subline:
        'While human traders panic, hesitate, and chase noise, five autonomous AI agents read the market in cold silence — hunting trends, harvesting range liquidity, and locking profits around the clock.',
      ctaPrimary: 'Start Copy Trading',
      ctaSecondary: 'Explore Live Performance',
      patienceNote:
        'Discipline Note: Not an instant scalping bot. KRONOS AI can stay patiently in cash for days or weeks between high-conviction setups — allow at least 1 month (30+ days) to evaluate true performance.',
      newsInvite: {
        badge: 'FREE · DAILY AI BRIEF',
        title: 'Free Daily Bitcoin News Analysis & AI Market Commentary',
        desc: 'Read our MACRO_PULSE agent’s daily curated BTC briefings and market outlook — 100% free.',
        cta: 'Read Free Brief',
      },
      networkTitle: '5-AGENT NEURAL CORE',
      networkSub: 'LIVE SYNCHRONIZED EXECUTION',
      coreSubLabel: 'LIVE CORE',
      trustStrip: {
        liveLabel: 'Live on Binance Futures',
        agentsLabel: '5 Autonomous AI Agents',
        rdLabel: '6+ Months Verified R&D',
        custodyLabel: '100% Non-Custodial',
      },
    },
    pageHeaders: {
      perfTitle: 'Live Performance & Real-Time Market Map',
      perfSub: 'Realized closed-trade equity curve since Feb 14, 2026 paired with live Binance prices and winning AI entries.',
      techTitle: 'Sealed Multi-Agent Architecture & Meta-Orchestration',
      techSub:
        'How the central KRONOS AI meta-agent governs five independent intelligence units through continuous cross-auditing, strict veto discipline, and zero-emotion execution.',
      investTitle: 'Earnings Estimator, Copy Setup & Investor Q&A',
      investSub: 'Project your portfolio growth, review recommended non-custodial copy settings, or ask the engineering desk directly.',
      nextToPerf: 'Next: Live Performance & Charts',
      nextToTech: 'Next: 5-Agent AI & R&D Process',
      nextToNews: 'Next: Free Daily Bitcoin Brief',
      nextToInvest: 'Next: Earnings Calculator & Q&A',
      backToHome: 'Back to Overview',
    },
    hero: {
      pill: 'LIVE CLOSED-TRADE TRACK · ACTIVE SINCE FEB 14, 2026',
      title: 'Maximum Efficiency. Minimum Risk. Engineered Autonomous Alpha.',
      subtitle:
        'Built with pure engineering discipline: extract the highest risk-adjusted return at the lowest possible cost and drawdown. Powered by a 5-agent AI architecture, validated through 6+ months of strict dry-run resets, Vibe-Trading simulation engines, and Kronos interpretive intelligence.',
      ctaPrimary: 'Start Copy Trading',
      ctaSecondary: 'Explore Live Equity',
      kpiRoiLabel: 'Cumulative ROI',
      kpiRoiSub: 'Since Feb 14, 2026',
      kpiWinLabel: 'Win Rate',
      kpiWinSub: 'Closed Trades',
      kpiDdLabel: 'Max Drawdown',
      kpiDdSub: '3-Day Recovery',
      kpiPfLabel: 'Profit Factor',
      kpiPfSub: 'Sharpe 3.65 · Bi-Directional',
      leadCardTitle: 'KRONOS AI · Quant Engine',
      leadCardRole: '5-Agent Autonomous Futures Core',
      leadCardLive: 'LIVE TELEMETRY',
      leadCardSince: 'Live Track Since Feb 14, 2026',
      leadCardArch: 'Architecture',
      leadCardArchVal: '5-Agent Multi-Regime Swarm',
      leadCardScoreLabel: 'Live AI Consensus Score',
      leadCardShield: 'Aegis Risk Shield',
      leadCardSync: 'Read-Only Feed Sync',
    },
    engineering: {
      eyebrow: 'R&D, TRAINING & VALIDATION PROTOCOL',
      title: 'Extended Training, Relentless Trials & Zero-Tolerance Verification.',
      subtitle:
        'Institutional quantitative engineering follows one rule: sustainable efficiency, measured risk, and zero assumptions. KRONOS AI matured over nearly a full year of continuous R&D, parallel candidate training, and prolonged live-market dry runs. Every time a new defensive safeguard or neural layer was added, the validation clock was reset to zero and re-proven under real market flow to eliminate curve-fitting.',
      milestones: [
        {
          metric: '~1 Year',
          label: 'Extended Multi-Cycle Training & Trials',
          desc: 'Dozens of candidate architectures were stress-tested across shifting market cycles, volatility shocks, and quiet regimes; only the proven core survived into production.',
        },
        {
          metric: 'Zero Overfit',
          label: 'Reset-on-Change Validation Discipline',
          desc: 'Every upgrade to the core architecture or safety shields restarted forward observation from scratch — re-proving stability strictly on unseen live data.',
        },
        {
          metric: '100% Autonomous',
          label: 'Meta-Agent Supervision & 24/7 Control',
          desc: 'A closed-loop multi-agent ecosystem completely insulated from human hesitation, fatigue, and emotional impulse under constant central supervision.',
        },
      ],
    },
    curve: {
      title: 'Live Closed-Trades Performance Curve',
      badge: 'CLOSED TRADES · SINCE FEB 14, 2026',
      syncLive: 'READ-ONLY AUTO SYNC',
      subtitle:
        'Realized performance plotted strictly across closed trades. Hover or tap anywhere along the curve to inspect individual closed positions.',
      allLabel: 'ALL (Feb 14)',
      selectedTrade: 'Selected Closed Trade',
      cumulativeRoi: 'Cumulative ROI',
      portfolioVal: 'Equity ($1,000 Base)',
      tradeResult: 'Trade Return',
      totalClosed: 'Closed Trades',
      winRate: 'Period Win Rate',
      hoverHint: 'Hover along the curve to inspect every closed trade',
      startPoint: 'Launch · Feb 14, 2026',
      liveTransition: 'LIVE LAUNCH · DEC 4',
      sourceBacktest: 'DRY RUN',
      sourceLive: 'LIVE · BINANCE',
      liveStandby: 'Live Monitoring · Awaiting Next Signal',
      liveActiveTag: 'LIVE',
      syncedLabel: 'Synced',
      patienceTitle: 'PATIENCE & HORIZON DISCIPLINE · NOT AN INSTANT SCALPING BOT',
      patienceBody:
        'KRONOS AI never forces random hourly trades. During noisy or high-risk markets it deliberately sits in cash for extended periods to protect capital — keep copy trading active for at least 1 month (30+ days) to capture its full compounding edge.',
    },
    benchmark: {
      eyebrow: 'LIVE MARKET BENCHMARK · KRONOS AI vs. BITCOIN',
      title: 'Market-Agnostic Alpha. Win While the Crowd Loses.',
      subtitle:
        'Bull, bear, or sideways — compare realized KRONOS AI equity against live Binance BTC/USDT from the exact same 0% baseline since Feb 14, 2026.',
      liveConnected: 'LIVE BINANCE 1D FEED',
      liveReference: 'REFERENCE FEED',
      btcCardLabel: 'BTC/USDT (Buy & Hold)',
      kronosCardLabel: 'KRONOS AI (Dual-Regime)',
      alphaCardLabel: 'AI Alpha Spread',
      alphaCardSub: 'Net outperformance vs. BTC since Feb 14, 2026',
      selectedDate: 'Selected Date',
      btcPrice: 'BTC/USDT Price',
      btcReturn: 'BTC Return',
      kronosReturn: 'KRONOS AI Return',
      alphaSpread: 'Alpha Spread',
      hoverHint: 'Hover along the chart to inspect any day’s live BTC price vs. KRONOS AI return',
      legendKronos: 'KRONOS AI',
      legendBtc: 'BTC/USDT',
      baseCapitalNote: '$1,000 Base',
    },
    agents: {
      eyebrow: 'SEALED MULTI-AGENT ARCHITECTURE',
      title: 'No Single Signal Acts Alone. Five Units Under One Supreme Core.',
      subtitle:
        'Unlike transparent scripts or single-indicator bots, KRONOS AI operates as an isolated institutional ecosystem. Five specialized agents analyze distinct dimensions in parallel while remaining strictly subordinate to central executive governance.',
      orchestratorLabel: 'KRONOS AI · SUPREME META-AGENT ORCHESTRATOR',
      orchestratorTitle: 'Central Command, Cross-Audit & Execution Authority',
      orchestratorDesc:
        'No subordinate module can enter or exit capital unilaterally. Every autonomous unit streams continuous telemetry into the sealed KRONOS AI core, where conflicting impulses are suppressed, risk thresholds are verified, and action is authorized only upon multi-layer consensus.',
      syncedBadge: '5 UNITS · SUPERVISED',
      sealedBadge: 'PROPRIETARY BLACK-BOX',
      busLabel: 'ENCRYPTED COMMAND BUS',
      auditLive: 'SUPERVISING',
      governanceSteps: [
        {
          step: '01 · OBSERVATION',
          label: 'Multi-Dimensional Signal Synthesis',
          detail: 'Parallel units evaluate market structure, liquidity depth, and external context without exposing internal logic.',
        },
        {
          step: '02 · CROSS-AUDIT',
          label: 'Independent Veto & Consensus',
          detail: 'Autonomous defensive layers cross-examine every candidate setup and freeze execution on structural stress.',
        },
        {
          step: '03 · EXECUTION',
          label: 'Zero-Emotion Autonomous Protocol',
          detail: 'Only fully cleared setups reach Binance Futures with dynamically budgeted risk and continuous oversight.',
        },
      ],
      list: [
        {
          code: 'NODE 01 · ALPHA_CORE',
          role: 'Directional Intelligence Layer',
          title: 'Autonomous Signal Synthesis',
          desc: 'Filters market noise through proprietary multi-stage models to isolate high-asymmetry directional opportunities. Remains silent in low-conviction environments and never deploys without central core clearance.',
          highlight: 'Proprietary Core · Continuous Calibration',
        },
        {
          code: 'NODE 02 · EQUILIBRIUM_AI',
          role: 'Adaptive Regime Layer',
          title: 'Dynamic Regime Adaptation',
          desc: 'Monitors real-time structural transitions across expansion, compression, and turbulence — silently reshaping KRONOS AI’s execution cadence without exposing internal logic.',
          highlight: 'Autonomous Phase Shift · Signal Isolation',
        },
        {
          code: 'NODE 03 · AEGIS_VETO',
          role: 'Independent Protection Protocol',
          title: 'Supreme Veto & Shield Agent',
          desc: 'Operates completely independent of profit-seeking modules. Holds sovereign authority to block new entries or neutralize exposure the instant systemic anomalies or tail risks emerge.',
          highlight: 'Independent Veto Power · Zero-Compromise Shield',
        },
        {
          code: 'NODE 04 · CAPITAL_GOVERNOR',
          role: 'Institutional Capital Governance',
          title: 'Autonomous Capital Governance',
          desc: 'Evaluates portfolio heat through an institutional risk-desk lens, calibrating exposure and protection boundaries dynamically from the central core’s live confidence matrix.',
          highlight: 'Dynamic Risk Budget · Institutional Discipline',
        },
        {
          code: 'NODE 05 · MACRO_PULSE',
          role: 'Global Context Layer',
          title: 'Global Context & Catalyst Agent',
          desc: 'Looks beyond raw price charts by continuously parsing global macro developments and external catalysts, delivering proactive defensive intelligence directly to the KRONOS AI core.',
          highlight: '24/7 Global Telemetry · Proactive Defense',
        },
      ],
    },
    calculator: {
      eyebrow: 'COMPOUNDING EARNINGS ESTIMATOR',
      title: 'Estimate Your Portfolio Growth & Monthly Yield',
      subtitle:
        'Adjust your capital and horizon to see projected compounded portfolio value and average monthly earnings based on realized closed-trade performance since Feb 14, 2026.',
      depositLabel: 'Allocated Capital',
      horizonLabel: 'Time Horizon',
      horizons: [
        { months: 3, label: '3 Months' },
        { months: 6, label: '6 Months' },
        { months: 12, label: '1 Year' },
      ],
      modeLabel: 'Risk Profile',
      modes: [
        {
          id: 'base',
          name: 'Standard (1.0x)',
          desc: 'Full realized pace (~{rate}%/mo compounded)',
          factor: 1.0,
        },
        {
          id: 'conservative',
          name: 'Conservative (0.65x)',
          desc: 'Reduced volatility sizing (~{rate}%/mo compounded)',
          factor: 0.65,
        },
      ],
      estBalance: 'Projected Portfolio',
      estProfit: 'Estimated Net Profit',
      avgMonthly: 'Avg. Monthly Earnings',
      histMaxDd: 'Historical Max DD',
      deskBadge: 'LIVE TRACKING & EXECUTION DESK',
      deskTitle: 'Verified Strategy Ledger & Copy Guide',
      deskDesc:
        'Review real-time closed-trade telemetry, inspect recommended Binance Copy Trading settings, or message our engineering desk directly.',
      deskStats: [
        { label: 'Active Tracking Since', value: 'Feb 14, 2026' },
        { label: 'Active Autonomous Agents', value: '5 Synchronized Units' },
        { label: 'Recommended Copy Mode', value: 'Fixed Ratio · Isolated' },
        { label: 'Data Sync Protocol', value: 'Read-Only Live JSON' },
      ],
      deskCtaPrimary: 'Open 30s Copy Guide & Binance Link',
      deskCtaSecondary: 'Ask the Engineering Desk',
      deskFootnote: '100% Non-Custodial · Zero withdrawal access · Stop anytime',
    },
    copyModal: {
      eyebrow: '30-SECOND BINANCE COPY SETUP GUIDE',
      title: 'Recommended Copy Trading Parameters',
      subtitle:
        'To mirror the 5-agent risk profile accurately without premature stop-outs or missed partial exits, apply these exact settings on Binance Futures Copy Trading.',
      settings: [
        {
          label: 'Copy Mode (Critical)',
          value: 'Fixed Ratio',
          note: 'Preserves exact proportional allocation across all autonomous modules. Avoid Fixed Amount.',
        },
        {
          label: 'Recommended Capital',
          value: '$500+ ($1,000 Optimal)',
          note: 'Ensures Binance minimum order thresholds execute smoothly across staged autonomous exits.',
        },
        {
          label: 'Optional Stop-Loss Cap',
          value: '20% – 25%',
          note: 'Sits comfortably above historical realized drawdowns so routine volatility does not interrupt compounding.',
        },
        {
          label: 'Margin & Leverage',
          value: 'Isolated · Auto-Mirror',
          note: 'Keep automatic mirroring enabled so CAPITAL_GOVERNOR calibrates risk dynamically without manual overrides.',
        },
      ],
      stepsHeading: 'Quick Setup Checklist (30 Seconds)',
      steps: [
        'Open the KRONOS AI Lead Trader profile on Binance Futures Copy Trading.',
        'Click "Copy", choose "Fixed Ratio", and allocate your preferred USDT amount.',
        'Keep "Isolated Margin" mirrored automatically and confirm — you can pause or stop in one click anytime.',
      ],
      primaryBtn: 'Go to Binance Lead Trader Profile',
      secondaryBtn: 'Have a Question First?',
      custodyNote: '100% Non-Custodial · Your funds never leave your own Binance account',
    },
    faq: {
      eyebrow: 'INVESTOR TRUST & DIRECT INQUIRIES',
      title: 'Frequently Asked Questions',
      subtitle:
        'Clear answers to the most important questions global investors ask before allocating capital — plus a direct line to the engineering desk.',
      items: [
        {
          q: 'Do you have withdrawal access to my funds?',
          a: 'Never. Through Binance Copy Trading, your USDT stays 100% inside your own Binance account at all times. Lead Traders have zero custody and zero withdrawal permissions.',
        },
        {
          q: 'What is the minimum USDT required to copy effectively?',
          a: 'While Binance supports smaller test amounts, we recommend at least $500 USDT (and ideally $1,000+ USDT) in Fixed Ratio mode so that multi-slot entries and 50% staged take-profits mirror accurately without hitting exchange minimum notional limits.',
        },
        {
          q: 'How does profit sharing work?',
          a: 'Profit sharing is settled natively and transparently by Binance using the High-Water Mark principle (standard 10% share of realized net profit only). You pay zero performance fee during drawdown or break-even periods.',
        },
        {
          q: 'Can I pause or stop copying anytime?',
          a: 'Yes. You remain in complete control 24/7. You can stop copying, adjust your allocation, or close mirrored positions directly inside Binance with a single click — zero lock-up period.',
        },
        {
          q: 'How does the 5-agent architecture protect against market crashes?',
          a: 'Unlike single-script bots, Agent 03 (Aegis Shield) and Agent 05 (Sentiment Radar) independently monitor systemic BTC stress, sudden drops, and macro catalysts — overriding entries or exiting vulnerable positions before cascading liquidations occur.',
        },
      ],
      formTitle: 'Have a Specific Question?',
      formDesc: 'Write directly to the engineering desk — we reply promptly with technical or onboarding details.',
      namePlaceholder: 'Your name',
      contactPlaceholder: 'Email or preferred handle',
      messagePlaceholder: 'Ask anything about KRONOS AI, risk settings, or copy setup...',
      submitBtn: 'Send Inquiry',
      sentTitle: 'Inquiry Received',
      sentDesc: 'Thank you. Your message has been logged for our engineering desk — we will reply shortly.',
      sendAnother: 'Send Another Question',
    },
    footer: {
      tagline: 'Engineered 5-Agent Hybrid Quantitative Intelligence · Maximum Efficiency, Minimum Risk',
      disclaimer:
        'Risk Disclosure: Cryptocurrency futures trading involves substantial risk of loss. KRONOS AI operates live and autonomously on Binance Futures; historical and live execution records do not guarantee future results. Trade only with capital you can afford to risk.',
    },
    newsPage: {
      eyebrow: 'NODE 05 · MACRO_PULSE INTELLIGENCE',
      title: 'Daily Bitcoin & Macro News Brief',
      subtitle:
        'Free daily market commentary and curated Bitcoin intelligence compiled automatically by our MACRO_PULSE news agent across top crypto wires.',
      freeBadge: '100% FREE DAILY BRIEF',
      aiBadge: 'GEMINI AI SYNTHESIS',
      rssBadge: 'LIVE RSS WIRE',
      updatedLabel: 'Last Sync',
      btc24hLabel: 'BTC/USDT 24h Pulse',
      sentimentLabel: 'Market Tone Score',
      cadenceLabel: 'Publication Schedule & Sources',
      cadenceValue: 'CoinDesk · Cointelegraph · Decrypt',
      executiveTitle: 'Executive Market Commentary',
      macroWatchLabel: 'MACRO_PULSE 24h Watch',
      takeawaysTitle: 'Key Curated Takeaways',
      headlinesTitle: 'Latest Bitcoin & Macro Dispatches',
      readSource: 'Read Source',
      sentimentLabels: {
        BULLISH: 'CONSTRUCTIVE',
        NEUTRAL: 'BALANCED',
        CAUTIOUS: 'CAUTIOUS',
        STRESS: 'HIGH STRESS',
      },
      impactLabels: {
        BULLISH: 'BULLISH',
        BEARISH: 'RISK-OFF',
        NEUTRAL: 'NEUTRAL',
      },
      promoTitle: 'Automated Intelligence Backed by Autonomous Execution',
      promoDesc:
        'MACRO_PULSE monitors global market narratives around the clock as part of our 5-agent KRONOS AI architecture. Inspect our live realized equity curve anytime.',
      promoPerfBtn: 'Explore Live Performance',
      promoCopyBtn: 'Start Copy Trading',
      disclaimer:
        'Informational Market Brief: Curated from public news wires and automated AI synthesis for educational context only — not personalized financial or investment advice.',
      loadingText: 'Synchronizing latest Bitcoin intelligence...',
    },
  },

  tr: {
    nav: {
      badge: 'ÇOKLU-AJAN QUANT AI',
      home: 'Ana Sayfa',
      performance: 'Performans',
      technology: 'Teknoloji',
      news: 'Günlük Bülten',
      invest: 'Kazanç & SSS',
      cta: 'Start Copy Trading',
    },
    home: {
      pill: 'BİNANCE FUTURES’TA CANLI · 5 OTONOM AI AJANI',
      headlineTop: 'Maksimum Verim. Minimum Risk.',
      headlineAccent: 'Mühendislik Odaklı Otonom AI.',
      codeLine: '// ajanlar[5].senkron() · duygu = 0.00 · risk_kalkanı = AKTİF',
      subline:
        'İnsanlar panikleyip tereddüt ederken, beş otonom yapay zeka ajanı piyasayı soğukkanlılıkla okur — trendde avlanır, yatayda likidite toplar, siz uyurken kârı kilitler.',
      ctaPrimary: 'Start Copy Trading',
      ctaSecondary: 'Canlı Performansı İncele',
      patienceNote:
        'Disiplin Notu: Anlık al-sat (scalping) botu değildir. Uzun süre işlemsiz nakitte bekleyip yalnızca yüksek olasılıklı kurulumlara girer — gerçek performans için en az 1 ay (30+ gün) devam edilmelidir.',
      newsInvite: {
        badge: 'ÜCRETSİZ · GÜNLÜK AI BÜLTEN',
        title: 'Her Gün Ücretsiz Bitcoin Haber Analizi & AI Piyasa Yorumları',
        desc: 'MACRO_PULSE ajanımızın global kaynaklardan derlediği günlük BTC haber özetlerine ve piyasa yorumlarına ücretsiz göz atın.',
        cta: 'Ücretsiz Yorumları Oku',
      },
      networkTitle: '5 AJANLI SİNİRSEL ÇEKİRDEK',
      networkSub: 'CANLI SENKRONİZE YÜRÜTME',
      coreSubLabel: 'CANLI ÇEKİRDEK',
      trustStrip: {
        liveLabel: 'Binance Futures’ta Canlı',
        agentsLabel: '5 Otonom AI Ajanı',
        rdLabel: '6+ Ay Ar-Ge Doğrulaması',
        custodyLabel: 'Sıfır Emanet (Non-Custodial)',
      },
    },
    pageHeaders: {
      perfTitle: 'Canlı Performans & Piyasa İşlem Haritası',
      perfSub: '14 Şubat 2026’dan bu yana kapanmış işlemlerin gerçek kasa eğrisi, anlık Binance kurları ve AI kazanç noktaları.',
      techTitle: 'Kapalı Kutu Çoklu-Ajan Mimarisi & Üst Yönetişim',
      techSub:
        'Merkezi KRONOS AI üst çekirdeğinin beş bağımsız yapay zeka birimini mutlak denetim, çapraz doğrulama ve sıfır duygu protokolüyle nasıl orkestre ettiğini keşfedin.',
      investTitle: 'Kazanç Hesaplayıcı, Kopyalama Rehberi & SSS',
      investSub: 'Aylık ve yıllık getiri projeksiyonunuzu hesaplayın, önerilen ayarları görün veya mühendislik ekibine doğrudan soru sorun.',
      nextToPerf: 'Sıradaki: Canlı Performans & Grafikler',
      nextToTech: 'Sıradaki: 5 Ajanlı AI & Ar-Ge Süreci',
      nextToNews: 'Sıradaki: Ücretsiz Günlük Bülten',
      nextToInvest: 'Sıradaki: Kazanç Hesaplayıcı & SSS',
      backToHome: 'Ana Sayfaya Dön',
    },
    hero: {
      pill: 'CANLI KAPANMIŞ İŞLEM KAYDI · 14 ŞUBAT 2026’DAN BERİ AKTİF',
      title: 'Maksimum Verim. Minimum Risk. Mühendislik Odaklı Otonom AI.',
      subtitle:
        'Saf mühendislik disipliniyle tasarlandı: en düşük maliyet ve çekilme ile mümkün olan en yüksek verim. 5 uzman AI ajanından oluşan özel mimari; 6+ aylık kesintisiz dry-run döngüleri, Vibe-Trading simülasyon motoru ve Kronos yorumlama zekası ile geliştirildi.',
      ctaPrimary: 'Start Copy Trading',
      ctaSecondary: 'Canlı Kasayı İncele',
      kpiRoiLabel: 'Kümülatif Getiri',
      kpiRoiSub: '14 Şub 2026’dan Beri',
      kpiWinLabel: 'Kazanma Oranı',
      kpiWinSub: 'Kapanmış İşlem',
      kpiDdLabel: 'Max Çekilme (DD)',
      kpiDdSub: '3 Günde Toparlanma',
      kpiPfLabel: 'Profit Factor',
      kpiPfSub: 'Sharpe 3.65 · Çift Yönlü',
      leadCardTitle: 'KRONOS AI · Quant Motoru',
      leadCardRole: '5 Ajanlı Otonom Vadeli İşlem Çekirdeği',
      leadCardLive: 'CANLI TELEMETRİ',
      leadCardSince: 'Canlı Kayıt: 14 Şubat 2026',
      leadCardArch: 'Mimari Yapı',
      leadCardArchVal: '5 Ajanlı Çoklu-Rejim Sürüsü',
      leadCardScoreLabel: 'Anlık AI Konsensüs Skoru',
      leadCardShield: 'Aegis Risk Kalkanı',
      leadCardSync: 'Salt-Okunur Canlı Senkron',
    },
    engineering: {
      eyebrow: 'AR-GE, EĞİTİM & DOĞRULAMA PROTOKOLÜ',
      title: 'Uzun Soluklu Eğitim, Kesintisiz Deneme ve Sıfır Toleranslı Doğrulama.',
      subtitle:
        'Kurumsal kantitatif mühendislik tek bir ilkeye dayanır: sürdürülebilir verim, ölçülü risk ve sıfır varsayım. KRONOS AI; yaklaşık 1 yıla yayılan kapsamlı Ar-Ge, paralel model eğitimleri ve uzun soluklu canlı piyasa simülasyonlarından (dry-run) geçirilerek olgunlaştırıldı. Mimariye eklenen her yeni koruma katmanı, geçmiş veri ezberini önlemek amacıyla doğrulama sürecini sıfırdan başlatma disipliniyle gerçek piyasa akışında yeniden kanıtlandı.',
      milestones: [
        {
          metric: '~1 Yıl',
          label: 'Kapsamlı Eğitim & Deneme Süreci',
          desc: 'Farklı piyasa döngüleri, ani volatilite şokları ve uzun durgunluk dönemleri boyunca çok sayıda aday model elendi; yalnızca istikrarını kanıtlayan çekirdek yapı canlıya taşındı.',
        },
        {
          metric: 'Sıfır Ezber',
          label: 'Katı Yeniden Doğrulama Disiplini',
          desc: 'Çekirdek mimariye veya güvenlik katmanlarına yapılan her iyileştirmede ileriye dönük gözlem süreci sıfırdan başlatılarak canlı piyasa koşullarında tekrar doğrulandı.',
        },
        {
          metric: '%100 Otonom',
          label: 'Üst Ajan Gözetimi & Kesintisiz İcra',
          desc: 'İnsan duygularından ve anlık refleks hatalarından tamamen arındırılmış, 7/24 merkezi denetim altında çalışan kapalı devre çoklu-ajan ekosistemi.',
        },
      ],
    },
    curve: {
      title: 'Kapanmış İşlemler Canlı Performans Grafiği',
      badge: 'KAPANMIŞ İŞLEM · 14 ŞUB 2026’DAN BERİ',
      syncLive: 'OTOMATİK CANLI SENKRON',
      subtitle:
        '14 Şubat 2026’dan bugüne yalnızca kapanmış işlemlerin gerçek kümülatif seyri. Grafik üzerinde gezinerek her bir kapanmış işlemi inceleyebilirsiniz.',
      allLabel: 'TÜMÜ (14 Şub)',
      selectedTrade: 'Seçili Kapanmış İşlem',
      cumulativeRoi: 'Kümülatif ROI',
      portfolioVal: 'Bakiye ($1,000 Baz)',
      tradeResult: 'İşlem Getirisi',
      totalClosed: 'Kapanan İşlem',
      winRate: 'Dönem Win Rate',
      hoverHint: 'Her kapanmış işlemi görmek için grafik üzerinde gezinin',
      startPoint: 'Başlangıç · 14 Şub 2026',
      liveTransition: 'CANLI GEÇİŞ · 4 ARA',
      sourceBacktest: 'DRY RUN',
      sourceLive: 'CANLI · BİNANCE',
      liveStandby: 'Canlı İzleme · Yeni Sinyal Bekleniyor',
      liveActiveTag: 'CANLI',
      syncedLabel: 'Son Senkron',
      patienceTitle: 'SABIR & SÜRE DİSİPLİNİ · ANLIK AL-SAT BOTU DEĞİLDİR',
      patienceBody:
        'KRONOS AI her saat rastgele işlem açan bir scalping botu değildir; gürültülü veya riskli piyasalarda günlerce hatta haftalarca işlemsiz (nakitte) bekleyerek sermayeyi korur. Gerçek performansı görmek için en az 1 ay (30+ gün) kesintisiz devam edilmelidir.',
    },
    benchmark: {
      eyebrow: 'CANLI PİYASA KIYASLAMASI · KRONOS AI vs. BITCOIN',
      title: 'Piyasadan Bağımsız Getiri. Herkes Kaybederken Kazanın.',
      subtitle:
        'Yükselişte de, düşüşte de, yatay piyasada da — 14 Şubat 2026’dan bugüne gerçek Binance BTC/USDT fiyatı ile KRONOS AI performansının aynı %0 başlangıç ekseninde canlı kıyaslaması.',
      liveConnected: 'CANLI BİNANCE 1G VERİSİ',
      liveReference: 'REFERANS VERİ',
      btcCardLabel: 'BTC/USDT (Al & Tut)',
      kronosCardLabel: 'KRONOS AI (Çift Yönlü)',
      alphaCardLabel: 'AI Alpha Farkı',
      alphaCardSub: '14 Şub 2026’dan beri BTC’ye göre net üstünlük',
      selectedDate: 'Seçili Tarih',
      btcPrice: 'BTC/USDT Fiyat',
      btcReturn: 'BTC Getirisi',
      kronosReturn: 'KRONOS AI Getirisi',
      alphaSpread: 'Alpha Farkı',
      hoverHint: 'Herhangi bir gündeki BTC fiyatı ve KRONOS AI farkını görmek için gezinin',
      legendKronos: 'KRONOS AI',
      legendBtc: 'BTC/USDT',
      baseCapitalNote: '$1,000 Baz',
    },
    agents: {
      eyebrow: 'KAPALI KUTU ÇOKLU-AJAN MİMARİSİ',
      title: 'Hiçbir Sinyal Tek Başına Hareket Etmez. Beş Birim Tek Bir Üst Akla Bağlıdır.',
      subtitle:
        'Klasik açık indikatör botlarının aksine KRONOS AI izole ve çok katmanlı bir otonom ekosistem olarak çalışır. Beş bağımsız yapay zeka birimi birbirinden ayrı boyutları okurken, nihai karar ve yürütme yetkisi yalnızca merkezi üst çekirdeğe aittir.',
      orchestratorLabel: 'KRONOS AI · ÜST AJAN & MERKEZİ ORKESTRATÖR',
      orchestratorTitle: 'Merkezi Komuta, Çapraz Denetim ve İcra Otoritesi',
      orchestratorDesc:
        'Alt birimlerin hiçbiri tek başına pozisyon açamaz veya sermayeyi riske atamaz. Tüm uzman ajanlar sürekli telemetri akışını mühürlü KRONOS AI üst çekirdeğine raporlar; birimler birbiriyle çapraz doğrulamadan geçirilir, çelişen sinyaller elenir ve yalnızca tam konsensüs sağlandığında işlem yetkisi verilir.',
      syncedBadge: '5 BİRİM · DENETİMLİ',
      sealedBadge: 'KAPALI KUTU PROTOKOL',
      busLabel: 'ŞİFRELİ KOMUTA HATTI',
      auditLive: 'DENETLENİYOR',
      governanceSteps: [
        {
          step: '01 · SÜREKLİ GÖZLEM',
          label: 'Çok Boyutlu Sinyal Sentezi',
          detail: 'Paralel birimler piyasa yapısını, likidite dengesini ve dış bağlamı iç mantığı açığa çıkarmadan sürekli tarar.',
        },
        {
          step: '02 · ÇAPRAZ DENETİM',
          label: 'Bağımsız Veto & Mutabakat',
          detail: 'Kâr odaklı olmayan bağımsız kalkan katmanları her adımı sorgular; risk gördüğü anda süreci mühürler.',
        },
        {
          step: '03 · KONTROLLÜ İCRA',
          label: 'Sıfır Duygu Protokolü',
          detail: 'Yalnızca tüm katmanlardan onay alan yüksek kaliteli kurulumlar dinamik risk bütçesiyle icra edilir.',
        },
      ],
      list: [
        {
          code: 'NODE 01 · ALPHA_CORE',
          role: 'Yön İstihbaratı Katmanı',
          title: 'Otonom Sinyal Sentez Birimi',
          desc: 'Piyasa gürültüsünü çok katmanlı tescilli modellerle filtreleyerek yalnızca yüksek asimetri sunan anları ayrıştırır. Zayıf dönemlerde sessiz kalır; üst çekirdek onayı olmadan asla aksiyon almaz.',
          highlight: 'Kapalı Kutu Model · Sürekli Kalibrasyon',
        },
        {
          code: 'NODE 02 · EQUILIBRIUM_AI',
          role: 'Dinamik Rejim Katmanı',
          title: 'Dinamik Rejim Adaptasyon Birimi',
          desc: 'Piyasanın karakter değiştirdiği geçiş evrelerini anlık olarak saptar; iç mekaniği dışarı açmadan KRONOS AI’ın çalışma temposunu ve tepki hassasiyetini sessizce yeniden ayarlar.',
          highlight: 'Otonom Faz Geçişi · Sinyal İzolasyonu',
        },
        {
          code: 'NODE 03 · AEGIS_VETO',
          role: 'Bağımsız Koruma Protokolü',
          title: 'Üst Veto & Kalkan Ajanı',
          desc: 'Getiri arayan modüllerden tamamen bağımsız çalışır. Piyasada olağandışı baskı, ani stres veya yapısal bozulma sezdiği anda yeni girişleri kilitleme ve korumaya geçme yetkisine sahiptir.',
          highlight: 'Bağımsız Veto Yetkisi · Sıfır Taviz Protokolü',
        },
        {
          code: 'NODE 04 · CAPITAL_GOVERNOR',
          role: 'Kurumsal Sermaye Yönetişimi',
          title: 'Otonom Risk & Tahsis Ajanı',
          desc: 'Cüzdanı kurumsal bir risk masası titizliğiyle yönetir. Merkez çekirdekten gelen gerçek zamanlı güven matrisine göre sermaye dağılımını ve koruma sınırlarını otonom biçimde ölçekler.',
          highlight: 'Dinamik Risk Bütçesi · Kurumsal Disiplin',
        },
        {
          code: 'NODE 05 · MACRO_PULSE',
          role: 'Küresel Bağlam Katmanı',
          title: 'Küresel Bağlam & Katalizör Ajanı',
          desc: 'Yalnızca fiyat mumlarıyla sınırlı kalmaz; küresel gelişmeleri ve dış katalizör akışını 7/24 tarayarak olası şoklar fiyata tam yansımadan önce KRONOS AI üst çekirdeğine proaktif savunma verisi üretir.',
          highlight: '7/24 Küresel Tarama · Proaktif Savunma',
        },
      ],
    },
    calculator: {
      eyebrow: 'BİLEŞİK KAZANÇ HESAPLAYICI',
      title: 'Ne Kadar Yatırırsanız Aylık & Yıllık Ne Olurdu?',
      subtitle:
        'Sermayenizi ve vadenizi seçin; 14 Şubat 2026’dan bu yana gerçekleşen kapanmış işlem performansına göre aylık ortalama kazanç ve bileşik kasa büyümesini görün.',
      depositLabel: 'Tahsis Edilen Sermaye',
      horizonLabel: 'Vade Süresi',
      horizons: [
        { months: 3, label: '3 Ay' },
        { months: 6, label: '6 Ay' },
        { months: 12, label: '1 Yıl' },
      ],
      modeLabel: 'Risk Profili',
      modes: [
        {
          id: 'base',
          name: 'Standart (1.0x)',
          desc: 'Gerçekleşen standart tempo (~aylık %{rate} bileşik)',
          factor: 1.0,
        },
        {
          id: 'conservative',
          name: 'Muhafazakâr (0.65x)',
          desc: 'Daha düşük dalgalanma (~aylık %{rate} bileşik)',
          factor: 0.65,
        },
      ],
      estBalance: 'Tahmini Portföy Değeri',
      estProfit: 'Tahmini Net Kazanç',
      avgMonthly: 'Aylık Ort. Kazanç',
      histMaxDd: 'Tarihsel Max DD',
      deskBadge: 'CANLI TAKİP & PERFORMANS MASASI',
      deskTitle: 'Doğrulanmış Takip & Kopyalama Rehberi',
      deskDesc:
        'Canlı kapanmış işlem metriklerini inceleyin, 30 saniyelik önerilen Binance Copy Trading ayarlarını görün veya teknik ekibe doğrudan soru bırakın.',
      deskStats: [
        { label: 'Canlı Takip Başlangıcı', value: '14 Şubat 2026' },
        { label: 'Aktif Otonom Ajan Sayısı', value: '5 Senkronize Birim' },
        { label: 'Önerilen Kopya Modu', value: 'Fixed Ratio · İzole' },
        { label: 'Veri Senkron Köprüsü', value: 'Salt-Okunur Canlı JSON' },
      ],
      deskCtaPrimary: '30 Sn Kopyalama Rehberi & Binance Linki',
      deskCtaSecondary: 'Mühendislik Ekibine Soru Sor',
      deskFootnote: '%100 Emanetsiz · Çekim yetkisi yok · İstediğiniz an durdurun',
    },
    copyModal: {
      eyebrow: '30 SANİYELİK BİNANCE KOPYALAMA REHBERİ',
      title: 'Önerilen Copy Trading Ayarları',
      subtitle:
        '5 ajanlı risk profilini erken stoplara takılmadan ve kademeli kâr alımları kaçırmadan birebir yansıtmak için Binance üzerinde şu ayarları seçmeniz önerilir:',
      settings: [
        {
          label: 'Kopyalama Modu (Önemli)',
          value: 'Fixed Ratio (Sabit Oran)',
          note: 'Tüm otonom modüllerdeki oransal tahsisi birebir korur. Fixed Amount önerilmez.',
        },
        {
          label: 'Önerilen Minimum Bakiye',
          value: '$500+ ($1,000 İdeal)',
          note: 'Kademeli otonom çıkışlarda Binance minimum emir alt limitlerine takılmadan akıcı yürütme sağlar.',
        },
        {
          label: 'Opsiyonel Zarar-Kes Limiti',
          value: '%20 – %25',
          note: 'Gerçekleşen tarihsel geri çekilmelerin üzerinde bırakılmalı ki olağan piyasa dalgalanmaları bileşik büyümeyi erken kesmesin.',
        },
        {
          label: 'Marjin & Kaldıraç',
          value: 'İzole · Otomatik Yansıt',
          note: 'Kaldıracı elle sabitlemeyin; CAPITAL_GOVERNOR biriminin risk bütçesini otonom ölçeklemesine izin verin.',
        },
      ],
      stepsHeading: '30 Saniyelik Kurulum Kontrol Listesi',
      steps: [
        'Binance Futures Copy Trading üzerinde KRONOS AI Lead Trader profilini açın.',
        '"Kopyala" butonuna basıp "Fixed Ratio (Sabit Oran)" seçin ve USDT tutarınızı girin.',
        'İzole Marjin yansıtmasını açık bırakıp onaylayın — dilediğiniz saniye tek tıkla durdurabilirsiniz.',
      ],
      primaryBtn: 'Binance Lead Trader Profiline Git',
      secondaryBtn: 'Önce Bir Sorum Var',
      custodyNote: '%100 Kendi Hesabınızda · Paranız asla Binance cüzdanınızdan çıkmaz',
    },
    faq: {
      eyebrow: 'YATIRIMCI GÜVENİ & SORU-CEVAP',
      title: 'Sıkça Sorulan Sorular',
      subtitle:
        'Sermaye bağlamadan önce global yatırımcıların en sık sorduğu 5 temel sorunun net yanıtları ve doğrudan iletişim masası.',
      items: [
        {
          q: 'Çekim yetkiniz var mı? Param güvende mi?',
          a: 'Kesinlikle çekim yetkimiz yoktur. Binance Copy Trading altyapısında USDT bakiyeniz %100 kendi Binance hesabınızda kalır. Lead Trader’lar yalnızca işlem sinyali üretir; fonlarınıza dokunamaz veya çekemez.',
        },
        {
          q: 'Minimum kaç USDT ile kopyalamalıyım?',
          a: 'Binance daha küçük tutarlara izin verse de, çoklu slot girişlerinin ve %50 kısmi kâr alımlarının borsa minimum emir limitine takılmaması için Fixed Ratio modunda en az $500 USDT (ideal $1,000+ USDT) öneriyoruz.',
        },
        {
          q: 'Kâr paylaşımı nasıl işler?',
          a: 'Kâr paylaşımı tamamen Binance tarafından High-Water Mark kuralıyla otomatik hesaplanır (yalnızca gerçekleşen net kâr üzerinden standart %10 pay). Zarar veya başa-baş dönemlerde hiçbir ücret alınmaz.',
        },
        {
          q: 'İstediğim an kopyalamayı durdurabilir miyim?',
          a: 'Evet. 7/24 tam kontrol sizdedir. Herhangi bir kilit süresi veya ceza olmadan Binance içinden tek tıkla kopyalamayı durdurabilir, pozisyonlarınızı kapatabilir ve paranızı çekebilirsiniz.',
        },
        {
          q: '5 ajanlı mimari piyasa çöküşlerine karşı nasıl koruma sağlıyor?',
          a: 'Tek scriptli botların aksine Ajan 03 (Aegis Shield) ve Ajan 05 (Sentiment Radar) sistemik BTC baskısını, ani çöküş hızını ve haber katalizörlerini bağımsız izler; risk yükseldiğinde girişleri kilitler veya açık işlemleri koruma amaçlı kapatır.',
        },
      ],
      formTitle: 'Aklınıza Takılan Başka Bir Soru mu Var?',
      formDesc: 'Doğrudan mühendislik ekibine yazın; teknik detaylar veya kurulum hakkında hızlıca dönüş yapalım.',
      namePlaceholder: 'Adınız',
      contactPlaceholder: 'E-posta veya iletişim adresiniz',
      messagePlaceholder: 'KRONOS AI, risk ayarları veya takip süreci hakkında sorunuzu yazın...',
      submitBtn: 'Soruyu Gönder',
      sentTitle: 'Mesajınız Alındı',
      sentDesc: 'Teşekkürler. Sorunuz ekibimize iletildi; en kısa sürede dönüş yapacağız.',
      sendAnother: 'Yeni Soru Gönder',
    },
    footer: {
      tagline: '5 Ajanlı Hibrit Quant Zekası · Maksimum Verim, Minimum Risk',
      disclaimer:
        'Risk Bildirimi: Kripto vadeli işlemler yüksek risk içerir. KRONOS AI Binance Futures üzerinde canlı ve otonom olarak çalışmaktadır; geçmiş ve canlı performans kayıtları gelecekteki sonuçların garantisi değildir. Yalnızca riskini yönetebileceğiniz sermaye ile işlem yapınız.',
    },
    newsPage: {
      eyebrow: 'NODE 05 · MACRO_PULSE İSTİHBARAT',
      title: 'Günlük Bitcoin & Makro Haber Analizi',
      subtitle:
        'MACRO_PULSE haber ajanımızın küresel kaynaklardan her gün otomatik tarayıp özetlediği ücretsiz Bitcoin bülteni ve piyasa yorumları.',
      freeBadge: '%100 ÜCRETSİZ GÜNLÜK BÜLTEN',
      aiBadge: 'GEMİNİ AI ANALİZİ',
      rssBadge: 'CANLI RSS AKIŞI',
      updatedLabel: 'Son Güncelleme',
      btc24hLabel: 'BTC/USDT 24s Nabız',
      sentimentLabel: 'Piyasa Tonu Skoru',
      cadenceLabel: 'Yayın Takvimi & Kaynaklar',
      cadenceValue: 'CoinDesk · Cointelegraph · Decrypt',
      executiveTitle: 'Günün Piyasa Yorumu',
      macroWatchLabel: 'MACRO_PULSE 24s Odağı',
      takeawaysTitle: 'Öne Çıkan Başlıklar & Etki Analizi',
      headlinesTitle: 'Son Bitcoin & Makro Haber Akışı',
      readSource: 'Kaynağa Git',
      sentimentLabels: {
        BULLISH: 'POZİTİF TON',
        NEUTRAL: 'DENGELİ',
        CAUTIOUS: 'TEMKİNLİ',
        STRESS: 'YÜKSEK STRES',
      },
      impactLabels: {
        BULLISH: 'POZİTİF',
        BEARISH: 'RİSKLİ',
        NEUTRAL: 'NÖTR',
      },
      promoTitle: 'Haber İstihbaratının Arkasındaki Otonom Sistem',
      promoDesc:
        'MACRO_PULSE, 5 ajanlı KRONOS AI mimarimizin bir parçası olarak küresel haber akışını 7/24 izler. Canlı gerçekleşen performans eğrimizi dilediğiniz an inceleyebilirsiniz.',
      promoPerfBtn: 'Canlı Performansı İncele',
      promoCopyBtn: 'Start Copy Trading',
      disclaimer:
        'Bilgilendirme Notu: Bu bülten halka açık haber kaynaklarından otomatik olarak derlenir; yalnızca bilgilendirme amaçlıdır, yatırım tavsiyesi niteliği taşımaz.',
      loadingText: 'Güncel Bitcoin haber bülteni yükleniyor...',
    },
  },

  zh: {
    nav: {
      badge: '多智能体量化 AI',
      home: '首页',
      performance: '实盘表现',
      technology: '核心技术',
      news: '每日简报',
      invest: '收益与问答',
      cta: '开始跟单',
    },
    home: {
      pill: '币安合约实盘运行 · 5 大自主 AI 智能体',
      headlineTop: '极致效率。极低回撤。',
      headlineAccent: '工程级自主 AI 量化。',
      codeLine: '// agents[5].sync() · emotion = 0.00 · risk_shield = ARMED',
      subline:
        '当人类交易者在恐慌与犹豫中追涨杀跌，五大自主 AI 智能体正冷静洞察盘面 —— 趋势中猎杀突破，震荡中收割流动性，全天候自动锁利。',
      ctaPrimary: '开始跟单',
      ctaSecondary: '查看实盘表现',
      patienceNote:
        '运行纪律：非高频刷单机器人。在无序行情中会耐心空仓等待数天甚至数周，仅在高胜率结构出现时出击 —— 建议至少持续跟单 1 个月（30 天以上）以评估真实表现。',
      newsInvite: {
        badge: '免费 · 每日 AI 简报',
        title: '每日免费比特币新闻解析与 AI 市场点评',
        desc: '免费阅读 MACRO_PULSE 智能体每日精选的比特币要闻、资金情绪解读与宏观展望。',
        cta: '免费阅读简报',
      },
      networkTitle: '五智能体神经量化内核',
      networkSub: '全天候实时协同执行',
      coreSubLabel: '实时内核',
      trustStrip: {
        liveLabel: '币安合约实盘运行中',
        agentsLabel: '5 大自主 AI 智能体',
        rdLabel: '6+ 个月研发验证',
        custodyLabel: '100% 非托管安全',
      },
    },
    pageHeaders: {
      perfTitle: '实盘收益曲线与实时盈利图谱',
      perfSub: '自 2026年2月14日 起的全部已平仓净值轨迹，叠加币安实时行情与 AI 精选开仓点位。',
      techTitle: '封闭式多智能体黑盒架构与中枢治理',
      techSub:
        '探索核心 KRONOS AI 超级编排引擎如何以严苛的交叉审计、独立否决权与零情绪纪律协同调度五大自主智能单元。',
      investTitle: '收益测算、30 秒跟单指南与投资者问答',
      investSub: '测算您的月均与年度预期回报，查看推荐的非托管跟单参数，或直接向工程团队咨询。',
      nextToPerf: '下一页：实盘曲线与实时行情',
      nextToTech: '下一页：五智能体 AI 与研发流程',
      nextToNews: '下一页：每日比特币简报',
      nextToInvest: '下一页：收益测算与常见问题',
      backToHome: '返回首页概览',
    },
    hero: {
      pill: '实盘平仓记录 · 自 2026年2月14日 起持续运行',
      title: '极致效率。极低回撤。工程级自主 AI 量化。',
      subtitle:
        '以严谨的工程法则打造：用最低的成本与回撤，博取最高风险调整后收益。系统由五大专业 AI 智能体协同驱动，历经 6 个月以上严格模拟盘重置验证、Vibe-Trading 压力测试引擎与 Kronos 智能解析核心打磨而成。',
      ctaPrimary: '开始跟单',
      ctaSecondary: '查看实盘曲线',
      kpiRoiLabel: '累计收益率',
      kpiRoiSub: '自 2026年2月14日',
      kpiWinLabel: '历史胜率',
      kpiWinSub: '已平仓交易',
      kpiDdLabel: '最大回撤',
      kpiDdSub: '平均 3 天修复',
      kpiPfLabel: '盈亏比因子',
      kpiPfSub: '夏普 3.65 · 多空双向',
      leadCardTitle: 'KRONOS AI · 量化核心',
      leadCardRole: '五智能体自主合约执行引擎',
      leadCardLive: '实时遥测',
      leadCardSince: '始于 2026年2月14日',
      leadCardArch: '系统架构',
      leadCardArchVal: '五智能体多周期协同矩阵',
      leadCardScoreLabel: '实时 AI 共识置信分',
      leadCardShield: 'Aegis 风险护盾',
      leadCardSync: '只读数据自动同步',
    },
    engineering: {
      eyebrow: '研发、训练与验证协议',
      title: '长周期深度学习、持续演练与零容忍实盘验证。',
      subtitle:
        '机构级量化工程遵循单一铁律：可持续效率、可控风险与零主观臆断。KRONOS AI 历经近一年的系统性研发、多代候选模型平行筛选以及长期真实行情模拟演练（Dry-Run）打磨成型。每当新增一道风控护盾或核心模块，前向验证计时器均彻底归零，在实时波动中重新证明其稳健性。',
      milestones: [
        {
          metric: '约 1 年',
          label: '跨周期长程训练与严苛筛选',
          desc: '在剧烈牛熊交替、极端插针与漫长盘整周期中淘汰大量候选方案，唯有全周期表现稳定的核心架构获准进入实盘。',
        },
        {
          metric: '零过拟合',
          label: '迭代归零再验证纪律',
          desc: '核心架构或防御层每次微调均从零重启前向观察周期，仅凭未见过的实时市场流验证长期一致性。',
        },
        {
          metric: '100% 自主',
          label: '中枢统筹与全天候纪律执行',
          desc: '彻底隔离人类情绪波动、犹豫与疲劳，由封闭式多智能体生态在中央内核监督下 7/24 纪律化运行。',
        },
      ],
    },
    curve: {
      title: '实盘已平仓交易收益曲线',
      badge: '已平仓交易 · 自 2026年2月14日',
      syncLive: '只读接口自动同步',
      subtitle:
        '仅统计已平仓交易的真实累计净值走势。悬停或点击曲线上的任意节点，即可查看对应单笔平仓详情。',
      allLabel: '全部 (2月14日起)',
      selectedTrade: '当前选中平仓',
      cumulativeRoi: '累计收益率',
      portfolioVal: '账户净值 ($1,000 基准)',
      tradeResult: '单笔收益',
      totalClosed: '平仓笔数',
      winRate: '区间胜率',
      hoverHint: '移动鼠标浏览每一笔已平仓交易记录',
      startPoint: '启动日 · 2026年2月14日',
      liveTransition: '实盘切换 · 12月4日',
      sourceBacktest: '模拟实盘',
      sourceLive: '币安实盘',
      liveStandby: '实盘监测中 · 等待下一次信号',
      liveActiveTag: '实盘',
      syncedLabel: '最近同步',
      patienceTitle: '耐心与周期纪律 · 非高频刷单机器人',
      patienceBody:
        'KRONOS AI 绝不会为了交易而强行开单。在震荡杂波或高风险阶段，系统会主动保持空仓以守护本金 —— 建议至少连续跟单 1 个月（30 天以上），以完整体验复利曲线。',
    },
    benchmark: {
      eyebrow: '实时行情对比 · KRONOS AI vs. 比特币',
      title: '穿越牛熊的独立 Alpha · 市场起伏中稳健获利',
      subtitle:
        '无论上涨、下跌还是横盘，当大多数人被波动消耗时，实时对比 KRONOS AI 净值与币安 BTC/USDT 自 2026年2月14日 起在同一 0% 起点上的表现。',
      liveConnected: '币安 1D 实时行情已连接',
      liveReference: '参考行情数据',
      btcCardLabel: 'BTC/USDT (买入持有)',
      kronosCardLabel: 'KRONOS AI (双模量化)',
      alphaCardLabel: 'AI 超额 Alpha',
      alphaCardSub: '自 2026年2月14日 以来相对 BTC 的超额收益',
      selectedDate: '所选日期',
      btcPrice: 'BTC/USDT 价格',
      btcReturn: 'BTC 涨跌幅',
      kronosReturn: 'KRONOS AI 收益',
      alphaSpread: 'Alpha 差值',
      hoverHint: '移动鼠标查看每日 BTC 实时价格与 KRONOS AI 收益对比',
      legendKronos: 'KRONOS AI',
      legendBtc: 'BTC/USDT',
      baseCapitalNote: '基于 $1,000',
    },
    agents: {
      eyebrow: '封闭式多智能体黑盒架构',
      title: '单一信号无权独断，五大智能单元受控于同一超级中枢。',
      subtitle:
        '不同于开源脚本或单指标机器人的脆弱逻辑，KRONOS AI 以高度隔离的机构级生态运行：五大专业智能单元分别感知不同市场维度，而一切执行与风控决策均由中央黑盒中枢统一裁决。',
      orchestratorLabel: 'KRONOS AI · 超级中枢编排智能体',
      orchestratorTitle: '中央指挥、交叉审计与最终执行权威',
      orchestratorDesc:
        '没有任何下属模块可以单方面开仓或动用资金。五大自主单元全天候向封闭的 KRONOS AI 中枢实时汇报遥测状态，由中枢进行交叉校验、过滤冲突信号并完成多层风控审计，仅在多维共识达成时授予执行权限。',
      syncedBadge: '5 单元 · 中枢受控',
      sealedBadge: '专有黑盒协议',
      busLabel: '加密神经指令总线',
      auditLive: '实时监管中',
      governanceSteps: [
        {
          step: '01 · 全维感知',
          label: '多维信号实时融合',
          detail: '各并行单元在不暴露内部专有逻辑的前提下，持续扫描市场结构、流动性深度与外部宏观语境。',
        },
        {
          step: '02 · 交叉审计',
          label: '独立否决与共识校验',
          detail: '不以追逐收益为目标的独立防御层对每次潜在动作进行质询，一旦察觉系统性压力立即冻结流程。',
        },
        {
          step: '03 · 精准执行',
          label: '零情绪自主执行协议',
          detail: '唯独通过全部安全与置信校验的高质量信号，才会配比动态风险预算并进入执行阶段。',
        },
      ],
      list: [
        {
          code: 'NODE 01 · ALPHA_CORE',
          role: '方向情报感知层',
          title: '自主信号合成单元',
          desc: '依托多层专有模型过滤市场杂波，只提炼高非对称性机会窗口。在低置信环境中主动保持静默，未经中枢核准绝不擅自触发。',
          highlight: '专有内核 · 持续自适应校准',
        },
        {
          code: 'NODE 02 · EQUILIBRIUM_AI',
          role: '状态自适应层',
          title: '动态状态自适应单元',
          desc: '实时捕捉市场在扩张、收敛与紊乱之间的结构切换，在不暴露任何底层机制的情况下静默重塑 KRONOS AI 的响应节奏。',
          highlight: '自主相位切换 · 信号隔离',
        },
        {
          code: 'NODE 03 · AEGIS_VETO',
          role: '独立安全防护协议',
          title: '独立否决与防御护盾',
          desc: '完全独立于收益模块运作，握有最高否决权。一旦监测到异常系统压力或突发风险，立即锁死新仓权限并启动全面防御。',
          highlight: '独立否决权限 · 零妥协防护',
        },
        {
          code: 'NODE 04 · CAPITAL_GOVERNOR',
          role: '机构级资金治理层',
          title: '自主资金与风险治理单元',
          desc: '以机构风控台标准管理全局敞口，依据中央中枢实时输出的置信矩阵动态标定资金分配与安全边界。',
          highlight: '动态风险预算 · 机构级风控纪律',
        },
        {
          code: 'NODE 05 · MACRO_PULSE',
          role: '全球语境感知层',
          title: '全球宏观与语境感知单元',
          desc: '突破单一 K 线视角，7/24 解析全球宏观事件与外部催化因素，在冲击传导至盘面前为 KRONOS AI 中枢提供前瞻性防御情报。',
          highlight: '全天候全球感知 · 前瞻性防御',
        },
      ],
    },
    calculator: {
      eyebrow: '复利收益测算器',
      title: '测算您的资金增长与月均预期收益',
      subtitle:
        '滑动调整投入本金与周期，基于自 2026年2月14日 以来已实现的平仓增长节奏，直观预估月均收益与复利净值。',
      depositLabel: '跟单投入本金',
      horizonLabel: '测算周期',
      horizons: [
        { months: 3, label: '3 个月' },
        { months: 6, label: '6 个月' },
        { months: 12, label: '1 年' },
      ],
      modeLabel: '风控模式',
      modes: [
        {
          id: 'base',
          name: '标准跟单 (1.0x)',
          desc: '完全同步策略节奏（月均复利约 {rate}%）',
          factor: 1.0,
        },
        {
          id: 'conservative',
          name: '稳健跟单 (0.65x)',
          desc: '更低波动敞口（月均复利约 {rate}%）',
          factor: 0.65,
        },
      ],
      estBalance: '预估期末净值',
      estProfit: '预估净收益',
      avgMonthly: '月均预估盈利',
      histMaxDd: '历史最大回撤',
      deskBadge: '实时追踪与跟单配置台',
      deskTitle: '透明实盘账本与 30 秒跟单指南',
      deskDesc:
        '查看实时同步的平仓数据，获取推荐的币安合约跟单参数配置，或直接向我们的量化工程团队提问。',
      deskStats: [
        { label: '实盘追踪起始日', value: '2026年2月14日' },
        { label: '协同运行智能体', value: '5 单元全天候在线' },
        { label: '推荐币安跟单模式', value: '定比跟单 · 逐仓' },
        { label: '数据同步机制', value: '只读实时 JSON 接口' },
      ],
      deskCtaPrimary: '查看 30 秒跟单指南与币安主页',
      deskCtaSecondary: '向工程团队提问',
      deskFootnote: '100% 非托管 · 无提币权限 · 随时一键停止跟单',
    },
    copyModal: {
      eyebrow: '30 秒币安合约跟单配置指南',
      title: '推荐跟单参数设置',
      subtitle:
        '为确保精准复刻五智能体风控比例，避免因设置不当被提前止损或漏掉分批止盈，请在币安合约跟单中选择以下参数：',
      settings: [
        {
          label: '跟单模式（核心）',
          value: '定比跟单 (Fixed Ratio)',
          note: '精准保持各自主模块间的比例分配，不建议使用定额跟单。',
        },
        {
          label: '建议最低本金',
          value: '$500+ ($1,000 最佳)',
          note: '确保在分阶段自主平仓与多仓位并行时顺利满足交易所最小下单额。',
        },
        {
          label: '可选总止损线',
          value: '20% – 25%',
          note: '留足高于历史实际回撤的缓冲空间，避免常规波动提前打断复利节奏。',
        },
        {
          label: '保证金与杠杆',
          value: '逐仓 · 跟随带单员',
          note: '无需手动覆盖杠杆，由 CAPITAL_GOVERNOR 单元依据中枢置信矩阵自动动态校准。',
        },
      ],
      stepsHeading: '30 秒快速跟单步骤',
      steps: [
        '点击下方按钮前往币安合约带单主页找到 KRONOS AI。',
        '点击“跟单”，选择“定比跟单 (Fixed Ratio)”并输入投入 USDT 金额。',
        '保持逐仓与杠杆自动同步并确认即可 —— 随时可一键暂停或平仓退出。',
      ],
      primaryBtn: '前往币安带单员主页',
      secondaryBtn: '先咨询一个问题',
      custodyNote: '100% 非托管 · 资金始终保留在您本人的币安账户内',
    },
    faq: {
      eyebrow: '投资者信任保障与直接咨询',
      title: '常见问题解答 (FAQ)',
      subtitle:
        '针对全球跟单投资者最关心的资金安全、门槛与分润机制给出清晰解答，您也可以直接向工程团队留言。',
      items: [
        {
          q: '你们有权限提取我的资金吗？资金安全吗？',
          a: '绝对没有。通过币安合约跟单体系，您的 USDT 资金 100% 保留在您自己的币安账户中。带单员仅输出交易指令，绝无任何托管权或提币权限。',
        },
        {
          q: '跟单最低需要多少 USDT？',
          a: '尽管币安支持更低金额测试，但为确保多智能体分批止盈（50% 减仓）与多槽位开仓不触碰最小名义价值限制，建议使用“定比跟单”投入至少 $500 USDT（推荐 $1,000+ USDT）。',
        },
        {
          q: '利润分成是如何运作的？',
          a: '利润分成完全由币安平台按“高水位线（High-Water Mark）”原则自动透明结算（仅对已实现净利润收取标准 10% 分润）。回撤或未创新高期间不收取任何业绩费。',
        },
        {
          q: '我可以随时暂停或停止跟单吗？',
          a: '可以。您 7×24 小时拥有完全控制权，无任何锁定期或违约金。您随时可以在币安页面一键停止跟单、手动平仓或提取资金。',
        },
        {
          q: '五智能体架构如何在极端暴跌中保护账户？',
          a: '不同于单一脚本机器人，智能体 03 (Aegis 护盾) 与智能体 05 (全球资讯雷达) 独立监控比特币系统性失血、闪崩速度及突发利空，在连环爆仓发生前提前拦截多单或紧急平仓保护本金。',
        },
      ],
      formTitle: '还有其他技术或跟单问题？',
      formDesc: '直接留言给量化工程团队，我们将尽快通过您留下的联系方式回复。',
      namePlaceholder: '您的称呼',
      contactPlaceholder: '邮箱或常用联系方式',
      messagePlaceholder: '请输入您关于 KRONOS AI、风控参数或跟单设置的问题...',
      submitBtn: '提交咨询',
      sentTitle: '咨询已收到',
      sentDesc: '感谢您的留言！我们已记录您的消息，工程团队将尽快与您联系。',
      sendAnother: '提交新问题',
    },
    footer: {
      tagline: '五智能体混合量化引擎 · 极致效率，极低风险',
      disclaimer:
        '风险提示：加密货币合约交易存在较高本金损失风险。KRONOS AI 目前已在币安合约实盘自主运行；历史与实盘表现记录均不代表未来收益保证，请仅使用您可承受风险的资金参与。',
    },
    newsPage: {
      eyebrow: 'NODE 05 · MACRO_PULSE 全球情报',
      title: '每日比特币与宏观要闻简报',
      subtitle:
        '由我们的 MACRO_PULSE 新闻智能体每日自动汇总全球主流加密媒体并生成的免费比特币情报与市场点评。',
      freeBadge: '100% 免费每日简报',
      aiBadge: 'GEMINI AI 深度综合',
      rssBadge: '实时 RSS 资讯流',
      updatedLabel: '最近更新',
      btc24hLabel: 'BTC/USDT 24h 行情脉搏',
      sentimentLabel: '市场情绪评分',
      cadenceLabel: '更新周期与信息源',
      cadenceValue: 'CoinDesk · Cointelegraph · Decrypt',
      executiveTitle: '今日核心市场点评',
      macroWatchLabel: 'MACRO_PULSE 24h 关注焦点',
      takeawaysTitle: '精选要闻与影响评估',
      headlinesTitle: '最新比特币与宏观快讯',
      readSource: '阅读原文',
      sentimentLabels: {
        BULLISH: '偏多积极',
        NEUTRAL: '中性均衡',
        CAUTIOUS: '谨慎观望',
        STRESS: '高压警戒',
      },
      impactLabels: {
        BULLISH: '利多',
        BEARISH: '偏空/风险',
        NEUTRAL: '中性',
      },
      promoTitle: '新闻感知与自主量化执行的无缝联动',
      promoDesc:
        'MACRO_PULSE 作为 KRONOS AI 五智能体架构的一部分全天候监测市场风向。欢迎随时查看我们的实盘净值走势。',
      promoPerfBtn: '查看实盘表现',
      promoCopyBtn: '开始跟单',
      disclaimer:
        '免责声明：本简报由公开新闻源与自动系统综合整理，仅供市场参考与信息研究之用，不构成任何投资或交易建议。',
      loadingText: '正在同步最新比特币简报...',
    },
  },
};
