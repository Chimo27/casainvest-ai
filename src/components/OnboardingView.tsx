import React from 'react';

interface OnboardingProps {
  onStart: () => void;
}

export default function OnboardingView({ onStart }: OnboardingProps) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#0f131c]">
      {/* Hero Illustration Canvas */}
      <div className="relative flex-1 w-full h-[50dvh] md:h-[55dvh] flex items-center justify-center overflow-hidden">
        {/* Radial gradient behind image to simulate depth/glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(128,131,255,0.15)_0%,_rgba(15,19,28,1)_70%)] z-0" />
        
        {/* Premium 3D Illustration */}
        <img 
          alt="CasaInvest AI Global Finance Visualization" 
          className="relative z-10 w-full h-full object-cover object-top opacity-90 mix-blend-screen" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9zcjrRZnKm-FGzdviJTpE0-ZY8fvGaoSRStDjz47dGKpyPuOA1wShREqWXU3TvzRxDnFMBXwJMRVrEWFsPbKtmoRCDgJP9-u6IWfFANDFjD1NsPB51GphbTfsLrVbwAuILx3QJYRw-nI24laJB91fG-3t2zXaxkKOEdHmhd3eWhKTpfXmvTBOFRc-5PaAcHqEn15jmtlcv5JUUWoPTgAU-LTS22iybVX-KlaU0ICRGeed-uhgTcqDVZgE-FU6t7TFotwx215i7UXx"
        />
        {/* Bottom fade to blend with content section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0f131c] to-transparent z-20" />
      </div>

      {/* Content & Actions Canvas */}
      <main className="relative z-30 w-full max-w-xl mx-auto px-6 pb-12 pt-4 bg-[#0f131c] flex flex-col justify-end">
        {/* Brand / Logo mark (Subtle) */}
        <div className="flex items-center gap-2 mb-6 animate-fade-up">
          <div className="w-8 h-8 rounded-lg bg-surface-container-high border border-white/5 flex items-center justify-center shadow-[inset_0_0_10px_rgba(192,193,255,0.1)]">
            <span className="material-symbols-outlined text-primary text-[18px]">
              query_stats
            </span>
          </div>
          <span className="font-semibold text-xl text-on-surface tracking-tight">CasaInvest AI</span>
        </div>

        {/* Welcome Message */}
        <div className="mb-10 animate-fade-up">
          <h1 className="text-3xl font-bold text-on-surface mb-3 leading-tight">
            Invest smarter with AI-powered <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-container to-secondary">
              Casablanca Stock Market
            </span>{' '}
            insights.
          </h1>
          <p className="text-base text-on-surface-variant max-w-md">
            Harness institutional-grade analytics and real-time neural forecasting tailored for the Moroccan exchange.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pb-8">
          <button 
            id="btn-create-account"
            onClick={onStart}
            className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-primary-container to-inverse-primary p-[1px] transition-transform active:scale-[0.98] cursor-pointer"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-full h-full bg-gradient-to-r from-[#8083ff] to-[#494bd6] rounded-[11px] py-4 flex items-center justify-center gap-2">
              <span className="text-sm text-white font-bold tracking-wide">Create Account</span>
              <span className="material-symbols-outlined text-white text-[18px]">
                arrow_forward
              </span>
            </div>
          </button>
          
          <button 
            id="btn-login"
            onClick={onStart}
            className="w-full py-4 rounded-xl border border-outline-variant bg-[#0a0e17] hover:bg-[#1c1f29] transition-colors active:scale-[0.98] flex items-center justify-center cursor-pointer"
          >
            <span className="text-sm text-primary font-bold tracking-wide">Login</span>
          </button>
        </div>
      </main>
    </div>
  );
}
