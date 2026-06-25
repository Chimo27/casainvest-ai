import React from 'react';
import { PortfolioAsset } from '../types';

interface PortfolioViewProps {
  portfolio: PortfolioAsset[];
  totalValue: number;
  allTimeProfit: number;
  onNavigateToMarkets: () => void;
}

export default function PortfolioView({ 
  portfolio, 
  totalValue, 
  allTimeProfit,
  onNavigateToMarkets
}: PortfolioViewProps) {
  
  // Calculate aggregate profit percentage
  const totalCost = totalValue - allTimeProfit;
  const profitPct = totalCost > 0 ? (allTimeProfit / totalCost) * 100 : 8.5;

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto py-4 space-y-6 flex flex-col md:flex-row gap-8">
      {/* Left Column: Summary & Allocation */}
      <div className="w-full md:w-5/12 space-y-4">
        
        {/* Total Portfolio Value Card */}
        <section className="glass-card rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-50">
            <span className="material-symbols-outlined text-primary text-4xl">account_balance_wallet</span>
          </div>
          
          <div className="space-y-1 relative z-10">
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">Total Portfolio Value</p>
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface text-gradient font-mono">
              {totalValue.toLocaleString()} <span className="text-lg">MAD</span>
            </h2>
          </div>
          
          <div className="mt-6 flex items-center gap-4 relative z-10">
            <div className="bg-[#4edea3]/10 px-3 py-1.5 rounded-full flex items-center gap-1">
              <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                trending_up
              </span>
              <span className="font-mono text-xs text-secondary font-bold">+{profitPct.toFixed(1)}%</span>
            </div>
            
            <div className="text-sm text-on-surface-variant font-medium">
              All Time P/L: <span className="text-secondary font-mono font-bold">+{allTimeProfit.toLocaleString()} MAD</span>
            </div>
          </div>

          {/* AI Insight */}
          <div className="mt-6 pt-4 border-t border-white/5 flex items-start gap-3 relative z-10">
            <span className="material-symbols-outlined text-primary text-lg mt-0.5">auto_awesome</span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your portfolio volatility is 12% lower than the MASI benchmark. Consider increasing exposure to tech sector for balanced growth.
            </p>
          </div>
        </section>

        {/* Asset Allocation Donut Graphic */}
        <section className="glass-card rounded-xl p-6 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-full flex justify-between items-center mb-6">
            <h3 className="text-base font-semibold text-on-surface">Asset Allocation</h3>
            <span className="material-symbols-outlined text-on-surface-variant">pie_chart</span>
          </div>

          {/* Visual SVG Donut Chart */}
          <div className="relative w-48 h-48 rounded-full border-[16px] border-[#1c1f29] flex items-center justify-center mb-6 shadow-inner">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              {/* Equities segment */}
              <circle 
                cx="18" cy="18" r="15.915" 
                fill="none" stroke="#c0c1ff" 
                strokeWidth="4" 
                strokeDasharray="65 100" 
                strokeDashoffset="0"
                className="opacity-90"
              />
              {/* Bonds segment */}
              <circle 
                cx="18" cy="18" r="15.915" 
                fill="none" stroke="#4edea3" 
                strokeWidth="4" 
                strokeDasharray="25 100" 
                strokeDashoffset="-65"
                className="opacity-90"
              />
              {/* Cash segment */}
              <circle 
                cx="18" cy="18" r="15.915" 
                fill="none" stroke="#31353f" 
                strokeWidth="4" 
                strokeDasharray="10 100" 
                strokeDashoffset="-90"
                className="opacity-90"
              />
            </svg>
            
            <div className="text-center z-10">
              <span className="block text-2xl font-bold text-on-surface font-mono">{portfolio.length}</span>
              <span className="block text-[10px] text-on-surface-variant font-medium">Assets</span>
            </div>
          </div>

          <div className="w-full flex justify-center gap-4 flex-wrap text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-on-surface font-medium">Equities (65%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#4edea3]" />
              <span className="text-on-surface font-medium">Bonds (25%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#31353f]" />
              <span className="text-on-surface font-medium">Cash (10%)</span>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Holdings */}
      <div className="w-full md:w-7/12 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base font-semibold text-on-surface">Current Holdings</h3>
          <button className="text-xs text-primary font-bold hover:opacity-80 transition-colors flex items-center gap-1 cursor-pointer">
            Sort by Value <span className="material-symbols-outlined text-sm">arrow_drop_down</span>
          </button>
        </div>

        {/* Holdings Lists */}
        {portfolio.map((asset, idx) => {
          const totalHoldingValue = asset.shares * asset.currentPrice;
          const totalCost = asset.shares * asset.avgPrice;
          const pnl = totalHoldingValue - totalCost;
          const isGain = pnl >= 0;

          // Short prefix like "IA" or "BC"
          const prefix = asset.ticker.substring(0, 2);

          return (
            <div 
              key={idx} 
              className="glass-card rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-colors border border-white/5 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#31353f] flex items-center justify-center text-on-surface font-bold text-sm border border-white/5 group-hover:border-primary/30 transition-colors">
                  {prefix}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface leading-tight">{asset.name}</h4>
                  <p className="text-[10px] text-on-surface-variant font-mono">{asset.ticker} • {asset.shares} Shares</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-bold text-on-surface">{totalHoldingValue.toLocaleString()} MAD</p>
                <p className={`font-mono text-[10px] flex items-center justify-end gap-0.5 mt-0.5 font-bold ${
                  isGain ? 'text-secondary' : 'text-red-400'
                }`}>
                  <span className="material-symbols-outlined text-[12px]">
                    {isGain ? 'arrow_upward' : 'arrow_downward'}
                  </span>
                  {Math.abs(pnl).toLocaleString()} MAD {isGain ? '(Avg)' : '(Loss)'}
                </p>
              </div>
            </div>
          );
        })}

        {/* Empty State / Add more assets trigger */}
        <div 
          onClick={onNavigateToMarkets}
          className="border border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <span className="material-symbols-outlined text-on-surface-variant text-3xl mb-2">add_circle</span>
          <p className="text-sm font-bold text-on-surface">Discover more assets</p>
          <p className="text-xs text-on-surface-variant mt-1">Explore MASI top performers</p>
        </div>
      </div>
    </div>
  );
}
