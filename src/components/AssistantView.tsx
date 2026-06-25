import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';

interface AssistantViewProps {
  chatHistory: ChatMessage[];
  onAddMessage: (message: ChatMessage) => void;
  onSelectStock: (ticker: string) => void;
  onSendChatToServer: (messageText: string) => Promise<void>;
  isSending: boolean;
}

export default function AssistantView({
  chatHistory,
  onAddMessage,
  onSelectStock,
  onSendChatToServer,
  isSending
}: AssistantViewProps) {
  const [inputText, setInputText] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isSending]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isSending) return;

    const query = inputText;
    setInputText("");

    // Add user message locally
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddMessage(userMsg);

    // Call server to trigger Gemini API response
    onSendChatToServer(query);
  };

  const handleSuggestionClick = (query: string) => {
    if (isSending) return;
    setInputText(query);
    // Submit query immediately
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddMessage(userMsg);
    onSendChatToServer(query);
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-160px)] md:h-[calc(100vh-100px)] relative">
      
      {/* Scrollable Chat Area */}
      <div className="flex-1 overflow-y-auto pb-32 px-2 flex flex-col gap-4 no-scrollbar">
        
        {/* Welcome State Greeting */}
        {chatHistory.length === 0 && (
          <div className="flex flex-col gap-2 items-center text-center mt-12 mb-8">
            <div className="w-16 h-16 rounded-full bg-[#1c1f29] ai-border-glow flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                smart_toy
              </span>
            </div>
            <h2 className="text-lg font-bold text-on-surface">CasaInvest AI Assistant</h2>
            <p className="text-xs text-on-surface-variant max-w-sm">
              I can analyze Casablanca Stock Exchange companies, track market trends, and provide investment insights.
            </p>

            <div className="flex flex-wrap gap-2 justify-center max-w-md mt-6">
              <button 
                onClick={() => handleSuggestionClick("Analyze IAM stock")}
                className="text-xs bg-[#1c1f29] hover:bg-[#31353f] text-on-surface-variant hover:text-on-surface px-4 py-2 rounded-xl border border-white/5 transition-all cursor-pointer font-medium font-mono"
              >
                Analyze IAM stock
              </button>
              <button 
                onClick={() => handleSuggestionClick("Check Attijariwafa Bank ATW price and news")}
                className="text-xs bg-[#1c1f29] hover:bg-[#31353f] text-on-surface-variant hover:text-on-surface px-4 py-2 rounded-xl border border-white/5 transition-all cursor-pointer font-medium font-mono"
              >
                Analyse ATW Bank
              </button>
              <button 
                onClick={() => handleSuggestionClick("Give me a general overview of Casablanca Stock Exchange")}
                className="text-xs bg-[#1c1f29] hover:bg-[#31353f] text-on-surface-variant hover:text-on-surface px-4 py-2 rounded-xl border border-white/5 transition-all cursor-pointer font-medium"
              >
                Casablanca market overview
              </button>
            </div>
          </div>
        )}

        {/* Conversation Logs */}
        {chatHistory.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-2`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-[#31353f] flex items-center justify-center flex-shrink-0 mr-3 mt-1 border border-primary/20 shadow-lg">
                  <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                    smart_toy
                  </span>
                </div>
              )}

              <div 
                className={`${
                  isUser 
                    ? 'bg-[#1c1f29] border border-white/5 rounded-xl rounded-tr-sm px-4 py-2.5 max-w-[85%]' 
                    : 'glass-panel border border-white/5 rounded-xl rounded-tl-sm p-5 max-w-[90%] md:max-w-[75%] shadow-lg'
                }`}
              >
                {isUser ? (
                  <p className="text-sm text-on-surface leading-relaxed">{msg.text}</p>
                ) : (
                  <div>
                    {/* Raw Text Output */}
                    {msg.text && (
                      <div className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </div>
                    )}

                    {/* Rich Stock Analyzer Card (Rendered if analysisData exists) */}
                    {msg.analysisData && (
                      <div className={msg.text ? 'mt-4 border-t border-white/10 pt-4' : ''}>
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#31353f] flex items-center justify-center font-mono font-bold text-sm text-on-surface">
                              {msg.analysisData.ticker}
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-on-surface leading-tight">{msg.analysisData.name}</h3>
                              <p className="text-[10px] text-on-surface-variant">{msg.analysisData.sector}</p>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-mono text-sm font-bold text-on-surface">{msg.analysisData.price.toFixed(2)} MAD</p>
                            <p className={`text-[10px] flex items-center justify-end gap-0.5 font-bold ${
                              msg.analysisData.changePercentage >= 0 ? 'text-secondary' : 'text-red-400'
                            }`}>
                              <span className="material-symbols-outlined text-[12px]">
                                {msg.analysisData.changePercentage >= 0 ? 'trending_up' : 'trending_down'}
                              </span>
                              {msg.analysisData.changePercentage >= 0 ? '+' : ''}{msg.analysisData.changePercentage}%
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                          {msg.analysisData.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                          {/* Strengths */}
                          <div className="bg-[#0a0e17]/50 rounded-lg p-3 border border-secondary/10">
                            <div className="flex items-center gap-2 mb-2 text-secondary font-bold text-[10px] uppercase tracking-wider">
                              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                              <span>Strengths</span>
                            </div>
                            <ul className="text-[10px] text-on-surface-variant space-y-1">
                              {msg.analysisData.strengths.map((str, i) => (
                                <li key={i}>• {str}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Risks */}
                          <div className="bg-[#0a0e17]/50 rounded-lg p-3 border border-red-500/10">
                            <div className="flex items-center gap-2 mb-2 text-red-400 font-bold text-[10px] uppercase tracking-wider">
                              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                              <span>Risks</span>
                            </div>
                            <ul className="text-[10px] text-on-surface-variant space-y-1">
                              {msg.analysisData.risks.map((risk, i) => (
                                <li key={i}>• {risk}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Recommendation Banner */}
                        <div className="flex items-center justify-between bg-[#1c1f29] rounded-lg p-2 px-3 border border-white/5">
                          <span className="text-[10px] text-on-surface-variant font-medium">AI Consensus Signal</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[8px] tracking-wide font-bold uppercase rounded-full bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 font-mono">
                              {msg.analysisData.aiSignal}
                            </span>
                          </div>
                        </div>

                        {/* Quick Action Triggers */}
                        <div className="mt-4 flex gap-2">
                          <button 
                            onClick={() => onSelectStock(msg.analysisData!.ticker)}
                            className="px-3 py-1.5 rounded-full border border-outline-variant/30 text-[10px] font-semibold text-on-surface hover:bg-white/5 transition-colors cursor-pointer"
                          >
                            Show Chart
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Animated Typing Indicator */}
        {isSending && (
          <div className="flex justify-start mb-2">
            <div className="w-8 h-8 rounded-full bg-[#31353f] flex items-center justify-center flex-shrink-0 mr-3 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                smart_toy
              </span>
            </div>
            <div className="glass-panel border border-white/5 rounded-xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Persistent Sticky Typing Form */}
      <div className="absolute bottom-4 left-0 w-full bg-gradient-to-t from-[#0f131c] via-[#0f131c] to-transparent pt-3">
        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto flex items-end gap-2">
          <div className="relative flex-1 bg-surface-container-high border border-outline-variant/30 focus-within:border-primary/50 rounded-2xl transition-all duration-300">
            <textarea 
              className="w-full bg-transparent border-none text-[13px] text-on-surface placeholder:text-on-surface-variant/50 focus:ring-0 resize-none py-3.5 pl-4 pr-12 max-h-[80px] min-h-[48px] focus:outline-none" 
              placeholder="Ask about a company, sector, or trend..." 
              rows={1}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
            />
          </div>
          <button 
            type="submit" 
            disabled={isSending || !inputText.trim()}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8083ff] to-[#c0c1ff] flex items-center justify-center text-[#1000a9] shadow-lg hover:opacity-90 transition-all flex-shrink-0 cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
