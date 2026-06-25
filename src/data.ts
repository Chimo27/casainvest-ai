import { Stock, Post, PortfolioAsset } from './types';

export const COMPANIES: Stock[] = [
  {
    ticker: "ATW",
    name: "Attijariwafa Bank",
    sector: "Financials",
    price: 450.00,
    changePercentage: 1.2,
    changeValue: 5.40,
    volume: "1.2M",
    marketCap: "96.5B MAD",
    peRatio: 12.4,
    dividendYield: "4.5%",
    score: 82,
    description: "Attijariwafa Bank is Morocco's largest banking group and a leading financial powerhouse on the African continent. It maintains strong performance driven by retail banking expansion and dynamic corporate lending.",
    strengths: [
      "Consistent QoQ growth in commercial banking sector.",
      "Historical reliability in dividend payouts exceeding sector average.",
      "Vast pan-African footprint shielding regional banking shocks."
    ],
    risks: [
      "Exposure to regional economic fluctuations poses short-term risks.",
      "Tightening monetary regulations by Bank Al-Maghrib.",
      "Rising cost of risk in consumer lending divisions."
    ],
    news: [
      { title: "Attijariwafa Bank Reports Record Net Income for Q1 2026", source: "Casablanca Financial", time: "2h ago", sentiment: "positive" },
      { title: "Moroccan Banks Adapt to New ESG Regulatory Standards", source: "EcoActu", time: "1d ago", sentiment: "neutral" },
      { title: "African Expansion Yields High Returns for Attijariwafa Group", source: "Bourse News", time: "3d ago", sentiment: "positive" }
    ],
    financialHealth: {
      liquidity: 75,
      profitability: 80,
      debtRatio: 50
    },
    communitySentiment: {
      bullish: 68,
      bearish: 32,
      votesCount: 412
    },
    priceHistory: [
      { date: "May 20", value: 412.00 },
      { date: "May 25", value: 420.00 },
      { date: "May 30", value: 415.00 },
      { date: "Jun 04", value: 432.00 },
      { date: "Jun 09", value: 425.00 },
      { date: "Jun 14", value: 442.00 },
      { date: "Jun 16", value: 450.00 }
    ]
  },
  {
    ticker: "BCP",
    name: "Banque Centrale Populaire",
    sector: "Financials",
    price: 275.50,
    changePercentage: 2.4,
    changeValue: 6.45,
    volume: "840K",
    marketCap: "52.4B MAD",
    peRatio: 11.2,
    dividendYield: "4.8%",
    score: 79,
    description: "Banque Centrale Populaire is a leading cooperative bank in Morocco. It commands a deep presence in the savings segment and boasts a strong deposit base from Moroccan citizens worldwide.",
    strengths: [
      "Dominant deposit market share in the local cooperators network.",
      "Unrivaled connection with Moroccan expats (MDM segment).",
      "Robust capital buffer shielding credit default risks."
    ],
    risks: [
      "Sensitivity to agricultural cycles impacting rural cooperatives.",
      "High competition on commission-free retail digital savings.",
      "Limited international diversification outside West Africa."
    ],
    news: [
      { title: "BCP launches new high-yield diaspora deposit products", source: "Actu Maroc", time: "4h ago", sentiment: "positive" },
      { title: "Cooperative banks show resilience amidst interest rate hikes", source: "Financial Times Morocco", time: "1d ago", sentiment: "positive" }
    ],
    financialHealth: {
      liquidity: 82,
      profitability: 74,
      debtRatio: 40
    },
    communitySentiment: {
      bullish: 75,
      bearish: 25,
      votesCount: 284
    },
    priceHistory: [
      { date: "May 20", value: 260.00 },
      { date: "May 25", value: 265.00 },
      { date: "May 30", value: 268.00 },
      { date: "Jun 04", value: 270.00 },
      { date: "Jun 14", value: 272.00 },
      { date: "Jun 16", value: 275.50 }
    ]
  },
  {
    ticker: "IAM",
    name: "Maroc Telecom",
    sector: "Telecommunications",
    price: 105.20,
    changePercentage: -1.5,
    changeValue: -1.60,
    volume: "1.5M",
    marketCap: "92.3B MAD",
    peRatio: 14.2,
    dividendYield: "5.2%",
    score: 85,
    description: "Maroc Telecom (Itissalat Al-Maghrib) is the historical and leading telecom operator in Morocco. It remains a high-dividend defensive anchor in the Casablanca Stock Exchange with expansive subsidiary growth in Sub-Saharan Africa.",
    strengths: [
      "Absolute market dominance in broadband and cellular infrastructure.",
      "Premium, consistent historical yield on dividend pay-outs.",
      "Expanding presence and rising cash returns from African Moov networks."
    ],
    risks: [
      "Stringent regulators fines and ongoing domestic anti-trust litigations.",
      "Aggressive cellular pricing pressures from rivals Inwi and Orange.",
      "Heavy cash allocations needed for imminent nationwide 5G setups."
    ],
    news: [
      { title: "Maroc Telecom expands mobile money integration across West Africa", source: "Telecom Review", time: "1d ago", sentiment: "positive" },
      { title: "Regulatory pressure weighs on short-term telecom outlook", source: "Medias24", time: "2d ago", sentiment: "negative" }
    ],
    financialHealth: {
      liquidity: 65,
      profitability: 88,
      debtRatio: 65
    },
    communitySentiment: {
      bullish: 60,
      bearish: 40,
      votesCount: 520
    },
    priceHistory: [
      { date: "May 20", value: 110.00 },
      { date: "May 25", value: 108.50 },
      { date: "May 30", value: 109.20 },
      { date: "Jun 04", value: 107.00 },
      { date: "Jun 14", value: 106.80 },
      { date: "Jun 16", value: 105.20 }
    ]
  },
  {
    ticker: "LHM",
    name: "LafargeHolcim",
    sector: "Materials",
    price: 1820.00,
    changePercentage: -0.9,
    changeValue: -16.50,
    volume: "210K",
    marketCap: "42.8B MAD",
    peRatio: 16.8,
    dividendYield: "3.9%",
    score: 72,
    description: "LafargeHolcim Maroc is the national leader in cement, concrete, and construction material manufacturing. It plays a foundational role in Morocco's massive infrastructure and renewable energy megaprojects.",
    strengths: [
      "Unrivaled supply chain and production capacity across central Morocco.",
      "Preferred bidder status for all major government development programs.",
      "Substantial adoption of green production fuels lowering carbon taxation risks."
    ],
    risks: [
      "Direct exposure to cyclical slowdowns in national housing sectors.",
      "Volatile international coal and energy prices raising production costs.",
      "High capital expenditure cycles for eco-friendly kiln updates."
    ],
    news: [
      { title: "New high-performance green cements launched in Casablanca", source: "Batiment News", time: "1w ago", sentiment: "positive" }
    ],
    financialHealth: {
      liquidity: 70,
      profitability: 72,
      debtRatio: 45
    },
    communitySentiment: {
      bullish: 55,
      bearish: 45,
      votesCount: 198
    },
    priceHistory: [
      { date: "May 20", value: 1845.00 },
      { date: "May 25", value: 1830.00 },
      { date: "May 30", value: 1850.00 },
      { date: "Jun 04", value: 1840.00 },
      { date: "Jun 14", value: 1825.00 },
      { date: "Jun 16", value: 1820.00 }
    ]
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: "post_1",
    author: {
      name: "Ahmed",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9aGT7xjA5-2J69NAvdDBzHannI0_Rnde8aNRsTN1bBZMjzzz_lXpXBITx4L_CtQ2orkaglNzUz3LbnM8136IS-Zm46hpg7Ou6K-j9vA_LYDnam_OoTOsUdnEowDEGxNCKo5aHmXRbK8zaEAcAR4Me-lh2Tt-3VSV2eXbWTM-UKn8VRkYAQGZTgYTl_xGuuvsjnepEUB3oHl3A7AxSXUL80WImjyFauwAamrSWW3wT3m4lGQs4_D1OlDDjyUcf6Z_E0qYiiqI4H6Bz",
      role: "Long term investor",
      verified: true
    },
    timeAgo: "2h ago",
    content: "I believe #IAM has strong potential because of dividend stability. Given the current macroeconomic climate, prioritizing reliable yield over aggressive growth seems prudent for the next two quarters.",
    tags: ["IAM"],
    likes: 124,
    commentsCount: 18,
    isLiked: false,
    isSaved: false,
    stockChip: {
      ticker: "IAM",
      name: "Itissalat Al-Maghrib",
      price: 95.40,
      changePercentage: 1.2
    }
  },
  {
    id: "post_2",
    author: {
      name: "CasaInvest AI",
      avatar: "🤖",
      role: "Automated Market Insight"
    },
    timeAgo: "3h ago",
    content: "Unusual volume detected in banking sector. #BCP trading volume is 2.4x the 30-day moving average. Sentiment analysis across local news indicates positive reactions to upcoming regulatory announcements.",
    tags: ["BCP"],
    likes: 342,
    commentsCount: 45,
    isLiked: true,
    isSaved: true
  }
];

export const CONTRIBUTORS = [
  {
    name: "Fatima Z.",
    sector: "Tech Sector",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC971wZWFFZ3b0w6xitRjgcmx3VIwwgzjcgVNGWXto5HGNx__Ht9S_v3x26l_f4OwtheRIDYaxSB160t5k3uO2Pr5rHgCvRELMpWTdSonrZ_H3-yeiYCd4TXg61M7OFZiU7QIFET1ZeWoZWhApj5KdgzEF5RStfFG5u5AsjqQc9bGl3itl7GksGNEfhZ0Smko_XBpQOf_Ud8r4QeoUoClfgJF7J4Gdc5P0Vcq8udGN_FB7RCXGvGavll72thKE-jrah8mrjML8oSHYO"
  },
  {
    name: "Youssef M.",
    sector: "Real Estate",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfnq2BTKGNXQ7EfEvN9Z1nDO_658zlYBauJDV5z2TyD1MA-LqYQ8KxmDFUlLPGMPd8qWVWLFoXNj1N-zGPbZwa7KhosfvYvNmyDhmj9Za7vP-KTBJWo9g1yKTS6lJJ5cOdgcTbrWJUddhuwWqAmL-atN8wm99IT-dZ3GBvGIAZhjwDTmeMoJoukXBFqnR-yvEZyA0usay0AtU5WWFYDWHqSiwuXnJIXAT0-xX_JN2bAblX1uC6cBqV1VIJIjXDj_SOLbKAKYyUPOj0"
  }
];

export const INITIAL_PORTFOLIO: PortfolioAsset[] = [
  {
    ticker: "IAM",
    name: "Maroc Telecom",
    shares: 50,
    avgPrice: 103.12,
    currentPrice: 105.20
  },
  {
    ticker: "BCP",
    name: "Banque Centrale Populaire",
    shares: 30,
    avgPrice: 266.30,
    currentPrice: 275.50
  }
];

export const TRENDING_TOPICS = [
  { hashtag: "#IAM", postsCount: "1.2k posts today", trend: "+2.1%" },
  { hashtag: "#MASI", postsCount: "Market Index • 840 posts", trend: "+0.85%" },
  { hashtag: "#CasablancaStockExchange", postsCount: "Macro • 500 posts", trend: null }
];
