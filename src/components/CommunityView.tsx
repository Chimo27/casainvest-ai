import React, { useState } from 'react';
import { Post, Stock } from '../types';
import { COMPANIES, INITIAL_POSTS, CONTRIBUTORS, TRENDING_TOPICS } from '../data';

interface CommunityViewProps {
  onSelectStock: (ticker: string) => void;
}

export default function CommunityView({ onSelectStock }: CommunityViewProps) {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [newPostText, setNewPostText] = useState("");
  const [selectedStockTicker, setSelectedStockTicker] = useState<string>("");
  const [filterHashtag, setFilterHashtag] = useState<string | null>(null);

  // Handle composing a post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const matchedStock = COMPANIES.find(c => c.ticker === selectedStockTicker);

    const post: Post = {
      id: `post_${Date.now()}`,
      author: {
        name: "Mohamed",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNF8FwR6A314bxavWvM-5G5i-MrpQpGUD_-h81jepGHnHVRjCD59GErv2nYrTQ4VeC5b77EVmzTDhfkHpQ6C5eX7bKBuiAs8wtGGOukj3eFitB33imx_GgWyiSB_RvYPVfXkskiqSlVBVvVS1kqAVgQDTwczlb4h9SKv2uG82Thi3HFA3sfoYsDH4Ocj-1UEGbZXuLKIX9-AwjoAbHx8TbdyBBYNrSuIl6UDZUPSF5aCvJN5N3QXk7NpH5pxcN6tnzYP2CQh02Ctr8",
        role: "Pro Analyst"
      },
      timeAgo: "Just now",
      content: newPostText,
      likes: 0,
      commentsCount: 0,
      stockChip: matchedStock ? {
        ticker: matchedStock.ticker,
        name: matchedStock.name,
        price: matchedStock.price,
        changePercentage: matchedStock.changePercentage
      } : undefined
    };

    setPosts([post, ...posts]);
    setNewPostText("");
    setSelectedStockTicker("");
  };

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = !p.isLiked;
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  const toggleSave = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, isSaved: !p.isSaved };
      }
      return p;
    }));
  };

  const filteredPosts = filterHashtag 
    ? posts.filter(p => p.content.toLowerCase().includes(filterHashtag.toLowerCase()))
    : posts;

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
      {/* Left Column: Feed & Input */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        
        {/* Compose Post Module (Glassmorphic) */}
        <form onSubmit={handleCreatePost} className="bg-surface-container/60 backdrop-blur-md rounded-xl p-4 border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="flex gap-4 relative z-10">
            <img 
              alt="Mohamed avatar" 
              className="w-10 h-10 rounded-full border border-white/10 shrink-0 object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNF8FwR6A314bxavWvM-5G5i-MrpQpGUD_-h81jepGHnHVRjCD59GErv2nYrTQ4VeC5b77EVmzTDhfkHpQ6C5eX7bKBuiAs8wtGGOukj3eFitB33imx_GgWyiSB_RvYPVfXkskiqSlVBVvVS1kqAVgQDTwczlb4h9SKv2uG82Thi3HFA3sfoYsDH4Ocj-1UEGbZXuLKIX9-AwjoAbHx8TbdyBBYNrSuIl6UDZUPSF5aCvJN5N3QXk7NpH5pxcN6tnzYP2CQh02Ctr8"
            />
            <div className="flex-1 flex flex-col gap-3">
              <textarea 
                className="w-full bg-transparent border-none text-on-surface placeholder:text-on-surface-variant/50 focus:ring-0 resize-none text-sm p-0 min-h-[60px]" 
                placeholder="Share your market insights or ask the community..."
                rows={2}
                value={newPostText}
                onChange={e => setNewPostText(e.target.value)}
              />
              
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <select 
                    value={selectedStockTicker}
                    onChange={e => setSelectedStockTicker(e.target.value)}
                    className="bg-[#181b25] text-xs text-on-surface-variant border border-white/10 rounded-lg px-2 py-1 focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="">Tag Stock...</option>
                    {COMPANIES.map(c => (
                      <option key={c.ticker} value={c.ticker}>{c.ticker}</option>
                    ))}
                  </select>
                </div>
                
                <button 
                  type="submit" 
                  className="bg-primary text-[#1000a9] font-semibold text-xs px-4 py-1.5 rounded-full hover:opacity-90 transition-all font-medium shadow-[0_0_15px_rgba(192,193,255,0.2)] cursor-pointer"
                >
                  Post Insight
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Trending Tags Selector Scroller */}
        <div className="w-full overflow-x-auto pb-2 scrollbar-none">
          <div className="flex gap-2 items-center w-max">
            <span className="text-xs text-on-surface-variant mr-1">Trending:</span>
            <button 
              onClick={() => setFilterHashtag(null)}
              className={`text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors cursor-pointer ${
                !filterHashtag ? 'bg-primary text-[#1000a9] font-bold font-mono' : 'bg-[#1c1f29] text-on-surface'
              }`}
            >
              All
            </button>
            <button 
              onClick={() => setFilterHashtag('IAM')}
              className={`text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors cursor-pointer font-mono ${
                filterHashtag === 'IAM' ? 'bg-primary text-[#1000a9] font-bold' : 'bg-[#1c1f29] text-on-surface'
              }`}
            >
              #IAM <span className="text-[#4edea3] ml-1">↑2.1%</span>
            </button>
            <button 
              onClick={() => setFilterHashtag('BCP')}
              className={`text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors cursor-pointer font-mono ${
                filterHashtag === 'BCP' ? 'bg-primary text-[#1000a9] font-bold' : 'bg-[#1c1f29] text-on-surface'
              }`}
            >
              #BCP
            </button>
            <button 
              onClick={() => setFilterHashtag('MASI')}
              className={`text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors cursor-pointer font-mono ${
                filterHashtag === 'MASI' ? 'bg-primary text-[#1000a9] font-bold' : 'bg-[#1c1f29] text-on-surface'
              }`}
            >
              #MASI
            </button>
            <button 
              onClick={() => setFilterHashtag('Casablanca')}
              className={`text-xs px-3 py-1.5 rounded-full border border-white/5 transition-colors cursor-pointer font-mono ${
                filterHashtag === 'Casablanca' ? 'bg-primary text-[#1000a9] font-bold' : 'bg-[#1c1f29] text-on-surface'
              }`}
            >
              #Casablanca
            </button>
          </div>
        </div>

        {/* Feed Container */}
        <div className="flex flex-col gap-4">
          {filteredPosts.map(post => {
            const isAIPost = post.author.name === "CasaInvest AI";
            return (
              <article 
                key={post.id} 
                className={`rounded-xl p-5 border flex flex-col gap-4 relative transition-shadow backdrop-blur-md ${
                  isAIPost 
                    ? 'bg-[#131722] border-primary/20 shadow-[0_4px_20px_rgba(192,193,255,0.03)]' 
                    : 'bg-[#1c1f29]/70 border-white/5 shadow-sm hover:shadow-md'
                }`}
              >
                {isAIPost && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full blur-2xl pointer-events-none" />
                )}

                {/* Header */}
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {isAIPost ? (
                        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-[#1000a9] text-lg">
                          🤖
                        </div>
                      ) : (
                        <img 
                          alt={post.author.name} 
                          className="w-10 h-10 rounded-full object-cover border border-white/10" 
                          src={post.author.avatar}
                        />
                      )}
                      
                      {post.author.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-[#1c1f29] rounded-full p-[2px]">
                          <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                            verified
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <h3 className="text-xs font-bold text-on-surface flex items-center gap-1">
                        {post.author.name}
                        {isAIPost && <span className="material-symbols-outlined text-[14px] text-primary">auto_awesome</span>}
                      </h3>
                      <p className="text-[10px] text-on-surface-variant font-medium">{post.author.role} • {post.timeAgo}</p>
                    </div>
                  </div>
                  
                  {!isAIPost && (
                    <button className="text-primary text-xs font-semibold border border-primary/30 px-3 py-1 rounded-full hover:bg-primary/10 transition-colors cursor-pointer">
                      Follow
                    </button>
                  )}
                </div>

                {/* Content */}
                <div className="text-sm text-on-surface leading-relaxed relative z-10">
                  <p>{post.content}</p>

                  {/* Embedded Stock Chip */}
                  {post.stockChip && (
                    <div 
                      onClick={() => onSelectStock(post.stockChip!.ticker)}
                      className="mt-3 inline-flex items-center gap-3 bg-[#31353f] hover:bg-[#353943] rounded-lg p-2 border border-white/5 cursor-pointer transition-colors"
                    >
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-on-surface font-mono">{post.stockChip.ticker}</span>
                        <span className="text-[10px] text-on-surface-variant">{post.stockChip.name}</span>
                      </div>
                      <div className="h-6 w-px bg-white/10 mx-1" />
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-xs text-on-surface">{post.stockChip.price.toFixed(2)} MAD</span>
                        <span className="text-[10px] text-[#4edea3] flex items-center font-semibold">
                          <span className="material-symbols-outlined text-[12px]">arrow_upward</span> 
                          {post.stockChip.changePercentage}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 pt-3 border-t border-white/5 mt-1 relative z-10">
                  <button 
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs transition-colors group cursor-pointer ${
                      post.isLiked ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform" style={{ fontVariationSettings: post.isLiked ? "'FILL' 1" : "'FILL' 0" }}>
                      thumb_up
                    </span>
                    <span>{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface text-xs transition-colors group cursor-pointer">
                    <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform">
                      chat_bubble
                    </span>
                    <span>{post.commentsCount}</span>
                  </button>
                  
                  <button 
                    onClick={() => toggleSave(post.id)}
                    className={`flex items-center gap-1.5 text-xs transition-colors group cursor-pointer ${
                      post.isSaved ? 'text-[#4edea3]' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px] group-hover:scale-110 transition-transform" style={{ fontVariationSettings: post.isSaved ? "'FILL' 1" : "'FILL' 0" }}>
                      {isAIPost ? "bookmark" : "share"}
                    </span>
                    <span>{isAIPost ? (post.isSaved ? "Saved" : "Save") : "Share"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Right Column: Sidebar (Desktop Only) */}
      <aside className="hidden lg:block lg:col-span-4 space-y-6">
        {/* Trending Widget */}
        <div className="bg-[#1c1f29] rounded-xl border border-white/5 p-5">
          <h2 className="text-base font-semibold text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">trending_up</span>
            Trending Topics
          </h2>
          <div className="flex flex-col gap-3">
            {TRENDING_TOPICS.map((topic, i) => (
              <div 
                key={i} 
                onClick={() => topic.hashtag.startsWith('#') && setFilterHashtag(topic.hashtag.substring(1))}
                className="flex items-center justify-between group cursor-pointer"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors font-mono">
                    {topic.hashtag}
                  </span>
                  <span className="text-[10px] text-on-surface-variant">{topic.postsCount}</span>
                </div>
                {topic.trend && (
                  <span className="font-mono text-xs text-[#4edea3] font-semibold">{topic.trend}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Top Contributors Widget */}
        <div className="bg-[#1c1f29] rounded-xl border border-white/5 p-5">
          <h2 className="text-base font-semibold text-on-surface mb-4">Top Analysts</h2>
          <div className="flex flex-col gap-4">
            {CONTRIBUTORS.map((c, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    alt={c.name} 
                    className="w-8 h-8 rounded-full border border-white/10" 
                    src={c.avatar}
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-on-surface">{c.name}</span>
                    <span className="text-[10px] text-primary font-medium">{c.sector}</span>
                  </div>
                </div>
                <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer flex items-center">
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
