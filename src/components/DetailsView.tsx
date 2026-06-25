import React, { useState } from 'react';
import { Stock } from '../types';

interface DetailsViewProps {
  stock: Stock;
  onBack: () => void;
  onTradeStock: (ticker: string, action: 'BUY' | 'SELL', shares: number, price: number) => void;
}

type Timeframe = '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';

export default function DetailsView({ stock, onBack, onTradeStock }: DetailsViewProps) {
  const [activeTimeframe, setActiveTimeframe] = useState<Timeframe>('1M');
  const [userVote, setUserVote] = useState<'bullish' | 'bearish' | null>(null);
  const [votesCount, setVotesCount] = useState(stock.communitySentiment.votesCount);
  const [bullishPercent, setBullishPercent] = useState(stock.communitySentiment.bullish);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [tradeAction, setTradeAction] = useState<'BUY' | 'SELL'>('BUY');
  const [tradeShares, setTradeShares] = useState(1);

  // Define some variations of history based on selected timeframe
  const getPathData = () => {
    switch (activeTimeframe) {
      case '1D':
        return "M0,30 Q15,35 30,22 T60,25 T90,12 T120,15 T150,5 T180,8 T210,12 T240,2";
      case '1W':
        return "M0,35 Q15,25 30,28 T60,15 T90,20 T120,8 T150,14 T180,3 T210,6 T240,1";
      case '1M':
        return "M0,35 Q15,30 30,32 T60,25 T90,28 T120,15 T150,20 T180,10 T210,18 T240,5 T270,8 T300,2";
      case '3M':
        return "M0,38 Q15,35 30,30 T60,32 T90,18 T120,25 T150,12 T180,16 T210,6 T240,10 T270,2 T300,4";
      case '1Y':
        return "M0,40 Q15,32 30,34 T60,20 T90,26 T120,10 T150,18 T180,4 T210,12 T240,6 T270,1 Q300,2 305,1";
      default:
        return "M0,35 Q15,30 30,32 T60,25 T90,28 T120,15 T150,20 T180,10 T210,18 T240,5 T270,8 T300,2";
    }
  };

  const handleVote = (type: 'bullish' | 'bearish') => {
    if (userVote) return; // allow voting once
    setUserVote(type);
    setVotesCount(prev => prev + 1);
    if (type === 'bullish') {
      const newBullishCount = Math.round((bullishPercent / 100) * votesCount) + 1;
      setBullishPercent(Math.round((newBullishCount / (votesCount + 1)) * 100));
    } else {
      const newBullishCount = Math.round((bullishPercent / 100) * votesCount);
      setBullishPercent(Math.round((newBullishCount / (votesCount + 1)) * 100));
    }
  };

  const handleExecuteTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (tradeShares <= 0) return;
    onTradeStock(stock.ticker, tradeAction, tradeShares, stock.price);
    setIsTradeModalOpen(false);
    setTradeShares(1);
    alert(`Successfully processed standard order: ${tradeAction} ${tradeShares} shares of ${stock.ticker} at ${stock.price} MAD`);
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col gap-6 ">
      
      {/* Custom Detail Header */}
      <header className="flex items-center justify-between border-b border-white/5 pb-4">
        <button 
          onClick={onBack}
          className="text-on-surface hover:bg-white/10 p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-center flex-1">
          <h1 className="text-base font-bold text-on-surface font-mono">{stock.ticker}</h1>
          <p className="text-xs text-on-surface-variant">{stock.name}</p>
        </div>
        <button 
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert("Analysis URL copied to clipboard!");
          }}
          className="text-on-surface hover:bg-white/10 p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col gap-6">
        
        {/* Price Overview */}
        <section className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-end gap-2">
            <span className="text-4xl md:text-5xl font-bold text-on-surface font-mono">{stock.price.toFixed(2)}</span>
            <span className="text-xl text-on-surface-variant font-medium mb-1 font-mono">MAD</span>
          </div>
          <div className="inline-flex items-center gap-1.5 bg-[#4edea3]/10 px-3 py-1 rounded-full border border-secondary/20">
            <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              trending_up
            </span>
            <span className="font-mono text-xs font-bold text-secondary">
              +{stock.changePercentage >= 0 ? '+' : ''}{stock.changePercentage}% ({stock.changeValue.toFixed(2)})
            </span>
            <span className="text-[10px] text-on-surface-variant font-medium ml-1">Today</span>
          </div>
        </section>

        {/* Chart Area */}
        <section className="h-64 w-full relative bg-[#181b25] rounded-xl border border-white/5 overflow-hidden flex flex-col">
          {/* Timeframe selector */}
          <div className="flex justify-between px-4 py-3 border-b border-white/5 text-on-surface-variant text-xs">
            {(['1D', '1W', '1M', '3M', '1Y', 'ALL'] as Timeframe[]).map((tf) => (
              <button 
                key={tf}
                onClick={() => setActiveTimeframe(tf)}
                className={`transition-colors cursor-pointer font-bold ${
                  activeTimeframe === tf ? 'text-primary font-boldScale' : 'hover:text-primary text-on-surface-variant'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
          {/* SVG Sparkline Representation */}
          <div className="flex-1 relative p-4 flex items-end">
            <svg className="w-full h-full drop-shadow-[0_0_8px_rgba(78,222,163,0.4)]" preserveAspectRatio="none" viewBox="0 0 300 40">
              <path 
                d={getPathData()} 
                fill="none" 
                stroke="#4edea3" 
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path 
                d={`${getPathData()} L300,40 L0,40 Z`} 
                fill="url(#chart-gradient)" 
                opacity="0.15"
              />
              <defs>
                <linearGradient id="chart-gradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4edea3" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </section>

        {/* Key Data Grid */}
        <section className="grid grid-cols-2 gap-4">
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[16px]">bar_chart</span> Volume
            </span>
            <span className="font-mono text-sm font-semibold text-on-surface">{stock.volume}</span>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[16px]">account_balance</span> Market Cap
            </span>
            <span className="font-mono text-sm font-semibold text-on-surface">{stock.marketCap}</span>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[16px]">calendar_today</span> P/E Ratio
            </span>
            <span className="font-mono text-sm font-semibold text-on-surface">{stock.peRatio}</span>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[16px]">payments</span> Dividend Yield
            </span>
            <span className="font-mono text-sm font-semibold text-on-surface">{stock.dividendYield}</span>
          </div>
        </section>

        {/* AI Analysis Bento Box */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-semibold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              smart_toy
            </span>
            AI Analysis
          </h2>
          
          <div className="glass-panel rounded-xl p-5 border border-primary/20 flex flex-col gap-4 relative overflow-hidden">
            {/* Score Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 z-10 relative">
              <div className="flex flex-col">
                <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">CasaInvest AI Score</span>
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-3xl font-bold text-primary font-mono">{stock.score}</span>
                  <span className="text-xs text-on-surface-variant mb-1">/100</span>
                </div>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-surface-container-high relative flex items-center justify-center">
                {/* Circular progress overlay */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle 
                    cx="18" cy="18" r="15.15" 
                    fill="none" stroke="#262a34" 
                    strokeWidth="3.5"
                  />
                  <circle 
                    cx="18" cy="18" r="15.15" 
                    fill="none" stroke="#c0c1ff" 
                    strokeWidth="3.5" 
                    strokeDasharray={`${stock.score}, 100`}
                  />
                </svg>
                <span className="material-symbols-outlined text-primary">trending_up</span>
              </div>
            </div>

            {/* Insights */}
            <div className="flex flex-col gap-3.5 z-10 relative">
              <div className="flex items-start gap-3">
                <div className="bg-[#4edea3]/10 p-1.5 rounded-md mt-0.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-on-surface">Revenue Growth</h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">{stock.strengths[0]}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#4edea3]/10 p-1.5 rounded-md mt-0.5">
                  <span className="material-symbols-outlined text-secondary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-on-surface">Strong Dividends</h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">{stock.strengths[1] || 'Consistent dividend policy exceeds peer group.'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-400/10 p-1.5 rounded-md mt-0.5">
                  <span className="material-symbols-outlined text-red-400 text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-on-surface">Macro Volatility</h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">{stock.risks[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Health & Community */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Financial Health bars */}
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant">health_and_safety</span>
              Financial Health
            </h3>
            
            <div className="flex flex-col gap-3 mt-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Liquidity</span>
                <div className="w-24 h-1.5 bg-[#262a34] rounded-full overflow-hidden">
                  <div className="h-full bg-secondary" style={{ width: `${stock.financialHealth.liquidity}%` }} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Profitability</span>
                <div className="w-24 h-1.5 bg-[#262a34] rounded-full overflow-hidden">
                  <div className="h-full bg-secondary" style={{ width: `${stock.financialHealth.profitability}%` }} />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Debt Ratio</span>
                <div className="w-24 h-1.5 bg-[#262a34] rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${stock.financialHealth.debtRatio}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Community Sentiment slider */}
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant">forum</span>
              Community Sentiment
            </h3>
            
            <div className="flex flex-col gap-3 mt-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-secondary">Bullish ({bullishPercent}%)</span>
                <span className="text-red-400">Bearish ({100 - bullishPercent}%)</span>
              </div>
              <div className="h-2 w-full bg-[#262a34] rounded-full overflow-hidden flex">
                <div className="h-full bg-secondary" style={{ width: `${bullishPercent}%` }} />
                <div className="h-full bg-red-400" style={{ width: `${100 - bullishPercent}%` }} />
              </div>

              {userVote ? (
                <div className="text-center text-[10px] text-secondary font-semibold py-1.5 mt-1">
                  Thank you! Your vote has been accounted.
                </div>
              ) : (
                <div className="flex gap-2 mt-1">
                  <button 
                    onClick={() => handleVote('bullish')}
                    className="flex-1 py-2 rounded-lg border border-secondary text-secondary hover:bg-secondary/10 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Vote Bullish
                  </button>
                  <button 
                    onClick={() => handleVote('bearish')}
                    className="flex-1 py-2 rounded-lg border border-red-500/50 text-red-400 hover:bg-red-400/10 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Vote Bearish
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Buy Action sticky bottom */}
        <div className="mt-4 pb-8">
          <button 
            onClick={() => setIsTradeModalOpen(true)}
            className="w-full py-4 rounded-xl bg-primary text-[#1000a9] font-bold text-center hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(192,193,255,0.3)] cursor-pointer text-sm"
          >
            Trade {stock.ticker}
          </button>
        </div>
      </main>

      {/* Trade Modal Overlay */}
      {isTradeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#1c1f29] border border-white/10 rounded-xl max-w-sm w-full p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsTradeModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface hover:text-[#4edea3] transition-colors font-bold cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <h3 className="text-base font-bold text-on-surface mb-2">Trade Order Placement</h3>
            <p className="text-xs text-on-surface-variant mb-6">Create a market execution for {stock.name}.</p>
            
            <form onSubmit={handleExecuteTrade} className="space-y-4">
              <div className="flex rounded-lg overflow-hidden border border-white/10">
                <button 
                  type="button"
                  onClick={() => setTradeAction('BUY')}
                  className={`flex-1 py-2 text-xs font-bold cursor-pointer transition-colors ${
                    tradeAction === 'BUY' ? 'bg-secondary text-[#003824]' : 'bg-[#181b25] text-on-surface-variant'
                  }`}
                >
                  BUY / ACCUMULATE
                </button>
                <button 
                  type="button"
                  onClick={() => setTradeAction('SELL')}
                  className={`flex-1 py-2 text-xs font-bold cursor-pointer transition-colors ${
                    tradeAction === 'SELL' ? 'bg-red-400 text-[#690005]' : 'bg-[#181b25] text-on-surface-variant'
                  }`}
                >
                  SELL / REDUCE
                </button>
              </div>

              <div>
                <label className="block text-[10px] text-on-surface-variant font-semibold mb-1 uppercase">Share Volume</label>
                <input 
                  type="number" 
                  min="1"
                  value={tradeShares}
                  onChange={e => setTradeShares(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-[#181b25] border border-white/10 rounded-lg py-2 px-3 text-sm text-on-surface font-mono font-bold focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-white/5 flex justify-between text-xs">
                <span className="text-on-surface-variant">Estimated value:</span>
                <span className="font-mono text-on-surface font-bold">{(tradeShares * stock.price).toLocaleString()} MAD</span>
              </div>

              <button 
                type="submit"
                className={`w-full py-3.5 rounded-lg text-xs font-bold cursor-pointer shadow-lg hover:opacity-95 transition-all text-center ${
                  tradeAction === 'BUY' ? 'bg-secondary text-[#003824]' : 'bg-red-400 text-[#ffffff]'
                }`}
              >
                Execute Standard Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
