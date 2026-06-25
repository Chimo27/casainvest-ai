import React, { useEffect, useState } from 'react';
import { Stock } from '../types';
import { COMPANIES } from '../data';

interface HomeViewProps {
  onSelectStock: (ticker: string) => void;
  onNavigateToAssistant: (initialQuery?: string) => void;
  onDepositFunds: () => void;
}

export default function HomeView({ 
  onSelectStock, 
  onNavigateToAssistant,
  onDepositFunds 
}: HomeViewProps) {
  const [aiSignal, setAiSignal] = useState({
    trend: "Positive Trend",
    confidence: 72,
    recommendation: "Algorithm detects increasing institutional volume in telecom and banking sectors. Recommend holding core positions."
  });
  const [isLoadingSignal, setIsLoadingSignal] = useState(true);

  // Fetch AI signal from server on mount
  useEffect(() => {
    let active = true;
    fetch('/api/ai-signal', { method: 'POST' })
      .then(res => res.json())
      .then(data => {
        if (active && data && data.trend) {
          setAiSignal(data);
        }
      })
      .catch(err => console.warn("Fallback to static signal", err))
      .finally(() => {
        if (active) setIsLoadingSignal(false);
      });
    return () => { active = false; };
  }, []);

  // Filter stocks for Gainers or Losers
  const gainers = [...COMPANIES]
    .filter(s => s.changePercentage > 0)
    .sort((a, b) => b.changePercentage - a.changePercentage);

  const losers = [...COMPANIES]
    .filter(s => s.changePercentage <= 0)
    .sort((a, b) => a.changePercentage - b.changePercentage);

  return (
    <div className="flex-1 flex flex-col gap-6 w-full max-w-7xl mx-auto md:flex-row md:items-start pt-4">
      {/* Left Column (Main Stats & Signal) */}
      <div className="w-full md:w-2/3 flex flex-col gap-6">
        
        {/* Index Cards (Horizontal Scroll) */}
        <section className="w-full overflow-x-auto no-scrollbar pb-2">
          <div className="flex gap-4 min-w-max">
            {/* MASI Card */}
            <div className="glass-panel p-4 rounded-xl w-64 flex flex-col gap-2 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs text-on-surface-variant font-medium">MASI</h3>
                  <p className="text-xl font-bold text-on-surface font-mono">12,450.20</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-opacity-15 absolute -right-2 -top-2 text-6xl">
                  trending_up
                </span>
              </div>
              <div className="flex items-center gap-1 text-secondary">
                <span className="material-symbols-outlined text-[16px]">arrow_drop_up</span>
                <span className="font-mono text-xs font-semibold">+1.24%</span>
              </div>
            </div>

            {/* MASI 20 Card */}
            <div className="glass-panel p-4 rounded-xl w-64 flex flex-col gap-2 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs text-on-surface-variant font-medium">MASI 20</h3>
                  <p className="text-xl font-bold text-on-surface font-mono">1,015.80</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-opacity-15 absolute -right-2 -top-2 text-6xl">
                  trending_up
                </span>
              </div>
              <div className="flex items-center gap-1 text-secondary">
                <span className="material-symbols-outlined text-[16px]">arrow_drop_up</span>
                <span className="font-mono text-xs font-semibold">+0.85%</span>
              </div>
            </div>

            {/* FTSE CSE Card */}
            <div className="glass-panel p-4 rounded-xl w-64 flex flex-col gap-2 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs text-on-surface-variant font-medium">FTSE CSE Morocco 15</h3>
                  <p className="text-xl font-bold text-on-surface font-mono">11,540.35</p>
                </div>
                <span className="material-symbols-outlined text-red-400 text-opacity-15 absolute -right-2 -top-2 text-6xl">
                  trending_down
                </span>
              </div>
              <div className="flex items-center gap-1 text-red-400">
                <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
                <span className="font-mono text-xs font-semibold">-0.12%</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Market Signal */}
        <section className="ai-border-glow glass-panel rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined ai-gradient-text" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
            <h2 className="text-lg ai-gradient-text font-bold">AI Market Signal</h2>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-on-surface">{aiSignal.trend}</span>
              <span className="text-xs text-secondary font-medium">{aiSignal.confidence}% Confidence Score</span>
            </div>
            
            <div className="w-16 h-16 rounded-full border-4 border-surface-container-high flex items-center justify-center relative">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path 
                  className="text-[#262a34]" 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3"
                />
                <path 
                  className="text-secondary" 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeDasharray={`${aiSignal.confidence}, 100`} 
                  strokeWidth="3"
                />
              </svg>
              <span className="text-xs text-on-surface font-bold">{aiSignal.confidence}%</span>
            </div>
          </div>

          <p className="text-sm text-on-surface-variant leading-relaxed mt-2 border-t border-white/5 pt-3">
            {aiSignal.recommendation}
          </p>
        </section>

        {/* Movers Sections (Bento Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          
          {/* Top Gainers */}
          <section className="glass-panel rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  trending_up
                </span> 
                Top Gainers
              </h3>
            </div>
            
            <div className="flex flex-col gap-2">
              {gainers.map(stock => (
                <div 
                  key={stock.ticker}
                  onClick={() => onSelectStock(stock.ticker)}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#181b25] hover:bg-[#31353f] transition-colors cursor-pointer border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xs font-mono">
                      {stock.ticker}
                    </div>
                    <div>
                      <div className="text-sm text-on-surface font-semibold max-w-[120px] truncate">{stock.name}</div>
                      <div className="text-xs text-on-surface-variant">{stock.sector}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm text-on-surface">{stock.price.toFixed(2)}</div>
                    <div className="text-xs text-secondary font-semibold">+{stock.changePercentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top Losers */}
          <section className="glass-panel rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-red-400" style={{ fontVariationSettings: "'FILL' 1" }}>
                  trending_down
                </span> 
                Top Losers
              </h3>
            </div>
            
            <div className="flex flex-col gap-2">
              {losers.map(stock => (
                <div 
                  key={stock.ticker}
                  onClick={() => onSelectStock(stock.ticker)}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#181b25] hover:bg-[#31353f] transition-colors cursor-pointer border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-400/10 flex items-center justify-center text-red-400 font-bold text-xs font-mono">
                      {stock.ticker}
                    </div>
                    <div>
                      <div className="text-sm text-on-surface font-semibold max-w-[120px] truncate">{stock.name}</div>
                      <div className="text-xs text-on-surface-variant">{stock.sector}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm text-on-surface">{stock.price.toFixed(2)}</div>
                    <div className="text-xs text-red-400 font-semibold">{stock.changePercentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Right Column (Sidebar Gauges & Actions) */}
      <div className="w-full md:w-1/3 flex flex-col gap-6">
        
        {/* Market Sentiment Gauge */}
        <section className="glass-panel rounded-xl p-5 flex flex-col gap-4 items-center">
          <h3 className="text-base font-semibold text-on-surface w-full text-left mb-1">Market Sentiment</h3>
          
          <div className="relative w-48 h-24 overflow-hidden flex justify-center mt-2">
            {/* Gauge Arc Background */}
            <div className="absolute w-48 h-48 rounded-full border-[20px] border-[#262a34] top-0" />
            {/* Gauge Arc Foreground (Bullish) */}
            <div 
              className="absolute w-48 h-48 rounded-full border-[20px] border-secondary top-0" 
              style={{ 
                clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)", 
                transform: "rotate(-35deg)" 
              }} 
            />
            {/* Needle */}
            <div 
              className="absolute bottom-0 w-1.5 h-20 bg-on-surface origin-bottom rounded-t-full shadow-lg z-10" 
              style={{ transform: "rotate(30deg)" }}
            />
            {/* Center Pivot */}
            <div className="absolute bottom-[-6px] w-3 h-3 bg-primary rounded-full z-20" />
          </div>
          
          <div className="flex justify-between w-full px-4 mt-2 text-xs font-medium">
            <span className="text-red-400">Bearish</span>
            <span className="text-on-surface-variant">Neutral</span>
            <span className="text-secondary font-bold">Bullish</span>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="glass-panel rounded-xl p-4 grid grid-cols-2 gap-3">
          <button 
            onClick={() => onNavigateToAssistant("Analyze IAM stock")}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#1c1f29] hover:bg-[#31353f] transition-colors border border-white/5 gap-2 cursor-pointer group"
          >
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">add_chart</span>
            <span className="text-xs font-semibold text-on-surface text-center">New Analysis</span>
          </button>
          
          <button 
            onClick={onDepositFunds}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#1c1f29] hover:bg-[#31353f] transition-colors border border-white/5 gap-2 cursor-pointer group"
          >
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">account_balance_wallet</span>
            <span className="text-xs font-semibold text-on-surface text-center">Deposit Funds</span>
          </button>
        </section>
      </div>
    </div>
  );
}
