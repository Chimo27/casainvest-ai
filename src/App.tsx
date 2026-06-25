import React, { useState } from 'react';
import { Stock, ChatMessage, PortfolioAsset } from './types';
import { COMPANIES, INITIAL_PORTFOLIO } from './data';
import OnboardingView from './components/OnboardingView';
import HomeView from './components/HomeView';
import CommunityView from './components/CommunityView';
import PortfolioView from './components/PortfolioView';
import AssistantView from './components/AssistantView';
import DetailsView from './components/DetailsView';

type Tab = 'onboarding' | 'home' | 'markets' | 'ai-assistant' | 'community' | 'portfolio' | 'stock-details';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('onboarding');
  const [selectedTicker, setSelectedTicker] = useState<string>('ATW');
  const [portfolio, setPortfolio] = useState<PortfolioAsset[]>(INITIAL_PORTFOLIO);
  
  // Mathematical match to show total value 125,430 MAD
  // Equities: BCP (30 * 275.50 = 8265) + IAM (50 * 105.20 = 5260) = 13,525 MAD
  // Cash/Bonds balance to equal total 125,430 MAD: 111,905 MAD
  const [cashBalance, setCashBalance] = useState<number>(111905);
  const [allTimeProfit, setAllTimeProfit] = useState<number>(9820);
  
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isSendingChat, setIsSendingChat] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState<boolean>(false);

  // Calculate dynamic total portfolio value
  const calculateEquitiesValue = () => {
    return portfolio.reduce((acc, asset) => {
      // Find current stock price from database
      const liveStock = COMPANIES.find(c => c.ticker === asset.ticker);
      const currentPrice = liveStock ? liveStock.price : asset.currentPrice;
      return acc + (asset.shares * currentPrice);
    }, 0);
  };
  
  const totalPortfolioValue = calculateEquitiesValue() + cashBalance;

  // Handle stock navigation details
  const handleSelectStock = (ticker: string) => {
    setSelectedTicker(ticker);
    setCurrentTab('stock-details');
  };

  // Preloaded Assistant Query Helper
  const handlePreloadQuery = (initialQuery?: string) => {
    setCurrentTab('ai-assistant');
    if (initialQuery) {
      // Create user message
      const userMsg: ChatMessage = {
        id: `msg_${Date.now()}`,
        sender: 'user',
        text: initialQuery,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, userMsg]);
      handleSendChatToServer(initialQuery, [...chatHistory, userMsg]);
    }
  };

  const handleSendChatToServer = async (messageText: string, updatedHistory?: ChatMessage[]) => {
    setIsSendingChat(true);
    const historyPayload = (updatedHistory || chatHistory).map(msg => ({
      sender: msg.sender,
      text: msg.text
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText, history: historyPayload })
      });
      const data = await response.json();

      if (data) {
        const assistantMsg: ChatMessage = {
          id: `msg_${Date.now() + 1}`,
          sender: 'assistant',
          text: data.text || "",
          analysisData: data.analysisData || undefined,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatHistory(prev => [...prev, assistantMsg]);
      }
    } catch (err) {
      console.error("Error communicating with chat API:", err);
      // Fallback response
      const fallbackMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        sender: 'assistant',
        text: `Sorry, there was an issue contacting my analysis server. Please ensure your GEMINI_API_KEY is configured in the Secrets panel.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, fallbackMsg]);
    } finally {
      setIsSendingChat(false);
    }
  };

  // Depositing mock funds
  const handleDepositFunds = () => {
    const depositAmount = 25000;
    setCashBalance(prev => prev + depositAmount);
    alert(`Successfully deposited 25,000 MAD! Your investable Cash balance is updated.`);
  };

  // Real Portfolio trading execution
  const handleTradeStock = (ticker: string, action: 'BUY' | 'SELL', shares: number, price: number) => {
    const totalCost = shares * price;

    if (action === 'BUY') {
      if (cashBalance < totalCost) {
        alert(`Insufficient funds! Buying ${shares} shares of ${ticker} requires ${totalCost.toLocaleString()} MAD, but your cash is ${cashBalance.toLocaleString()} MAD.`);
        return;
      }
      setCashBalance(prev => prev - totalCost);
      setPortfolio(prev => {
        const existingIdx = prev.findIndex(item => item.ticker === ticker);
        if (existingIdx > -1) {
          const existing = prev[existingIdx];
          const newShares = existing.shares + shares;
          // Weighted average price
          const newAvgPrice = ((existing.shares * existing.avgPrice) + (shares * price)) / newShares;
          const updated = [...prev];
          updated[existingIdx] = {
            ...existing,
            shares: newShares,
            avgPrice: newAvgPrice,
            currentPrice: price
          };
          return updated;
        } else {
          const liveStock = COMPANIES.find(c => c.ticker === ticker);
          return [...prev, {
            ticker,
            name: liveStock ? liveStock.name : ticker,
            shares,
            avgPrice: price,
            currentPrice: price
          }];
        }
      });
    } else {
      // SELL execution
      const existing = portfolio.find(item => item.ticker === ticker);
      if (!existing || existing.shares < shares) {
        alert(`No sufficient shares! You want to sell ${shares} shares of ${ticker}, but only hold ${existing ? existing.shares : 0} shares.`);
        return;
      }

      setCashBalance(prev => prev + totalCost);
      // Update all-time profit
      const originCost = shares * existing.avgPrice;
      const profitEarned = totalCost - originCost;
      setAllTimeProfit(prev => prev + profitEarned);

      setPortfolio(prev => {
        return prev.map(item => {
          if (item.ticker === ticker) {
            return { ...item, shares: item.shares - shares };
          }
          return item;
        }).filter(item => item.shares > 0);
      });
    }
  };

  // Filter stocks matching Search query
  const filteredStocks = COMPANIES.filter(s => 
    s.ticker.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.sector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Render subview based on selected Tab
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView 
            onSelectStock={handleSelectStock}
            onNavigateToAssistant={handlePreloadQuery}
            onDepositFunds={handleDepositFunds}
          />
        );
      case 'markets':
        return (
          <div className="flex-1 w-full max-w-6xl mx-auto space-y-6 pt-4">
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-on-surface">Casablanca Securities</h2>
              <p className="text-xs text-on-surface-variant">Click any stock to open comprehensive charts and AI forecasting summaries.</p>
              
              <div className="relative mt-2">
                <input 
                  type="text" 
                  placeholder="Search by Ticker, Name, or Sector (e.g., Telecom, IAM)..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1c1f29] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <span className="material-symbols-outlined absolute left-4 top-3 text-on-surface-variant text-xl">search</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredStocks.map((stock) => (
                <div 
                  key={stock.ticker}
                  onClick={() => handleSelectStock(stock.ticker)}
                  className="glass-card rounded-xl p-5 hover:bg-white/5 cursor-pointer border border-white/5 transition-all flex justify-between items-center group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#31353f] flex items-center justify-center font-mono font-bold text-sm text-on-surface border border-white/5 group-hover:border-primary/30 transition-colors">
                      {stock.ticker}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-on-surface leading-tight">{stock.name}</h3>
                      <p className="text-xs text-on-surface-variant mt-0.5">{stock.sector}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-on-surface">{stock.price.toFixed(2)} MAD</p>
                    <p className={`font-mono text-xs font-bold flex items-center gap-0.5 justify-end mt-0.5 ${
                      stock.changePercentage >= 0 ? 'text-secondary' : 'text-red-400'
                    }`}>
                      <span className="material-symbols-outlined text-[14px]">
                        {stock.changePercentage >= 0 ? 'arrow_upward' : 'arrow_downward'}
                      </span>
                      {stock.changePercentage >= 0 ? '+' : ''}{stock.changePercentage}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'ai-assistant':
        return (
          <AssistantView 
            chatHistory={chatHistory}
            onAddMessage={(msg) => setChatHistory(prev => [...prev, msg])}
            onSelectStock={handleSelectStock}
            onSendChatToServer={(text) => handleSendChatToServer(text)}
            isSending={isSendingChat}
          />
        );
      case 'community':
        return <CommunityView onSelectStock={handleSelectStock} />;
      case 'portfolio':
        return (
          <PortfolioView 
            portfolio={portfolio}
            totalValue={totalPortfolioValue}
            allTimeProfit={allTimeProfit}
            onNavigateToMarkets={() => setCurrentTab('markets')}
          />
        );
      case 'stock-details':
        const selected = COMPANIES.find(c => c.ticker === selectedTicker) || COMPANIES[0];
        return (
          <DetailsView 
            stock={selected} 
            onBack={() => setCurrentTab('home')}
            onTradeStock={handleTradeStock}
          />
        );
      default:
        return null;
    }
  };

  if (currentTab === 'onboarding') {
    return <OnboardingView onStart={() => setCurrentTab('home')} />;
  }

  return (
    <div className="min-h-screen bg-[#0f131c] text-on-background font-body-md flex flex-col pb-24 md:pb-8 pt-24 antialiased">
      
      {/* TopAppBar (Shared Header Component) */}
      <header className="fixed top-0 left-0 w-full z-50 px-5 py-4 bg-[#0f131c]/85 backdrop-blur-xl border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setCurrentTab('portfolio')}
            className="w-10 h-10 rounded-full bg-[#181b25] overflow-hidden flex-shrink-0 border border-white/10 cursor-pointer hover:border-primary transition-all"
          >
            <img 
              alt="Mohamed avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNF8FwR6A314bxavWvM-5G5i-MrpQpGUD_-h81jepGHnHVRjCD59GErv2nYrTQ4VeC5b77EVmzTDhfkHpQ6C5eX7bKBuiAs8wtGGOukj3eFitB33imx_GgWyiSB_RvYPVfXkskiqSlVBVvVS1kqAVgQDTwczlb4h9SKv2uG82Thi3HFA3sfoYsDH4Ocj-1UEGbZXuLKIX9-AwjoAbHx8TbdyBBYNrSuIl6UDZUPSF5aCvJN5N3QXk7NpH5pxcN6tnzYP2CQh02Ctr8"
            />
          </div>
          <div>
            <h1 
              onClick={() => setCurrentTab('home')}
              className="text-base font-bold text-on-surface cursor-pointer select-none"
            >
              CasaInvest AI
            </h1>
            <p className="text-[10px] text-on-surface-variant font-medium">Welcome back, Mohamed</p>
          </div>
        </div>

        {/* Header Interactions */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentTab('markets')}
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          
          <button 
            onClick={() => {
              setIsNotificationsEnabled(!isNotificationsEnabled);
              alert(isNotificationsEnabled ? "Notifications muted" : "CasaInvest real-time news push alerts enabled!");
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/5 transition-colors relative cursor-pointer"
          >
            <span className={`material-symbols-outlined ${isNotificationsEnabled ? 'text-primary' : 'text-on-surface-variant'}`}>
              notifications
            </span>
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow px-5 pt-2">
        {renderTabContent()}
      </main>

      {/* Dynamic Navigation System */}
      {/* 1. Desktop Mode Menu */}
      <nav className="hidden md:flex fixed top-4 right-6 h-12 bg-[#1c1f29]/90 backdrop-blur-md rounded-xl border border-white/10 px-4 items-center gap-2 z-50">
        <button 
          onClick={() => setCurrentTab('home')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            currentTab === 'home' ? 'bg-[#31353f] text-secondary font-bold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-sm">home</span>
          <span>Home</span>
        </button>
        <button 
          onClick={() => setCurrentTab('markets')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            currentTab === 'markets' || currentTab === 'stock-details' ? 'bg-[#31353f] text-[#c0c1ff] font-bold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-sm">show_chart</span>
          <span>Markets</span>
        </button>
        <button 
          onClick={() => setCurrentTab('ai-assistant')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            currentTab === 'ai-assistant' ? 'bg-[#31353f] text-[#c0c1ff] font-bold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-sm">smart_toy</span>
          <span>AI Assistant</span>
        </button>
        <button 
          onClick={() => setCurrentTab('community')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            currentTab === 'community' ? 'bg-[#31353f] text-[#c0c1ff] font-bold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-sm">groups</span>
          <span>Community</span>
        </button>
        <button 
          onClick={() => setCurrentTab('portfolio')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            currentTab === 'portfolio' ? 'bg-[#31353f] text-secondary font-bold' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
          <span>Portfolio</span>
        </button>
      </nav>

      {/* 2. Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-[#0a0e17]/95 backdrop-blur-xl border-t border-white/5 shadow-2xl rounded-t-xl">
        <button 
          onClick={() => setCurrentTab('home')}
          className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
            currentTab === 'home' ? 'text-secondary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-lg">home</span>
          <span className="text-[10px] mt-0.5">Home</span>
        </button>
        
        <button 
          onClick={() => setCurrentTab('markets')}
          className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
            currentTab === 'markets' || currentTab === 'stock-details' ? 'text-secondary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-lg">show_chart</span>
          <span className="text-[10px] mt-0.5">Markets</span>
        </button>
        
        <button 
          onClick={() => setCurrentTab('ai-assistant')}
          className={`flex flex-col items-center justify-center transition-all cursor-pointer relative ${
            currentTab === 'ai-assistant' ? 'text-secondary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <div className="absolute -top-7 bg-[#1c1f29] p-2.5 rounded-full border border-white/10 shadow-lg">
            <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
          </div>
          <span className="text-[10px] mt-6">AI Assistant</span>
        </button>
        
        <button 
          onClick={() => setCurrentTab('community')}
          className={`flex flex-col items-[#00a572] items-center justify-center transition-all cursor-pointer ${
            currentTab === 'community' ? 'text-secondary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-lg">groups</span>
          <span className="text-[10px] mt-0.5">Community</span>
        </button>
        
        <button 
          onClick={() => setCurrentTab('portfolio')}
          className={`flex flex-col items-center justify-center transition-all cursor-pointer ${
            currentTab === 'portfolio' ? 'text-secondary scale-110 font-bold' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-lg">account_balance_wallet</span>
          <span className="text-[10px] mt-0.5">Portfolio</span>
        </button>
      </nav>
    </div>
  );
}
