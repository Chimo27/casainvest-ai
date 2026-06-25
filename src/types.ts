export interface Stock {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  changePercentage: number;
  changeValue: number;
  volume: string;
  marketCap: string;
  peRatio: number;
  dividendYield: string;
  score: number;
  description: string;
  strengths: string[];
  risks: string[];
  news: { title: string; source: string; time: string; sentiment: 'positive' | 'neutral' | 'negative' }[];
  financialHealth: {
    liquidity: number; // percentage, e.g. 75
    profitability: number; // percentage, e.g. 80
    debtRatio: number; // percentage, e.g. 50
  };
  communitySentiment: {
    bullish: number; // e.g. 68
    bearish: number; // e.g. 32
    votesCount: number;
  };
  priceHistory: { date: string; value: number }[];
}

export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
    verified?: boolean;
  };
  timeAgo: string;
  content: string;
  tags?: string[];
  likes: number;
  commentsCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  stockChip?: {
    ticker: string;
    name: string;
    price: number;
    changePercentage: number;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
  analysisData?: {
    ticker: string;
    name: string;
    sector: string;
    price: number;
    changePercentage: number;
    description: string;
    strengths: string[];
    risks: string[];
    aiSignal: string; // e.g. 'Accumulate' or 'Hold'
  };
}

export interface PortfolioAsset {
  ticker: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
}
